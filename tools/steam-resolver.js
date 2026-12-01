// Witchblade: превращает адрес профиля Steam (steamcommunity.com/id/НИК) в SteamID.
// Вставить целиком в Cloudflare Worker и нажать Deploy. Ключи не нужны.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS' };
const json = (o, s = 200, extra = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS, ...extra } });

export default {
  async fetch(req, env, ctx) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url);
    const id = (u.searchParams.get('id') || '').trim();
    if (!/^[A-Za-z0-9_-]{2,64}$/.test(id)) return json({ error: 'bad id' }, 400);

    const cache = caches.default;
    const key = new Request('https://cache.witchblade/vanity/' + id.toLowerCase());
    const hit = await cache.match(key);
    if (hit) return new Response(hit.body, hit);

    const r = await fetch('https://steamcommunity.com/id/' + encodeURIComponent(id) + '/?xml=1', { headers: { 'User-Agent': 'witchblade.space' } });
    const t = await r.text();
    const m = t.match(/<steamID64>(\d{17})<\/steamID64>/);
    if (!m) return json({ error: 'not found' }, 404, { 'Cache-Control': 'public, max-age=600' });
    const name = (t.match(/<steamID><!\[CDATA\[([\s\S]*?)\]\]><\/steamID>/) || [])[1] || '';
    const avatar = (t.match(/<avatarFull><!\[CDATA\[([^\]]*)\]\]><\/avatarFull>/) || [])[1] || '';
    const res = json({ steamid: m[1], name, avatar }, 200, { 'Cache-Control': 'public, max-age=86400' });
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  }
};
