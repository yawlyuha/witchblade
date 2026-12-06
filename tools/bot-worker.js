// Witchblade Telegram-бот: webhook, проверка подписки на канал, настройка.
// Вставить целиком в Cloudflare Worker «wb-bot» и нажать Deploy.
// Секреты (Settings → Variables and Secrets): BOT_TOKEN (Secret) — токен от @BotFather.
// Необязательно (Text): CHANNEL = @witchbladespace, APP_URL = https://witchblade.space/app/
// Черновики новостей: Cron Trigger «*/15 * * * *» — бот читает очередь из ветки drafts на GitHub и присылает админам с кнопками.
// Необязательно (Text): DRAFTS_URL — адрес queue.json (по умолчанию ветка drafts репозитория yawlyuha/witchblade).
// Статистика: привязка D1-базы с именем переменной DB (Bindings → D1) и ADMIN_IDS (Text) — Telegram ID через запятую, кому доступна /stats.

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


/* ---------- статистика (Cloudflare D1, переменная DB) ---------- */
let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady || !env.DB) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, first_seen INTEGER, last_seen INTEGER, opens INTEGER DEFAULT 0, starts INTEGER DEFAULT 0, member INTEGER, lang TEXT)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS daily (day TEXT, id INTEGER, opens INTEGER DEFAULT 0, PRIMARY KEY (day, id))')
  ]);
  for (const col of ['username TEXT', 'first_name TEXT']) { try { await env.DB.prepare('ALTER TABLE users ADD COLUMN ' + col).run(); } catch (e) {} }
  schemaReady = true;
}
const dayKey = (ms = Date.now()) => new Date(ms + 5 * 3600e3).toISOString().slice(0, 10); // день по Алматы (UTC+5)
async function track(env, user, kind, member) {
  if (!env.DB || !user || !user.id) return;
  try {
    await ensureSchema(env);
    const now = Math.floor(Date.now() / 1000), o = kind === 'open' ? 1 : 0, st = kind === 'start' ? 1 : 0;
    const m = member === undefined || member === null ? null : (member ? 1 : 0);
    await env.DB.batch([
      env.DB.prepare('INSERT INTO users (id, first_seen, last_seen, opens, starts, member, lang, username, first_name) VALUES (?1, ?2, ?2, ?3, ?4, ?5, ?6, ?7, ?8) ON CONFLICT(id) DO UPDATE SET last_seen = ?2, opens = opens + ?3, starts = starts + ?4, member = COALESCE(?5, member), lang = COALESCE(?6, lang), username = ?7, first_name = COALESCE(?8, first_name)').bind(user.id, now, o, st, m, user.language_code || null, user.username || null, (user.first_name || '').slice(0, 64) || null),
      env.DB.prepare('INSERT INTO daily (day, id, opens) VALUES (?1, ?2, ?3) ON CONFLICT(day, id) DO UPDATE SET opens = opens + ?3').bind(dayKey(), user.id, o)
    ]);
  } catch (e) {}
}
async function statsText(env) {
  if (!env.DB) return 'База статистики не подключена: привяжи D1-базу к Worker с именем переменной DB.';
  await ensureSchema(env);
  const now = Math.floor(Date.now() / 1000), d = 86400, today = dayKey();
  const days = n => dayKey(Date.now() - (n - 1) * 864e5);
  const one = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).first()) || {};
  const tot = await one('SELECT COUNT(*) c, SUM(member) m, SUM(member IS NOT NULL) k, SUM(opens) o FROM users');
  const nw = await one('SELECT SUM(first_seen >= ?1) d1, SUM(first_seen >= ?2) d7, SUM(first_seen >= ?3) d30 FROM users', now - d, now - 7 * d, now - 30 * d);
  const act = await one('SELECT COUNT(DISTINCT CASE WHEN day = ?1 THEN id END) a1, COUNT(DISTINCT CASE WHEN day >= ?2 THEN id END) a7, COUNT(DISTINCT id) a30, SUM(CASE WHEN day = ?1 THEN opens ELSE 0 END) o1, SUM(CASE WHEN day >= ?2 THEN opens ELSE 0 END) o7 FROM daily WHERE day >= ?3', today, days(7), days(30));
  const hist = (await env.DB.prepare('SELECT day, COUNT(*) u, SUM(opens) o FROM daily WHERE day >= ?1 GROUP BY day ORDER BY day DESC').bind(days(14)).all()).results || [];
  const newBy = {}; ((await env.DB.prepare("SELECT strftime('%Y-%m-%d', first_seen + 18000, 'unixepoch') day, COUNT(*) n FROM users WHERE first_seen >= ?1 GROUP BY day").bind(now - 15 * d).all()).results || []).forEach(r => newBy[r.day] = r.n);
  const max = Math.max(1, ...hist.map(h => h.u));
  const bar = n => '▇'.repeat(Math.max(1, Math.round(n / max * 10)));
  const pct = tot.k ? Math.round((tot.m || 0) / tot.k * 100) : 0;
  const L = [
    '<b>📊 Статистика Witchblade-бота</b>', '',
    `👥 Всего пользователей: <b>${tot.c || 0}</b>`,
    `🆕 Новых: сегодня <b>${nw.d1 || 0}</b> · 7 дн. <b>${nw.d7 || 0}</b> · 30 дн. <b>${nw.d30 || 0}</b>`,
    `🔥 Активных: сегодня <b>${act.a1 || 0}</b> · 7 дн. <b>${act.a7 || 0}</b> · 30 дн. <b>${act.a30 || 0}</b>`,
    `▶️ Открытий приложения: сегодня <b>${act.o1 || 0}</b> · 7 дн. <b>${act.o7 || 0}</b> · всего <b>${tot.o || 0}</b>`,
    `📣 Подписаны на канал: <b>${pct}%</b>`, '',
    '<b>По дням</b> (активные · новые):',
    ...hist.map(h => `<code>${h.day.slice(8, 10)}.${h.day.slice(5, 7)}</code> ${bar(h.u)} ${h.u} · +${newBy[h.day] || 0}`)
  ];
  if (!hist.length) L.push('пока нет данных');
  L.push('', '<i>Один человек = один Telegram-аккаунт, с любых устройств. День — по времени Алматы.</i>');
  return L.join('\n');
}

async function usersText(env, n = 30) {
  if (!env.DB) return 'База статистики не подключена.';
  await ensureSchema(env);
  const rows = (await env.DB.prepare('SELECT id, username, first_name, last_seen, first_seen, opens, member FROM users ORDER BY last_seen DESC, rowid DESC LIMIT ?1').bind(n).all()).results || [];
  if (!rows.length) return 'Пока никого нет.';
  const h = s => String(s || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const t = ts => { const d = new Date(ts * 1000 + 5 * 3600e3); return `${String(d.getUTCDate()).padStart(2, '0')}.${String(d.getUTCMonth() + 1).padStart(2, '0')} ${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`; };
  const now = Date.now() / 1000;
  const L = [`<b>👥 Последние ${rows.length} пользователей</b>`, ''];
  rows.forEach((r, i) => {
    const who = r.username ? '@' + h(r.username) : `<a href="tg://user?id=${r.id}">${h(r.first_name) || 'без имени'}</a>`;
    const nm = r.username && r.first_name ? ' · ' + h(r.first_name) : '';
    const isNew = now - r.first_seen < 86400 ? ' 🆕' : '';
    L.push(`${i + 1}. ${who}${nm}${isNew}\n    ${t(r.last_seen)} · ${r.opens || 0} откр. · ${r.member === 1 ? '✅ подписан' : r.member === 0 ? '❌ не подписан' : '—'}`);
  });
  L.push('', '<i>/users 100 — показать больше (до 100)</i>');
  return L.join('\n');
}

/* ---------- черновики новостей ---------- */
const DRAFTS_URL = env => env.DRAFTS_URL || 'https://raw.githubusercontent.com/yawlyuha/witchblade/drafts/drafts/queue.json';
async function ensureDrafts(env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS drafts (id TEXT PRIMARY KEY, text TEXT, src TEXT, srcname TEXT, status TEXT, created INTEGER)').run();
}
function draftButtons(id) { return { inline_keyboard: [[{ text: '✅ Опубликовать', callback_data: 'pub:' + id }, { text: '❌ Пропустить', callback_data: 'skip:' + id }]] }; }
function channelText(d) {
  let t = d.text.trim();
  if (d.src && d.credit !== false) t += `\n\n<i>Источник: <a href="${d.src.replace(/"/g, '&quot;')}">${(d.srcname || 'ссылка').replace(/[<>&]/g, '')}</a></i>`;
  return t + '\n\n🔮 <b>@' + 'witchbladespace' + '</b>';
}
async function pollDrafts(env) {
  if (!env.DB) return { error: 'no DB' };
  const admins = String(env.ADMIN_IDS || '').split(/[\s,]+/).filter(Boolean);
  if (!admins.length) return { error: 'no ADMIN_IDS' };
  await ensureDrafts(env);
  const r = await fetch(DRAFTS_URL(env) + '?t=' + Date.now(), { headers: { 'Cache-Control': 'no-cache' } });
  if (!r.ok) return { error: 'queue ' + r.status };
  let q = []; try { q = await r.json(); } catch (e) { return { error: 'bad json' }; }
  let sent = 0;
  for (const d of (Array.isArray(q) ? q : []).slice(-30)) {
    if (!d || !d.id || !d.text) continue;
    const id = String(d.id).slice(0, 40);
    const ex = await env.DB.prepare('SELECT id FROM drafts WHERE id = ?1').bind(id).first();
    if (ex) continue;
    const full = { ...d, id };
    await env.DB.prepare('INSERT INTO drafts (id, text, src, srcname, status, created) VALUES (?1, ?2, ?3, ?4, ?5, ?6)').bind(id, JSON.stringify(full), d.src || null, d.srcname || null, 'new', Math.floor(Date.now() / 1000)).run();
    const head = `📝 <b>Черновик</b>${d.topic ? ' · ' + String(d.topic).replace(/[<>&]/g, '') : ''}${d.src ? `\n<a href="${String(d.src).replace(/"/g, '&quot;')}">источник</a>` : ''}\n━━━━━━━━━━\n`;
    for (const a of admins) {
      await tg(env, 'sendMessage', { chat_id: a, text: head + channelText(full), parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: draftButtons(id) });
    }
    sent++;
  }
  return { sent };
}
async function onCallback(env, cq) {
  const [act, id] = String(cq.data || '').split(':');
  const ans = t => tg(env, 'answerCallbackQuery', { callback_query_id: cq.id, text: t });
  if (!isAdmin(env, cq.from.id)) return ans('Только для админов');
  if (!env.DB) return ans('Нет базы');
  await ensureDrafts(env);
  const row = await env.DB.prepare('SELECT text, status FROM drafts WHERE id = ?1').bind(id).first();
  if (!row) return ans('Черновик не найден');
  const done = lbl => tg(env, 'editMessageReplyMarkup', { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [[{ text: lbl, callback_data: 'noop:' + id }]] } });
  if (row.status !== 'new') { await done(row.status === 'published' ? '✅ Уже опубликовано' : '❌ Пропущено'); return ans('Уже обработан'); }
  if (act === 'skip') {
    await env.DB.prepare("UPDATE drafts SET status = 'skipped' WHERE id = ?1").bind(id).run();
    await done('❌ Пропущено'); return ans('Пропустили');
  }
  if (act === 'pub') {
    const d = JSON.parse(row.text);
    const res = await tg(env, 'sendMessage', { chat_id: cfg(env).channel, text: channelText(d), parse_mode: 'HTML', disable_web_page_preview: !d.preview });
    if (!res.ok) return ans('Ошибка: ' + (res.description || 'не удалось').slice(0, 150));
    await env.DB.prepare("UPDATE drafts SET status = 'published' WHERE id = ?1").bind(id).run();
    await done('✅ Опубликовано'); return ans('Опубликовано в канал');
  }
  return ans('');
}
const isAdmin = (env, id) => String(env.ADMIN_IDS || '').split(/[\s,]+/).filter(Boolean).includes(String(id));

async function onUpdate(env, u) {
  if (u.callback_query) return onCallback(env, u.callback_query);
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  const t = (m.text || '').trim();
  const c = cfg(env);
  if (t === '/myid') { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Твой Telegram ID: <code>' + m.from.id + '</code>', parse_mode: 'HTML' }); return; }
  if (t === '/users' || t.startsWith('/users ')) {
    if (!isAdmin(env, m.from.id)) { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Эта команда только для админов бота.' }); return; }
    const n = Math.min(100, Math.max(1, parseInt(t.split(' ')[1], 10) || 30));
    const txt = await usersText(env, n);
    let chunk = '';
    for (const line of txt.split('\n')) { if ((chunk + line).length > 3800) { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: chunk, parse_mode: 'HTML', disable_web_page_preview: true }); chunk = ''; } chunk += line + '\n'; }
    if (chunk.trim()) await tg(env, 'sendMessage', { chat_id: m.chat.id, text: chunk, parse_mode: 'HTML', disable_web_page_preview: true });
    return;
  }
  if (t === '/drafts') {
    if (!isAdmin(env, m.from.id)) { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Эта команда только для админов бота.' }); return; }
    const r = await pollDrafts(env);
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: r.error ? 'Не получилось: ' + r.error : (r.sent ? 'Новых черновиков: ' + r.sent : 'Новых черновиков нет') }); return;
  }
  if (t === '/stats') {
    if (!isAdmin(env, m.from.id)) { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Эта команда только для админов бота.' }); return; }
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: await statsText(env), parse_mode: 'HTML' }); return;
  }
  if (t.startsWith('/start') || t === '/app') {
    const sub = await isMember(env, m.from.id);
    await track(env, m.from, 'start', sub.ok ? sub.member : null);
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
  async scheduled(event, env, ctx) { ctx.waitUntil(pollDrafts(env).catch(() => {})); },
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
      ctx.waitUntil(track(env, user, 'open', s.ok ? s.member : null));
      if (!s.ok) return J({ error: s.error }, 502);
      return J({ member: s.member, channel: cfg(env).channel });
    }

    if (u.pathname === '/setup') {
      const c = cfg(env);
      const out = {};
      out.webhook = await tg(env, 'setWebhook', { url: u.origin + '/tg', secret_token: await webhookSecret(env), allowed_updates: ['message', 'callback_query'], drop_pending_updates: true });
      out.commands = await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Открыть Witchblade' }, { command: 'help', description: 'Помощь' }] });
      out.menu = await tg(env, 'setChatMenuButton', { menu_button: { type: 'web_app', text: 'Witchblade', web_app: { url: c.app } } });
      out.description = await tg(env, 'setMyDescription', { description: 'Твоя Дота в один тап: профиль, ранг, последние игры, поиск игроков и мета. Подробные итоги года — на witchblade.space' });
      out.short = await tg(env, 'setMyShortDescription', { short_description: 'Профиль, игры и мета Dota 2 в один тап · witchblade.space' });
      const me = await tg(env, 'getMe');
      out.bot = me.ok ? '@' + me.result.username : me;
      const adm = me.ok ? await tg(env, 'getChatMember', { chat_id: c.channel, user_id: me.result.id }) : null;
      out.channel_admin = adm && adm.ok ? adm.result.status === 'administrator' : ('нет доступа к каналу: ' + (adm && adm.description));
      out.can_post = !!(adm && adm.ok && adm.result.can_post_messages);
      out.stats_db = env.DB ? 'подключена' : 'не подключена (необязательно): привяжи D1 с именем DB';
      out.admins = String(env.ADMIN_IDS || '').split(/[\s,]+/).filter(Boolean).length;
      const ok = out.webhook.ok && out.menu.ok;
      return J({ ok, hint: out.channel_admin === true ? 'Всё готово' : 'Добавь бота администратором канала ' + c.channel + ' и открой /setup ещё раз', ...out });
    }
    return new Response('Witchblade bot', { headers: CORS });
  }
};
