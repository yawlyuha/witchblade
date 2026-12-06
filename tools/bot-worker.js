// Witchblade Telegram-бот: webhook, проверка подписки на канал, настройка.
// Вставить целиком в Cloudflare Worker «wb-bot» и нажать Deploy.
// Секреты (Settings → Variables and Secrets): BOT_TOKEN (Secret) — токен от @BotFather.
// Необязательно (Text): CHANNEL = @witchbladespace, APP_URL = https://witchblade.space/app/
// Черновики новостей: Cron Trigger «*/15 * * * *» — бот читает очередь из ветки drafts на GitHub и присылает админам с кнопками.
// Необязательно (Text): DRAFTS_URL — адрес queue.json (по умолчанию ветка drafts репозитория yawlyuha/witchblade).
// Разборы игр по подписке: переменная AN_ENABLED = 1 (подробности — в блоке «Разборы после каждой игры» ниже). После обновления открой /setup.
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

/* ===================== Разборы после каждой игры (платная подписка) =====================
   Включается переменной AN_ENABLED = 1. Убрал переменную — всё выключено: бот не проверяет игры,
   не принимает оплату, мини-приложение прячет блок.
   Необязательно: STEAM_KEY (Secret) — ключ Steam Web API, тогда новые игры ищем через Steam
   и не тратим лимит OpenDota. AN_TRIAL (3), AN_PRICE_WEEK (50), AN_PRICE_MONTH (150) — в звёздах,
   AN_OD_DAILY (1500) — потолок запросов к OpenDota в сутки, AN_BATCH (10) — сколько людей проверять за запуск. */
const ANC = {
  on: env => String(env.AN_ENABLED || '') === '1',
  trial: env => Math.max(0, parseInt(env.AN_TRIAL, 10) || 3),
  pw: env => Math.max(1, parseInt(env.AN_PRICE_WEEK, 10) || 50),
  pm: env => Math.max(1, parseInt(env.AN_PRICE_MONTH, 10) || 150),
  cap: env => Math.max(50, parseInt(env.AN_OD_DAILY, 10) || 1500),
  batch: env => Math.min(15, Math.max(1, parseInt(env.AN_BATCH, 10) || 10)),
  LOCK: 7 * 86400
};
const OD = 'https://api.opendota.com/api';
const nowS = () => Math.floor(Date.now() / 1000);
const dateRu = t => new Date((t + 5 * 3600) * 1000).toISOString().slice(0, 10).split('-').reverse().join('.');
const escH = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
let anReady = false;
async function anSchema(env) {
  if (anReady) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS an_users (tg INTEGER PRIMARY KEY, acc TEXT, linked_at INTEGER, changed_at INTEGER, trial_left INTEGER DEFAULT 0, trial_given INTEGER DEFAULT 0, last_match INTEGER DEFAULT 0, last_game INTEGER DEFAULT 0, next_check INTEGER DEFAULT 0, sub_until INTEGER DEFAULT 0, notify INTEGER DEFAULT 1, sent INTEGER DEFAULT 0)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS an_trials (acc TEXT PRIMARY KEY, tg INTEGER, at INTEGER)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS an_budget (day TEXT PRIMARY KEY, od INTEGER DEFAULT 0, steam INTEGER DEFAULT 0, limited INTEGER DEFAULT 0)'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS an_pay (charge TEXT PRIMARY KEY, tg INTEGER, kind TEXT, stars INTEGER, at INTEGER, until INTEGER, recurring INTEGER DEFAULT 0, refunded INTEGER DEFAULT 0)')
  ]);
  anReady = true;
}
const anUser = (env, tg) => env.DB.prepare('SELECT * FROM an_users WHERE tg = ?1').bind(tg).first();
async function budget(env) { return (await env.DB.prepare('SELECT od, steam, limited FROM an_budget WHERE day = ?1').bind(dayKey()).first()) || { od: 0, steam: 0, limited: 0 }; }
async function bump(env, col) { await env.DB.prepare(`INSERT INTO an_budget (day, ${col}) VALUES (?1, 1) ON CONFLICT(day) DO UPDATE SET ${col} = ${col} + 1`).bind(dayKey()).run(); }
async function odGet(env, path) {
  await bump(env, 'od');
  const r = await fetch(OD + path, { headers: { 'User-Agent': 'witchblade.space bot' } });
  if (r.status === 429) { await bump(env, 'limited'); throw new Error('429'); }
  return r.ok ? r.json() : null;
}
const okMode = m => m.lobby_type === 7 || m.game_mode === 22 || m.game_mode === 1;
/* последняя подходящая игра: {id, t}; null — игр нет; undefined — источник не ответил */
async function steamLatest(env, acc) {
  if (!env.STEAM_KEY) return undefined;
  try {
    await bump(env, 'steam');
    const r = await fetch(`https://api.steampowered.com/IDOTA2Match_570/GetMatchHistory/v1/?key=${env.STEAM_KEY}&account_id=${acc}&matches_requested=5`);
    if (!r.ok) return undefined;
    const j = await r.json(); const res = j && j.result;
    if (!res || res.status !== 1) return undefined;
    const m = (res.matches || []).find(x => x.lobby_type === 0 || x.lobby_type === 7);
    return m ? { id: m.match_id, t: m.start_time } : null;
  } catch (e) { return undefined; }
}
async function latestGame(env, acc) {
  const s = await steamLatest(env, acc);
  if (s !== undefined) return s;
  const ms = await odGet(env, `/players/${acc}/matches?limit=5&project=match_id&project=start_time&project=game_mode&project=lobby_type`);
  if (!Array.isArray(ms)) return undefined;
  const m = ms.find(okMode);
  return m ? { id: m.match_id, t: m.start_time } : null;
}
let HEROES_C = null;
async function heroNames() {
  if (HEROES_C) return HEROES_C;
  try { const r = await fetch(OD + '/constants/heroes', { cf: { cacheTtl: 86400, cacheEverything: true } }); const j = await r.json(); HEROES_C = {}; for (const h of Object.values(j)) HEROES_C[h.id] = h.localized_name; } catch (e) { HEROES_C = {}; }
  return HEROES_C;
}
function anBuild(m, p, H) {
  const rad = p.player_slot < 128, win = rad === !!m.radiant_win, dm = Math.max(1, m.duration / 60);
  const team = m.players.filter(x => (x.player_slot < 128) === rad);
  const tk = team.reduce((s, x) => s + (x.kills || 0), 0), kp = tk ? (p.kills + p.assists) / tk : 0;
  const B = p.benchmarks || {};
  const core = (p.last_hits || 0) / dm >= 3.2 || (p.gold_per_min || 0) >= 450;
  const hero = H[p.hero_id] || 'герое';
  const BN = [['gold_per_min', 'Золото в минуту', v => Math.round(v)], ['xp_per_min', 'Опыт в минуту', v => Math.round(v)], ['last_hits_per_min', 'Добивания в минуту', v => v.toFixed(1)], ['kills_per_min', 'Убийства в минуту', v => v.toFixed(2)], ['hero_damage_per_min', 'Урон по героям в минуту', v => Math.round(v)], ['hero_healing_per_min', 'Лечение в минуту', v => Math.round(v)], ['tower_damage', 'Урон по зданиям', v => Math.round(v)]];
  const bench = BN.filter(([k]) => B[k] && B[k].pct != null && !(k === 'hero_healing_per_min' && !(B[k].raw > 0))).map(([k, l, f]) => ({ k, l, raw: f(B[k].raw || 0), pct: Math.round(B[k].pct * 100) }));
  const KC = ['gold_per_min', 'xp_per_min', 'last_hits_per_min', 'hero_damage_per_min', 'kills_per_min'], KS = ['xp_per_min', 'kills_per_min', 'hero_damage_per_min', 'hero_healing_per_min'];
  const keyB = bench.filter(b => (core ? KC : KS).includes(b.k));
  let score = keyB.length ? keyB.reduce((s, b) => s + b.pct, 0) / keyB.length : 50;
  score = score * .8 + Math.min(1, kp / .7) * 15 + (win ? 5 : 0) - Math.max(0, p.deaths - 6) * 1.5;
  score = Math.round(Math.max(5, Math.min(99, score)));
  const grade = score >= 85 ? 'S' : score >= 70 ? 'A' : score >= 55 ? 'B' : score >= 40 ? 'C' : 'D';
  const good = [], bad = [];
  for (const b of bench.slice().sort((a, c) => c.pct - a.pct)) if (b.pct >= 75) good.push(`${b.l}: ${b.raw} — лучше, чем у ${b.pct}% игроков на ${hero}`);
  if (kp >= .6) good.push(`Участие в убийствах ${Math.round(kp * 100)}% — ты был в большинстве драк`);
  if (p.deaths <= 3 && dm >= 20) good.push(`Всего ${p.deaths} ${p.deaths === 1 ? 'смерть' : p.deaths >= 2 && p.deaths <= 4 ? 'смерти' : 'смертей'} за ${Math.round(dm)} минут`);
  const B2 = k => bench.find(b => b.k === k);
  const farm = B2('last_hits_per_min') || B2('gold_per_min');
  if (core && farm && farm.pct <= 30) bad.push([3, `${farm.l}: ${farm.raw}, хуже, чем у ${100 - farm.pct}% игроков на ${hero}`, 'Между волнами фарми ближние кемпы и не ходи по карте без цели.']);
  const dmg = B2('hero_damage_per_min');
  if (dmg && dmg.pct <= 30) bad.push([2, `Мало урона по героям: ${dmg.raw} в минуту`, 'Включайся в драки раньше и не трать способности на крипов, когда рядом враги.']);
  if (p.deaths >= 8) bad.push([3, `${p.deaths} смертей`, 'Не ходи один без обзора, а перед дракой проверь, где враги и есть ли у тебя BKB или спасение.']);
  if (kp < .35 && dm >= 15) bad.push([2, `Участие в убийствах всего ${Math.round(kp * 100)}%`, 'Следи за миникартой и приходи на драки команды, особенно после 15-й минуты.']);
  const xp = B2('xp_per_min');
  if (xp && xp.pct <= 25 && !bad.length) bad.push([1, `Отставал по опыту: ${xp.raw} в минуту`, 'Меньше времени в таверне: держи линию и леса под контролем.']);
  bad.sort((a, c) => c[0] - a[0]);
  return { score, grade, win, hero, kda: `${p.kills}/${p.deaths}/${p.assists}`, gpm: p.gold_per_min || 0, dur: `${Math.floor(m.duration / 60)}:${String(m.duration % 60).padStart(2, '0')}`, good: good.slice(0, 3), bad: bad.slice(0, 3), tip: bad[0] ? bad[0][2] : (win ? 'Игра хорошая — держи этот темп.' : 'Проиграл, но по цифрам ты отыграл нормально. Смотри, что было в драфте и в драках команды.') };
}
function anText(A, mid, trialNo, trialTotal) {
  let t = `🎮 <b>${escH(A.hero)}</b> · ${A.win ? 'Победа' : 'Поражение'} · ${A.dur}\nK/D/A ${A.kda} · GPM ${A.gpm}\n\nОценка: <b>${A.score}/100</b> (${A.grade})`;
  if (A.good.length) t += '\n\n✅ <b>Хорошо</b>\n' + A.good.map(x => '• ' + escH(x)).join('\n');
  if (A.bad.length) t += '\n\n❌ <b>Что поправить</b>\n' + A.bad.map(x => '• ' + escH(x[1])).join('\n');
  t += '\n\n💡 ' + escH(A.tip);
  if (trialNo) t += `\n\n<i>Бесплатный разбор ${trialNo} из ${trialTotal}</i>`;
  return t;
}
const anKb = (env, mid, acc) => ({ inline_keyboard: [[{ text: 'Подробно на сайте ↗', url: `${cfg(env).site}#an-${mid}-${acc}` }], [{ text: '🔕 Не присылать разборы', callback_data: 'an:off' }]] });
async function invoiceLink(env, tgId, kind) {
  const month = kind === 'm';
  const body = { title: month ? 'Разборы игр · месяц' : 'Разборы игр · 7 дней', description: 'Разбор после каждой твоей игры в Доте: оценка, плюсы, минусы и совет.' + (month ? ' Продлевается каждый месяц, отменить можно в любой момент.' : ''), payload: `${kind}:${tgId}:${nowS()}`, currency: 'XTR', prices: [{ label: month ? 'Месяц' : '7 дней', amount: month ? ANC.pm(env) : ANC.pw(env) }] };
  if (month) body.subscription_period = 2592000;
  const r = await tg(env, 'createInvoiceLink', body);
  return r.ok ? r.result : null;
}
async function sendOffer(env, tgId, text) {
  const [w, m] = await Promise.all([invoiceLink(env, tgId, 'w'), invoiceLink(env, tgId, 'm')]);
  const kb = [];
  if (w) kb.push([{ text: `⭐ ${ANC.pw(env)} — 7 дней`, url: w }]);
  if (m) kb.push([{ text: `⭐ ${ANC.pm(env)} — месяц`, url: m }]);
  await tg(env, 'sendMessage', { chat_id: tgId, text, parse_mode: 'HTML', reply_markup: { inline_keyboard: kb } });
}
async function checkUser(env, u, now) {
  const subOn = u.sub_until > now;
  const latest = await latestGame(env, u.acc);
  const gap = latest ? now - latest.t : 9e9;
  const next = now + (gap < 7200 ? 900 : gap < 86400 ? 3600 : gap < 3 * 86400 ? 3 * 3600 : 12 * 3600);
  if (latest === undefined) { await env.DB.prepare('UPDATE an_users SET next_check = ?2 WHERE tg = ?1').bind(u.tg, now + 1800).run(); return; }
  if (!latest || latest.id <= (u.last_match || 0) || latest.t < (u.linked_at || 0) - 600) { await env.DB.prepare('UPDATE an_users SET next_check = ?2 WHERE tg = ?1').bind(u.tg, next).run(); return; }
  const m = await odGet(env, `/matches/${latest.id}`);
  if (!m || !Array.isArray(m.players)) { await env.DB.prepare('UPDATE an_users SET next_check = ?2 WHERE tg = ?1').bind(u.tg, now + 600).run(); return; } // OpenDota ещё не получила игру
  const p = m.players.find(x => String(x.account_id) === String(u.acc));
  if (!p || !okMode(m)) { await env.DB.prepare('UPDATE an_users SET last_match = ?2, next_check = ?3 WHERE tg = ?1').bind(u.tg, latest.id, next).run(); return; }
  const A = anBuild(m, p, await heroNames());
  const trialTotal = ANC.trial(env), useTrial = !subOn && u.trial_left > 0;
  const trialNo = useTrial ? trialTotal - u.trial_left + 1 : 0;
  const r = await tg(env, 'sendMessage', { chat_id: u.tg, text: anText(A, latest.id, trialNo, trialTotal), parse_mode: 'HTML', reply_markup: anKb(env, latest.id, u.acc), disable_web_page_preview: true });
  const blocked = !r.ok && (r.error_code === 403);
  await env.DB.prepare('UPDATE an_users SET last_match = ?2, last_game = ?3, next_check = ?4, sent = sent + 1, trial_left = ?5, notify = ?6 WHERE tg = ?1')
    .bind(u.tg, latest.id, latest.t, now + 900, useTrial ? u.trial_left - 1 : u.trial_left, blocked ? 0 : u.notify).run();
  if (useTrial && u.trial_left - 1 === 0 && !blocked)
    await sendOffer(env, u.tg, `Это был последний бесплатный разбор.\n\nХочешь получать такой разбор после каждой игры? Оформи подписку — оплата звёздами Telegram прямо здесь.`);
}
async function pollAnalysis(env) {
  if (!ANC.on(env) || !env.DB) return;
  await anSchema(env);
  const now = nowS(), b = await budget(env), cap = ANC.cap(env);
  if (b.od >= cap) return;
  const paidOnly = b.od >= cap * 0.8;
  const rows = (await env.DB.prepare(`SELECT * FROM an_users WHERE notify = 1 AND acc IS NOT NULL AND next_check <= ?1 AND (sub_until > ?1${paidOnly ? '' : ' OR trial_left > 0'}) ORDER BY (sub_until > ?1) DESC, next_check LIMIT ?2`).bind(now, ANC.batch(env)).all()).results || [];
  for (const u of rows) {
    try { await checkUser(env, u, now); }
    catch (e) { if (String(e && e.message) === '429') break; await env.DB.prepare('UPDATE an_users SET next_check = ?2 WHERE tg = ?1').bind(u.tg, now + 1800).run(); }
  }
}
async function anStatus(env, tgId) {
  const u = await anUser(env, tgId), now = nowS();
  return { enabled: true, acc: u && u.acc || null, can_change_at: u && u.acc ? (u.changed_at || 0) + ANC.LOCK : 0, trial_left: u ? u.trial_left : 0, trial_total: ANC.trial(env), trial_used: !!(u && u.trial_given), sub_until: u && u.sub_until > now ? u.sub_until : 0, notify: u ? !!u.notify : true, prices: { w: ANC.pw(env), m: ANC.pm(env) } };
}
async function anLink(env, tgId, acc, base) {
  acc = String(acc || '').trim();
  if (!/^\d{1,10}$/.test(acc)) return { error: 'Некорректный ID профиля.' };
  const u = await anUser(env, tgId), now = nowS();
  if (u && u.acc === acc) return anStatus(env, tgId);
  if (u && u.acc && now < (u.changed_at || 0) + ANC.LOCK) return { error: `Профиль для разборов можно сменить ${dateRu((u.changed_at || 0) + ANC.LOCK)}.` };
  let latest = base && /^\d{6,12}$/.test(String(base.id || '')) ? { id: Number(base.id), t: Number(base.t) || 0 } : undefined;
  if (latest === undefined) {
    const b = await budget(env);
    if (b.od >= ANC.cap(env)) return { error: 'Сегодня слишком много желающих. Попробуй завтра.' };
    try { latest = await latestGame(env, acc); } catch (e) { latest = String(e && e.message) === '429' ? 'busy' : undefined; }
    if (latest === 'busy') return { error: 'OpenDota сейчас ограничила запросы с нашего сервера. Попробуй через 10–15 минут.' };
    if (latest === undefined) return { error: 'Не получилось открыть историю игр. Проверь, что в Доте включена «Общедоступная история матчей», и попробуй ещё раз через пару минут.' };
  }
  const usedAcc = await env.DB.prepare('SELECT tg FROM an_trials WHERE acc = ?1').bind(acc).first();
  const give = !(u && u.trial_given) && !usedAcc ? ANC.trial(env) : 0;
  const stmts = [];
  if (give) stmts.push(env.DB.prepare('INSERT OR IGNORE INTO an_trials (acc, tg, at) VALUES (?1, ?2, ?3)').bind(acc, tgId, now));
  stmts.push(env.DB.prepare(`INSERT INTO an_users (tg, acc, linked_at, changed_at, trial_left, trial_given, last_match, next_check, notify) VALUES (?1, ?2, ?3, ?3, ?4, ?5, ?6, ?7, 1)
    ON CONFLICT(tg) DO UPDATE SET acc = ?2, linked_at = ?3, changed_at = ?3, trial_left = ?4, trial_given = ?5, last_match = ?6, next_check = ?7, notify = 1`)
    .bind(tgId, acc, now, give ? give : (u ? u.trial_left : 0), (u && u.trial_given) || give ? 1 : 0, latest ? latest.id : 0, now + 600));
  await env.DB.batch(stmts);
  const st = await anStatus(env, tgId);
  if (give) await tg(env, 'sendMessage', { chat_id: tgId, text: `🔔 Разборы включены для профиля <code>${acc}</code>.\n\nПосле каждой игры в рейтинге или All Pick пришлю оценку, плюсы, минусы и совет. Обычно через 5–20 минут после катки. Первые ${give} — бесплатно.`, parse_mode: 'HTML' });
  else if (!st.sub_until && !st.trial_left) await sendOffer(env, tgId, `Профиль <code>${acc}</code> привязан. Бесплатные разборы уже были использованы, поэтому разборы приходят по подписке.`);
  return st;
}
async function onPreCheckout(env, q) {
  const ok = ANC.on(env) && /^[wm]:\d+:\d+$/.test(q.invoice_payload || '');
  await tg(env, 'answerPreCheckoutQuery', ok ? { pre_checkout_query_id: q.id, ok: true } : { pre_checkout_query_id: q.id, ok: false, error_message: 'Подписка сейчас недоступна. Звёзды не списаны.' });
}
async function onPaid(env, msg) {
  const sp = msg.successful_payment, tgId = msg.from.id, now = nowS();
  await anSchema(env);
  const kind = String(sp.invoice_payload || '').split(':')[0] === 'm' ? 'm' : 'w';
  const u = await anUser(env, tgId);
  const base = Math.max(now, u ? u.sub_until : 0);
  const until = kind === 'm' ? (sp.subscription_expiration_date || base + 30 * 86400) : base + 7 * 86400;
  await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO an_pay (charge, tg, kind, stars, at, until, recurring) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)').bind(sp.telegram_payment_charge_id, tgId, kind, sp.total_amount, now, until, sp.is_recurring || kind === 'm' ? 1 : 0),
    env.DB.prepare('INSERT INTO an_users (tg, sub_until, next_check) VALUES (?1, ?2, 0) ON CONFLICT(tg) DO UPDATE SET sub_until = ?2, next_check = 0, notify = 1').bind(tgId, until)
  ]);
  const linked = u && u.acc;
  await tg(env, 'sendMessage', { chat_id: tgId, text: `✅ Готово! Разборы после каждой игры — до ${dateRu(until)}.${kind === 'm' ? ' Подписка продлится сама, отменить можно в настройках Telegram → Мои звёзды.' : ''}${linked ? '' : '\n\nОсталось привязать профиль: открой Witchblade → Профиль → «Разбор после каждой игры».'}`, reply_markup: linked ? undefined : startKeyboard(env) });
  const adm = String(env.ADMIN_IDS || '').split(/[\s,]+/).filter(Boolean);
  for (const a of adm) await tg(env, 'sendMessage', { chat_id: a, text: `⭐ Оплата: ${sp.total_amount} звёзд, ${kind === 'm' ? 'месяц' : 'неделя'}, от ${tgId}${msg.from.username ? ' @' + msg.from.username : ''}` });
}
async function refundUser(env, tgId) {
  const pays = (await env.DB.prepare('SELECT * FROM an_pay WHERE tg = ?1 AND refunded = 0').bind(tgId).all()).results || [];
  let n = 0;
  for (const p of pays) {
    if (p.recurring) await tg(env, 'editUserStarSubscription', { user_id: tgId, telegram_payment_charge_id: p.charge, is_canceled: true });
    const r = await tg(env, 'refundStarPayment', { user_id: tgId, telegram_payment_charge_id: p.charge });
    if (r.ok) { n++; await env.DB.prepare('UPDATE an_pay SET refunded = 1 WHERE charge = ?1').bind(p.charge).run(); }
  }
  await env.DB.prepare('UPDATE an_users SET sub_until = 0 WHERE tg = ?1').bind(tgId).run();
  return n;
}
async function anAdminText(env) {
  await anSchema(env);
  const now = nowS(), one = async (sql, ...a) => (await env.DB.prepare(sql).bind(...a).first()) || {};
  const b = await budget(env);
  const linked = await one('SELECT COUNT(*) n FROM an_users WHERE acc IS NOT NULL');
  const trial = await one('SELECT COUNT(*) n FROM an_users WHERE trial_left > 0 AND acc IS NOT NULL');
  const subs = await one('SELECT COUNT(*) n FROM an_users WHERE sub_until > ?1', now);
  const sent = await one('SELECT COALESCE(SUM(sent),0) n FROM an_users');
  const pay = await one('SELECT COUNT(*) n, COALESCE(SUM(stars),0) s FROM an_pay WHERE refunded = 0');
  return `<b>Разборы игр</b> ${ANC.on(env) ? '— включены' : '— ВЫКЛЮЧЕНЫ (AN_ENABLED)'}\nПривязано профилей: ${linked.n}\nНа пробном периоде: ${trial.n}\nС подпиской: ${subs.n}\nОтправлено разборов: ${sent.n}\nОплат: ${pay.n} на ${pay.s} ⭐\n\nOpenDota сегодня: ${b.od} из ${ANC.cap(env)}${b.limited ? ` (отказов 429: ${b.limited})` : ''}\nSteam сегодня: ${b.steam}${env.STEAM_KEY ? '' : ' (ключ STEAM_KEY не задан)'}`;
}
/* команды и кнопки разборов; true — обработано */
async function anCommand(env, m, t) {
  if (t.startsWith('/paysupport')) {
    const q = t.slice(11).trim();
    if (!q) { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Проблема с оплатой? Напиши одним сообщением: /paysupport и что случилось. Мы ответим и при необходимости вернём звёзды.' }); return true; }
    for (const a of String(env.ADMIN_IDS || '').split(/[\s,]+/).filter(Boolean)) await tg(env, 'sendMessage', { chat_id: a, text: `🆘 paysupport от ${m.from.id}${m.from.username ? ' @' + m.from.username : ''}:\n${q}\n\nВернуть: /refund ${m.from.id}` });
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Передали. Ответим в ближайшее время.' }); return true;
  }
  if (!env.DB) return false;
  if (t === '/stop') { await anSchema(env); await env.DB.prepare('UPDATE an_users SET notify = 0 WHERE tg = ?1').bind(m.from.id).run(); await tg(env, 'sendMessage', { chat_id: m.chat.id, text: 'Разборы выключены. Включить снова — в приложении, вкладка «Профиль».' }); return true; }
  if (!isAdmin(env, m.from.id)) return false;
  if (t === '/an') { await tg(env, 'sendMessage', { chat_id: m.chat.id, text: await anAdminText(env), parse_mode: 'HTML' }); return true; }
  if (t.startsWith('/refund ')) { await anSchema(env); const id = parseInt(t.split(' ')[1], 10); const n = id ? await refundUser(env, id) : 0; await tg(env, 'sendMessage', { chat_id: m.chat.id, text: `Возвратов: ${n}` }); return true; }
  if (t === '/refundall') {
    await anSchema(env);
    const ids = ((await env.DB.prepare('SELECT DISTINCT tg FROM an_pay WHERE refunded = 0 LIMIT 15').all()).results || []).map(r => r.tg);
    let n = 0; for (const id of ids) n += await refundUser(env, id);
    const left = await env.DB.prepare('SELECT COUNT(DISTINCT tg) n FROM an_pay WHERE refunded = 0').first();
    await tg(env, 'sendMessage', { chat_id: m.chat.id, text: `Вернул ${n} оплат. Осталось людей с невозвращёнными оплатами: ${left.n}${left.n ? ' — отправь /refundall ещё раз' : ''}.` }); return true;
  }
  if (t.startsWith('/teststeam ')) { const acc = t.split(' ')[1]; const s = await steamLatest(env, acc); await tg(env, 'sendMessage', { chat_id: m.chat.id, text: env.STEAM_KEY ? (s === undefined ? 'Steam не ответил или история скрыта — будет запасной путь через OpenDota.' : s ? `Steam работает. Последняя игра: ${s.id}, ${dateRu(s.t)}` : 'Steam работает, но игр нет.') : 'Ключ STEAM_KEY не задан.' }); return true; }
  if (t.startsWith('/testan ')) { const [, acc, mid] = t.split(' '); const mm = mid ? await odGet(env, `/matches/${mid}`) : null; const lg = !mid ? await latestGame(env, acc) : null; const match = mm || (lg ? await odGet(env, `/matches/${lg.id}`) : null); const p = match && match.players && match.players.find(x => String(x.account_id) === String(acc)); await tg(env, 'sendMessage', { chat_id: m.chat.id, text: p ? anText(anBuild(match, p, await heroNames()), match.match_id, 0, 0) : 'Не нашёл игру или игрока в ней.', parse_mode: 'HTML', disable_web_page_preview: true }); return true; }
  return false;
}
async function anCallback(env, cq) {
  const ans = t => tg(env, 'answerCallbackQuery', { callback_query_id: cq.id, text: t });
  if (cq.data === 'an:off') { await anSchema(env); await env.DB.prepare('UPDATE an_users SET notify = 0 WHERE tg = ?1').bind(cq.from.id).run(); return ans('Разборы выключены. Включить снова — в приложении.'); }
  return ans('');
}
async function anApi(env, path, body, user) {
  if (!ANC.on(env) || !env.DB) return { enabled: false };
  await anSchema(env);
  if (path === '/api/an/status') return anStatus(env, user.id);
  if (path === '/api/an/link') return anLink(env, user.id, body.acc, body.base);
  if (path === '/api/an/notify') { await env.DB.prepare('UPDATE an_users SET notify = ?2, next_check = 0 WHERE tg = ?1').bind(user.id, body.on ? 1 : 0).run(); return anStatus(env, user.id); }
  if (path === '/api/an/buy') { const link = await invoiceLink(env, user.id, body.kind === 'm' ? 'm' : 'w'); return link ? { link } : { error: 'Не получилось создать счёт' }; }
  return { error: 'unknown' };
}

async function onUpdate(env, u) {
  if (u.pre_checkout_query) return onPreCheckout(env, u.pre_checkout_query);
  if (u.callback_query && /^an:/.test(u.callback_query.data || '')) return anCallback(env, u.callback_query);
  if (u.callback_query) return onCallback(env, u.callback_query);
  const m = u.message; if (!m || !m.chat || m.chat.type !== 'private') return;
  if (m.successful_payment) return onPaid(env, m);
  const t = (m.text || '').trim();
  const c = cfg(env);
  if (await anCommand(env, m, t)) return;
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
  async scheduled(event, env, ctx) { ctx.waitUntil(Promise.all([pollDrafts(env).catch(() => {}), pollAnalysis(env).catch(() => {})])); },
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

    if (u.pathname.startsWith('/api/an/') && req.method === 'POST') {
      const body = await req.json().catch(() => ({}));
      const user = await checkInitData(env, body.initData);
      if (!user) return J({ error: 'bad initData' }, 401);
      try { return J(await anApi(env, u.pathname, body, user)); } catch (e) { const why = String(e && (e.message || e)).slice(0, 200); ctx.waitUntil(Promise.all(String(env.ADMIN_IDS || '').split(/[\s,]+/).filter(Boolean).map(a => tg(env, 'sendMessage', { chat_id: a, text: `⚠️ Ошибка разборов (${u.pathname}) у ${user.id}: ${why}` })))); return J({ error: 'Ошибка сервера: ' + why }, 500); }
    }

    if (u.pathname === '/setup') {
      const c = cfg(env);
      const out = {};
      out.webhook = await tg(env, 'setWebhook', { url: u.origin + '/tg', secret_token: await webhookSecret(env), allowed_updates: ['message', 'callback_query', 'pre_checkout_query'], drop_pending_updates: true });
      out.commands = await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Открыть Witchblade' }, { command: 'help', description: 'Помощь' }, { command: 'stop', description: 'Выключить разборы игр' }, { command: 'paysupport', description: 'Помощь с оплатой' }] });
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
