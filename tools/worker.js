// Witchblade API proxy: кэширует запросы к OpenDota.
// Вставить целиком в редактор Cloudflare Worker и нажать Deploy.
// Необязательно: в Settings → Variables добавить секрет OPENDOTA_KEY (платный ключ OpenDota).

const UP = 'https://api.opendota.com/api';

// сколько секунд держать ответ в кэше
function ttl(path) {
  if (path.startsWith('/constants/')) return 86400;          // справочники героев/предметов: сутки
  if (path === '/heroStats') return 3600;                     // мета: час
  if (/^\/heroes\/\d+\/matchups/.test(path)) return 21600;    // матчапы: 6 часов
  if (/^\/matches\/\d+$/.test(path)) return 600;              // матч: 10 минут (может допарситься)
  if (path.startsWith('/search')) return 3600;                // поиск по нику: час
  if (path.startsWith('/request/')) return 0;                 // статус парса: без кэша
  if (path.startsWith('/players/')) return 300;               // профиль и матчи: 5 минут
  return 120;
}

function cors(h) {
  h.set('Access-Control-Allow-Origin', '*');
  h.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  h.set('Access-Control-Allow-Headers', 'Content-Type');
  return h;
}

export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(new Headers()) });

    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/')) return new Response('Witchblade API proxy', { status: 200 });
    const path = u.pathname.slice(4);
    const target = new URL(UP + path + u.search);
    if (env.OPENDOTA_KEY) target.searchParams.set('api_key', env.OPENDOTA_KEY);

    // POST (обновить профиль, распарсить матч) — без кэша
    if (req.method === 'POST') {
      const r = await fetch(target.toString(), { method: 'POST' });
      return new Response(r.body, { status: r.status, headers: cors(new Headers(r.headers)) });
    }
    if (req.method !== 'GET') return new Response('Method not allowed', { status: 405 });

    const sec = ttl(path);
    const cache = caches.default;
    const key = new Request('https://cache.witchblade/' + path + u.search);
    if (sec) {
      const hit = await cache.match(key);
      if (hit) { const h = cors(new Headers(hit.headers)); h.set('X-Cache', 'HIT'); return new Response(hit.body, { status: hit.status, headers: h }); }
    }

    const r = await fetch(target.toString(), { headers: { 'User-Agent': 'witchblade.gg' } });
    const h = cors(new Headers(r.headers));
    h.delete('set-cookie');
    h.set('X-Cache', 'MISS');
    if (r.ok && sec) {
      h.set('Cache-Control', 'public, max-age=' + sec);
      const body = await r.arrayBuffer();
      ctx.waitUntil(cache.put(key, new Response(body, { status: r.status, headers: h })));
      return new Response(body, { status: r.status, headers: h });
    }
    return new Response(r.body, { status: r.status, headers: h });
  }
};
