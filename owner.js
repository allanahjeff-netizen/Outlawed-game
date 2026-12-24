/* The owner's side: /owner in the browser. It opens with OWNER_KEY and never shows roles or secret words, so the owner can still play fairly. */
const crypto = require('crypto'), Themes = require('./themes.js'); const placed = L => L.map(x => ({ ...x, place: (Themes.LIST.find(t => t.id === x.place) || { name: x.place }).name }));
const KEY = process.env.OWNER_KEY || '', ON = KEY.length >= 12, HOURS = 12;
const sign = t => crypto.createHmac('sha256', KEY).update('owner:' + t).digest('base64url'), eq = (a, b) => { const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest(); return crypto.timingSafeEqual(x, y); };
const cookie = q => { const m = /(?:^|;\s*)owner=(\d+)\.([\w-]+)/.exec(q.headers.cookie || ''); return !!m && +m[1] > Date.now() && eq(m[2], sign(m[1])); };
const line = (t, n) => String(t == null ? '' : t).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n), int = (v, a, b) => Math.max(a, Math.min(b, Math.floor(+v) || 0));
const oops = (m, code = 400) => { throw Object.assign(new Error(m), { code }); };
/* A cell that starts like a formula is quoted, so a player's name cannot run anything in Excel. */
const csv = rows => '\ufeff' + rows.map(r => r.map(v => { let t = v == null ? '' : v instanceof Date ? v.toISOString() : String(v); if (/^[=+\-@\t]/.test(t) && typeof v !== 'number') t = "'" + t; return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }).join(',')).join('\r\n');

async function handle(q, s, u, ip, x) {
  const { json, store, conf, rooms } = x, secure = /https/.test(q.headers['x-forwarded-proto'] || '') ? '; Secure' : '';
  const set = (v, age) => ({ 'Set-Cookie': `owner=${v}; Path=/api/owner; HttpOnly; SameSite=Strict; Max-Age=${age}${secure}` }), post = q.method === 'POST';
  if (post && (!/^application\/json/.test(q.headers['content-type'] || '') || (q.headers.origin && new URL(q.headers.origin).host !== q.headers.host))) return json(s, 403, { error: 'Not allowed.' });
  if (u === 'login' && post) { if (!ON) return json(s, 503, { error: 'Set OWNER_KEY on the server first. It needs at least 12 characters.' }); if (!x.allow('login' + ip, 8, 900000) || !x.allow('login', 60, 900000)) return json(s, 429, { error: 'Too many tries. Wait 15 minutes.' });
    const m = await x.body(q); if (!eq(line(m.key, 200), KEY)) { store.note('Someone tried to open the owner page with a wrong key.'); return json(s, 401, { error: 'That key is not right.' }); } const t = Date.now() + HOURS * 3600000; store.note('You signed in.'); return json(s, 200, { ok: true }, set(`${t}.${sign(t)}`, HOURS * 3600)); }
  if (!ON || !cookie(q)) return json(s, 401, { error: 'Sign in first.', setup: !ON });
  if (u === 'logout' && post) return json(s, 200, { ok: true }, set('', 0));
  const p = new URL(q.url, 'http://x').searchParams, off = int(p.get('off'), 0, 1e6), find = line(p.get('q'), 40);
  const base = () => { const m = process.memoryUsage(), L = x.live(); return { rooms: L.length, playing: L.reduce((n, r) => n + r.players.filter(a => a.online).length, 0), up: Date.now() - x.STARTED, memory: Math.round(m.rss / 1048576), database: store.state(), closed: conf.closed, version: (process.env.RENDER_GIT_COMMIT || '').slice(0, 7) }; };
  const file = (name, type, b) => { s.writeHead(200, { 'Content-Type': type, 'Content-Disposition': `attachment; filename="${name}"`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); s.end(b); };
  if (!post) {
    if (u === 'live') return json(s, 200, { ...base(), list: x.live() });
    if (u === 'overview') return json(s, 200, { ...base(), stats: store.on ? await store.overview() : null });
    if (u === 'settings') return json(s, 200, conf);
    if (!store.on) oops('Connect a database first.', 503);
    if (u === 'lobbies') return json(s, 200, await store.lobbies(find, off)); if (u === 'lobby') return json(s, 200, await store.members(line(p.get('id'), 40)));
    if (u === 'games') return json(s, 200, placed(await store.games(40))); if (u === 'places') return json(s, 200, { places: placed(await store.places()), balance: await store.balance() }); if (u === 'people') return json(s, 200, await store.people(find, off));
    if (u === 'feedback') return json(s, 200, await store.q('select * from feedback order by done, created desc limit 100')); if (u === 'errors') return json(s, 200, await store.q('select * from errors order by last_seen desc limit 50')); if (u === 'log') return json(s, 200, await store.q('select * from log order by id desc limit 100'));
    const day = new Date().toISOString().slice(0, 10);
    if (u === 'backup') { store.note('You downloaded a backup.'); return file(`outlawed-backup-${day}.json`, 'application/json', JSON.stringify(await store.backup())); }
    if (u === 'scores.csv') return file(`outlawed-scores-${day}.csv`, 'text/csv; charset=utf-8', csv([['Lobby', 'Player', 'Points', 'Games', 'Games won', 'Right votes', 'Last played'], ...(await store.q('select l.name as l, m.name, m.score, m.games, m.wins, m.right_votes, m.last_seen from members m join lobbies l on l.id=m.lobby order by l.name, m.score desc')).map(r => Object.values(r))]));
    return json(s, 404, { error: 'Not found.' });
  }
  const m = await x.body(q, u === 'restore' ? 30e6 : 65536), done = what => { store.note(what); return json(s, 200, { ok: true }); };
  if (u === 'room') {
    const r = rooms.get(line(m.code, 4)); if (!r) oops('That room has closed.', 404); const n = r.game.lobby.name;
    if (m.do === 'say') { const t = line(m.text, 200); if (!t) oops('Write a message first.'); x.tell(r, `Message from Outlawed: ${t}`); return done(`Message to “${n}”: ${t}`); }
    if (m.do === 'close') { x.closeRoom(r, 'This lobby was closed by Outlawed. Finished games are saved.'); return done(`Closed the room of “${n}”.`); }
    if (m.do === 'kick') { const a = r.seats.get(m.id), pl = r.game.P(m.id); if (!a || !pl) oops('That player has left.', 404); r.seats.delete(m.id); r.game.remove(m.id); if (a.ws) { a.ws.send(JSON.stringify({ t: 'err', m: 'You were removed from this lobby.', gone: true })); a.ws.close(); } r.game.touch(); return done(`Removed ${pl.name} from “${n}”.`); }
    oops('Not found.', 404);
  }
  if (u === 'settings') {
    const c = {}; if ('announcement' in m) c.announcement = line(m.announcement, 200); if ('closed' in m) c.closed = !!m.closed; if ('maxRooms' in m) c.maxRooms = int(m.maxRooms, 1, 2000); if ('contact' in m) c.contact = line(m.contact, 120);
    if ('names' in m) c.names = [...new Set((Array.isArray(m.names) ? m.names : String(m.names).split(/[\n,]+/)).map(w => line(w, 20).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')).filter(w => w.length > 1))].slice(0, 200);
    if (store.on) for (const k in c) await store.set(k, c[k]); Object.assign(conf, c); return done(`Changed settings: ${Object.keys(c).join(', ')}.`);
  }
  if (!store.on) oops('Connect a database first.', 503); const id = line(m.id, 64), key = line(m.key, 20).toLowerCase(), liveIn = () => { if ([...rooms.values()].some(r => r.game.lobby && r.game.lobby.id === id)) oops('That lobby is open right now. Wait until they finish, or close the room first.', 409); };
  const [L] = ['score', 'free', 'member', 'lobby'].includes(u) ? await store.q('select name from lobbies where id=$1', [id]) : [{}]; if (!L) oops('That lobby is gone.', 404);
  if (u === 'score') { liveIn(); const v = int(m.score, 0, 999999), [a] = await store.q('update members a set score=$3 from (select score from members where lobby=$1 and key=$2) b where a.lobby=$1 and a.key=$2 returning a.name, b.score as old', [id, key, v]); if (!a) oops('That player is gone.', 404); return done(`Changed ${a.name}’s points in “${L.name}” from ${a.old} to ${v}.`); }
  if (u === 'free') { liveIn(); await store.q('update members set device=null where lobby=$1 and key=$2', [id, key]); return done(`Freed the name ${key} in “${L.name}”.`); }
  if (u === 'member') { liveIn(); await store.q('delete from members where lobby=$1 and key=$2', [id, key]); return done(`Removed ${key} from “${L.name}”.`); }
  if (u === 'lobby') { liveIn(); await store.q('delete from lobbies where id=$1', [id]); return done(`Deleted the lobby “${L.name}”.`); }
  if (u === 'ban') { const [a] = await store.q('update devices set banned=$2 where id=$1 returning name', [id, !!m.on]); if (!a) oops('That player is gone.', 404); await x.reban(); return done(`${m.on ? 'Blocked' : 'Unblocked'} ${a.name}.`); }
  if (u === 'feedback') { await store.q('update feedback set done=$2 where id=$1', [int(m.id, 0, 1e15), !!m.done]); return json(s, 200, { ok: true }); }
  if (u === 'errors') { await store.q('delete from errors'); return done('Cleared the list of problems.'); }
  if (u === 'restore') { const n = await store.restore(m).catch(e => oops(e.message)); return done(`Restored ${n} rows from a backup.`); }
  json(s, 404, { error: 'Not found.' });
}
module.exports = { handle, on: ON };
