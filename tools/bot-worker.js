// Witchblade Telegram-бот: webhook, проверка подписки на канал, настройка.
// Вставить целиком в Cloudflare Worker «wb-bot» и нажать Deploy.
// Секреты (Settings → Variables and Secrets): BOT_TOKEN (Secret) — токен от @BotFather.
// Необязательно (Text): CHANNEL = @witchbladespace, APP_URL = https://witchblade.space/app/

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS } });
const cfg = env => ({ channel: env.CHANNEL || '@witchbladespace', app: env.APP_URL || 'https://witchblade.space/app/', site: 'https://witchblade.space/' });

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
  return r.json();
}
const enc = new TextEncoder();
async function hmac(key, data) {
  const k = await crypto.subtle.importKey('raw', typeof key === 'string' ? enc.encode(key) : key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(data)));
}
const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('');
async function webhookSecret(env) { return hex(await hmac('wb-webhook', env.BOT_TOKEN)).slice(0, 48); }

// Проверка подписи initData из Telegram Mini App
async function checkInitData(env, initData) {
  const p = new URLSearchParams(initData || '');
  const hash = p.get('hash'); if (!hash) return null;
  p.delete('hash');
  const dcs = [...p.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = await hmac('WebAppData', env.BOT_TOKEN);
  if (hex(await hmac(secret, dcs)) !== hash) return null;
  const age = Date.now() / 1000 - Number(p.get('auth_date') || 0);
  if (!(age >= 0 && age < 86400)) return null;
  try { return JSON.parse(p.get('user') || 'null'); } catch (e) { return null; }
}
async function isMember(env, userId) {
  const r = await tg(env, 'getChatMember', { chat_id: cfg(env).channel, user_id: userId });
  if (!r.ok) return { ok: false, error: r.description || 'telegram error' };
  const s = r.result.status;
  return { ok: true, member: ['creator', 'administrator', 'member'].includes(s) || (s === 'restricted' && r.result.is_member) };
}
function startKeyboard(env) {
  const c = cfg(env);
  return { inline_keyboard: [[{ text: '🔮 Открыть Witchblade', web_app: { url: c.app } }], [{ text: '📣 Канал', url: 'https://t.me/' + c.channel.replace('@', '') }, { text: '🌐 Сайт', url: c.site }]] };
}

async function onUpdate(env, u) {
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const t = (m.text || '').trim();
  const c = cfg(env);
  if (t.startsWith('/start') || t === '/app') {
    const sub = await isMember(env, m.from.id);
    const head = 'Привет! Это <b>Witchblade</b> — твоя Дота в один тап.\n\n• Твой профиль: ранг, винрейт и последние игры\n• Поиск игроков и избранное\n• Мета прямо сейчас';
    const tail = sub.ok && !sub.member ? `\n\nЧтобы пользоваться ботом, подпишись на канал ${c.channel} — там мета, советы и абсурдные билды.` : '';
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: head + tail, parse_mode: 'HTML', reply_markup: startKeyboard(env), disable_web_page_preview: true });
  } else if (t === '/help') {
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Нажми «Открыть Witchblade» или кнопку меню слева от поля ввода. Полная версия: ' + c.site, reply_markup: startKeyboard(env) });
  } else {
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Всё самое удобное — в приложении 👇', reply_markup: startKeyboard(env) });
  }
}

export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url);
    if (!env.BOT_TOKEN) return J({ error: 'BOT_TOKEN не задан в секретах Worker' }, 500);

    if (u.pathname === '/tg' && req.method === 'POST') {
      if (req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== await webhookSecret(env)) return new Response('forbidden', { status: 403 });
      const upd = await req.json().catch(() => null);
      if (upd) ctx.waitUntil(onUpdate(env, upd).catch(() => {}));
      return new Response('ok');
    }

    if (u.pathname === '/api/sub' && req.method === 'POST') {
      const body = await req.json().catch(() => ({}));
      const user = await checkInitData(env, body.initData);
      if (!user) return J({ error: 'bad initData' }, 401);
      const s = await isMember(env, user.id);
      if (!s.ok) return J({ error: s.error }, 502);
      return J({ member: s.member, channel: cfg(env).channel });
    }

    if (u.pathname === '/setup') {
      const c = cfg(env);
      const out = {};
      out.webhook = await tg(env, 'setWebhook', { url: u.origin + '/tg', secret_token: await webhookSecret(env), allowed_updates: ['message'], drop_pending_updates: true });
      out.commands = await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Открыть Witchblade' }, { command: 'help', description: 'Помощь' }] });
      out.menu = await tg(env, 'setChatMenuButton', { menu_button: { type: 'web_app', text: 'Witchblade', web_app: { url: c.app } } });
      out.description = await tg(env, 'setMyDescription', { description: 'Твоя Дота в один тап: профиль, ранг, последние игры, поиск игроков и мета. Подробные итоги года — на witchblade.space' });
      out.short = await tg(env, 'setMyShortDescription', { short_description: 'Профиль, игры и мета Dota 2 в один тап · witchblade.space' });
      const me = await tg(env, 'getMe');
      out.bot = me.ok ? '@' + me.result.username : me;
      const adm = me.ok ? await tg(env, 'getChatMember', { chat_id: c.channel, user_id: me.result.id }) : null;
      out.channel_admin = adm && adm.ok ? adm.result.status === 'administrator' : ('нет доступа к каналу: ' + (adm && adm.description));
      const ok = out.webhook.ok && out.menu.ok;
      return J({ ok, hint: out.channel_admin === true ? 'Всё готово' : 'Добавь бота администратором канала ' + c.channel + ' и открой /setup ещё раз', ...out });
    }
    return new Response('Witchblade bot', { headers: CORS });
  }
};
