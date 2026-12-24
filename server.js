const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), zlib = require('zlib');
const { WebSocketServer } = require('ws'); const { Game } = require('./engine.js'); const store = require('./store.js'), owner = require('./owner.js');
const PORT = process.env.PORT || 3000, PUB = __dirname, STARTED = Date.now();
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
// Optional: ICE_SERVERS='[{"urls":"turn:...","username":"...","credential":"..."}]' for voice on strict networks.
let ICE = [{ urls: 'stun:stun.l.google.com:19302' }]; try { if (process.env.ICE_SERVERS) ICE = ICE.concat(JSON.parse(process.env.ICE_SERVERS)); } catch { console.error('ICE_SERVERS is not valid JSON; ignoring it.'); }

/* ---------- limits: counted per address in memory only, never stored ---------- */
const hits = new Map(), allow = (key, max, ms) => { const n = Date.now(); let h = hits.get(key); if (!h || n > h.till) hits.set(key, h = { n: 0, till: n + ms }); return ++h.n <= max; };
setInterval(() => { const n = Date.now(); for (const [k, h] of hits) if (n > h.till) hits.delete(k); }, 60000).unref();
const ipOf = q => String(q.headers['cf-connecting-ip'] || String(q.headers['x-forwarded-for'] || '').split(',')[0] || q.socket.remoteAddress || '').trim().slice(0, 60);

/* ---------- settings the owner can change while the game runs ---------- */
const conf = { announcement: '', closed: false, maxRooms: 500, names: [], contact: '' }; let bans = new Set();
const NAMES = Object.keys(conf);
async function load() { if (!store.on) return; try { const s = await store.settings(); for (const k of NAMES) if (k in s) conf[k] = s[k]; bans = new Set(await store.banned()); } catch (e) { console.error('Settings not loaded:', e.message); setTimeout(load, 15000).unref(); } }

/* ---------- pages ---------- */
const FILES = ['index.html', 'themes.js', 'avatar.js', 'scene.js', 'engine.js', 'games.js', 'world.js', 'client.js', 'style.css', 'admin.html', 'admin.js', 'privacy.html', 'privacy.js'], cache = new Map();
const etag = b => '"' + crypto.createHash('sha1').update(b).digest('base64url') + '"';
const pack = (name, b) => { b = Buffer.from(b); const x = { b, z: zlib.gzipSync(b), tag: etag(b), type: TYPES[path.extname(name)] }; return x; };
function file(name, invite) {
  const key = name + (invite ? '+' : ''); if (cache.has(key)) return cache.get(key); let b = fs.readFileSync(path.join(PUB, name));
  if (name === 'index.html') b = b.toString().replace('data-online="no"', 'data-online="yes"').replace(/(src|href)="(?=[a-z]+\.(js|css)")/g, '$1="/').replace('<meta charset="utf-8">', `<meta charset="utf-8"><meta property="og:type" content="website"><meta property="og:title" content="${invite ? 'You’re wanted! Join my Outlawed lobby' : 'Outlawed'}"><meta property="og:description" content="Find the imposter before they frame you. 4 to 10 players, free in your browser.">`);
  const x = pack(name, b); cache.set(key, x); return x;
}
const SAFE = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'X-Frame-Options': 'DENY', 'Permissions-Policy': 'camera=(), geolocation=(), microphone=(self)', 'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' ws: wss:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'" };
const json = (s, code, o, head = {}) => { s.writeHead(code, { ...SAFE, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...head }); s.end(JSON.stringify(o)); };
const body = (q, max = 16384) => new Promise((ok, no) => { let n = 0; const b = []; q.on('data', d => { n += d.length; if (n > max) { no(Object.assign(new Error('That is too big.'), { code: 413 })); q.destroy(); } else b.push(d); }); q.on('end', () => { try { ok(JSON.parse(Buffer.concat(b).toString() || '{}') || {}); } catch { no(Object.assign(new Error('That was not readable.'), { code: 400 })); } }); q.on('error', no); });
const text = (t, n) => String(t == null ? '' : t).replace(/[\u0000-\u0009\u000b-\u001f]+/g, ' ').trim().slice(0, n), DEV = /^[a-z0-9-]{16,64}$/i, dev = d => typeof d === 'string' && DEV.test(d) ? store.hash(d) : null;

async function api(q, s, u, ip) {
  if (u === '/api/status') { let n = 0; for (const r of rooms.values()) n += people(r); return json(s, 200, { announcement: conf.announcement, closed: conf.closed, contact: conf.contact, playing: n }); }
  if (q.method !== 'POST') return json(s, 405, { error: 'Not allowed.' });
  if (!/^application\/json/.test(q.headers['content-type'] || '')) return json(s, 415, { error: 'Not allowed.' });
  if (u === '/api/feedback') {
    if (!allow('fb' + ip, 6, 600000)) return json(s, 429, { error: 'That is a lot of messages. Try again in a few minutes.' }); const m = await body(q), t = text(m.text, 1500); if (t.length < 3) return json(s, 400, { error: 'Write a little more.' });
    if (!store.on) return json(s, 503, { error: 'Messages cannot be saved yet.' }); await store.feedback({ kind: ['bug', 'idea', 'player', 'other'].includes(m.kind) ? m.kind : 'other', body: t, name: text(m.name, 14) || null, device: dev(m.device) }); return json(s, 200, { ok: true });
  }
  if (u === '/api/error') { if (allow('er' + ip, 10, 600000)) { const m = await body(q); if (m.message) store.problem('browser', text(m.message, 300), text(m.detail, 2000)); } return json(s, 200, { ok: true }); }
  if (u === '/api/forget') { if (!allow('fg' + ip, 5, 600000)) return json(s, 429, { error: 'Try again in a few minutes.' }); const d = dev((await body(q)).device); if (!d) return json(s, 400, { error: 'This browser has nothing saved.' }); if (store.on) await store.forget(d); for (const r of rooms.values()) for (const [k, x] of r.owners) if (x === d) r.owners.delete(k); return json(s, 200, { ok: true }); }
  json(s, 404, { error: 'Not found.' });
}
const server = http.createServer(async (q, s) => {
  try {
    const u = q.url.split('?')[0], ip = ipOf(q); if (u === '/health') return s.end('ok');
    if (u.startsWith('/api/owner/')) return await owner.handle(q, s, u.slice(11), ip, { json, body, allow, store, conf, NAMES, rooms, live, closeRoom, tell, people, STARTED, FILES, reban: async () => { bans = new Set(await store.banned()); for (const w of wss.clients) if (w.device && bans.has(w.device)) w.close(); } });
    if (u.startsWith('/api/')) return await api(q, s, u, ip);
    const invite = /^\/wanted\/[A-Za-z]{4}\/?$/.test(u), name = u === '/' || invite ? 'index.html' : u === '/owner' ? 'admin.html' : u === '/privacy' ? 'privacy.html' : u.slice(1);
    if (!FILES.includes(name) || (q.method !== 'GET' && q.method !== 'HEAD')) { s.writeHead(404, SAFE); return s.end('Not found'); }
    const f = file(name, invite), h = { ...SAFE, 'Content-Type': f.type, 'Cache-Control': 'no-cache', ETag: f.tag, Vary: 'Accept-Encoding' }; if (name.startsWith('admin')) h['X-Robots-Tag'] = 'noindex';
    if (q.headers['if-none-match'] === f.tag) { s.writeHead(304, h); return s.end(); }
    const z = /\bgzip\b/.test(q.headers['accept-encoding'] || ''); if (z) h['Content-Encoding'] = 'gzip'; const b = z ? f.z : f.b; h['Content-Length'] = b.length; s.writeHead(200, h); s.end(q.method === 'HEAD' ? undefined : b);
  } catch (e) { if (!e.code || typeof e.code !== 'number') { console.error(e.message); store.problem('server', e.message, e.stack); } if (!s.headersSent) json(s, typeof e.code === 'number' ? e.code : 500, { error: typeof e.code === 'number' ? e.message : store.on && !store.state().ok ? 'The database is not answering. Try again in a moment.' : 'Something went wrong.' }); else s.end(); }
});

/* ---------- rooms ---------- */
const same = q => { const o = q.headers.origin; if (!o) return true; try { return new URL(o).host === q.headers.host; } catch { return false; } };
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024, verifyClient: i => same(i.req) && allow('ws' + ipOf(i.req), 240, 600000) }), rooms = new Map(), opening = new Map(); let stopping = false;
const send = (w, o) => { if (w && w.readyState === 1) w.send(JSON.stringify(o)); };
const people = r => [...r.seats.values()].filter(x => x.ws).length;
const newCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let c; do c = Array.from({ length: 4 }, () => A[crypto.randomInt(A.length)]).join(''); while (rooms.has(c) || opening.has(c)); return c; };
/* Many changes can land together in a big room, so they go out in one update. */
const soon = r => { if (!r.timer) r.timer = setTimeout(() => { r.timer = 0; if (r.game.rev !== r.sent) push(r); }, 40); };
const push = r => { r.sent = r.game.rev; try { for (const [id, x] of r.seats) send(x.ws, { t: 'view', v: r.game.view(id) }); } catch (e) { broken(r, e); } };
/* One broken room must not stop the others. If it keeps failing, only that room closes. */
const broken = (r, e) => { console.error(r.code, e.stack); store.problem('room', e.message, e.stack); if ((r.bad = (r.bad || 0) + 1) > 5) closeRoom(r, 'This game hit a problem and had to close. Your earlier scores are safe.'); };
const tell = (r, t) => { r.game.say(null, t); push(r); };
function closeRoom(r, why) { for (const x of r.seats.values()) if (x.ws) { send(x.ws, { t: 'err', m: why, gone: true }); x.ws.close(); } rooms.delete(r.code); }
const live = () => [...rooms.values()].map(r => ({ code: r.code, name: r.game.lobby ? r.game.lobby.name : '', phase: r.game.phase, place: r.game.phase === 'lobby' ? null : r.game.theme && r.game.theme.name, round: r.game.round, bots: r.game.players.filter(p => p.bot).length, since: r.made, players: [...r.seats].map(([id, x]) => ({ id, name: (r.game.P(id) || {}).name, online: !!x.ws })).filter(p => p.name) }));
const clean = n => { n = text(n, 14); return conf.names.some(w => w && n.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '').includes(w)) ? 'Player' : n; };
const byLobby = id => [...rooms.values()].find(r => r.game.lobby && r.game.lobby.id === id);

/* Opens a room for a lobby. The database knows best; without it, the host's own copy is used. */
async function openRoom(m, code) {
  let known = null; const lid = typeof m.lid === 'string' && /^[a-z0-9-]{6,40}$/.test(m.lid) ? m.lid : null;
  if (lid && store.on) try { known = await Promise.race([store.lobby(lid), new Promise((_, no) => setTimeout(() => no(new Error('The database was too slow.')), 6000))]); } catch (e) { console.error('Lobby not loaded:', e.message); }
  const there = lid && byLobby(lid); if (there) { if (!people(there) && there.game.phase !== 'lobby') { record(there); there.game.vacate(); there.seats.clear(); } return there; }
  const r = { code, game: new Game({ code, random: () => crypto.randomInt(2 ** 32) / 2 ** 32 }), seats: new Map(), owners: new Map(known ? known.owners : []), sent: 0, empty: 0, made: Date.now(), saved: null };
  r.game.open(known ? known.name : m.lobby, lid, known ? known.save : m.save); r.base = r.game.dump().scores; r.fresh = r.base.length > 0; rooms.set(code, r); return r;
}
/* A finished game is written down once. */
function record(r) {
  const g = r.game; if (g.phase !== 'over') { r.saved = null; return; } if (r.saved) return; r.saved = crypto.randomUUID(); if (!store.on) return; const d = g.dump();
  store.saveGame({ id: r.saved, lobby: g.lobby, base: r.base, spent: d.spent, played: d.played, place: g.theme.id, players: g.players.length, imps: g.imps.length, joker: !!g.joker, pack: !!g.pack && g.mode !== 'place', result: g.result, rounds: g.round, started: new Date(g.began0), ended: new Date(),
    humans: g.players.filter(p => p.human).map(p => { const role = g.isImp(p.id) ? 'imposter' : p.id === g.joker ? 'joker' : 'crew'; return { name: p.name, av: p.av, device: r.owners.get(store.low(p.name)) || null, points: p.gain, right: p.right || 0, role, won: g.result === role, fate: p.fate }; }) });
}
wss.on('connection', (ws, req) => {
  const ip = ipOf(req); let room = null, id = null, n = 0, busy = false; const meter = setInterval(() => n = 0, 1000); ws.alive = true; ws.on('pong', () => ws.alive = true); ws.on('error', () => {});
  const fail = (m, gone) => send(ws, { t: 'err', m, gone });
  const sit = (r, pid, token) => { room = r; id = pid; r.seats.set(pid, { ws, token, gone: 0 }); send(ws, { t: 'joined', code: r.code, id: pid, token, lid: r.game.lobby.id, lobby: r.game.lobby.name, ice: ICE }); send(ws, { t: 'view', v: r.game.view(pid) }); soon(r); };
  function enter(r, m) {
    const name = clean(m.name) || 'Player', key = store.low(name), mine = r.owners.get(key);
    if (mine && mine !== ws.device && !r.game.players.some(p => store.low(p.name) === key)) return fail(`“${name}” belongs to someone else in this lobby. Pick another name, or ask the host to free it.`);
    const p = r.game.add(name, false, m.av); if (p.error) return fail(p.error); const k = store.low(p.name); if (ws.device && !r.owners.has(k)) r.owners.set(k, ws.device); store.seen(ws.device, p.name);
    if (r.fresh) { r.fresh = false; r.game.say(null, `This lobby carries on from last time. Scores: ${r.game.dump().scores.sort((a, b) => b[1] - a[1]).map(x => x.slice(0, 2).join(' ')).join(', ')}.`); } sit(r, p.id, crypto.randomUUID());
  }
  async function first(m) {
    ws.device = dev(m.device); if (ws.device && bans.has(ws.device)) return fail('You can’t play here.', true); if (stopping) return fail('The game is being updated. Try again in a minute.');
    if (m.t === 'create') {
      if (conf.closed) return fail(conf.announcement || 'New lobbies are closed for a moment. Try again soon.'); if (rooms.size + opening.size >= conf.maxRooms) return fail('The server is full. Try again later.'); if (!allow('new' + ip, 30, 600000)) return fail('That is a lot of lobbies. Try again in a few minutes.');
      const code = newCode(); opening.set(code, 1); let r; try { r = await openRoom(m, code); } finally { opening.delete(code); } if (ws.readyState !== 1) { if (r.code === code) rooms.delete(code); return; } return enter(r, m);
    }
    const code = String(m.code || '').toUpperCase().trim(); if (opening.has(code) && opening.get(code).then) await opening.get(code); let r = rooms.get(code);
    /* After a restart the room is gone, but whoever was in it can bring the lobby back under the same code. */
    if (!r && m.token && typeof m.lid === 'string' && /^[A-Z]{4}$/.test(code) && !conf.closed && rooms.size < conf.maxRooms && allow('new' + ip, 30, 600000)) { const w = openRoom(m, code); opening.set(code, w); try { r = await w; } finally { opening.delete(code); } r.game.say(null, 'The server restarted, so the last game was lost. Finished games are safe.'); m.token = null; }
    if (!r) { if (!allow('bad' + ip, 30, 600000)) return fail('Too many wrong codes. Try again in a few minutes.', true); return fail('No room with that code.', true); }
    if (m.token) for (const [pid, x] of r.seats) if (x.token === m.token && r.game.P(pid)) { const p = r.game.P(pid), old = x.ws; p.online = true; p.bot = false; p.voice = false; r.game.touch(); sit(r, pid, x.token); if (old && old !== ws) old.close(); return; }
    enter(r, m);
  }
  ws.on('message', raw => { try { heard(raw); } catch (e) { if (room) broken(room, e); else console.error(e.stack); } });
  const heard = raw => {
    if (++n > 60) return; let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return;
    if (!room) { if (busy || !['create', 'join'].includes(m.t)) return; busy = true; first(m).catch(e => { console.error(e.message); store.problem('server', e.message, e.stack); fail('Something went wrong. Try again.'); }).finally(() => busy = false); return; }
    const g = room.game;
    if (m.t === 'act') { const clear = m.a && m.a.k === 'clear' && g.host === id && g.phase === 'lobby', e = g.act(id, m.a); if (typeof e === 'string') fail(e); if (clear) { room.base = []; store.resetScores(g.lobby.id, g.lobby.name); } record(room); if (g.rev !== room.sent) soon(room); }
    if (m.t === 'free' && g.host === id && g.phase === 'lobby') { const k = store.low(text(m.name, 14)); if (!g.players.some(p => store.low(p.name) === k) && room.owners.delete(k)) { store.freeName(g.lobby.id, k); tell(room, `The host freed the name “${text(m.name, 14)}”. Its owner can now join from another phone.`); } }
    if (m.t === 'rtc') { const x = room.seats.get(m.to); if (x) send(x.ws, { t: 'rtc', from: id, d: m.d }); }
    if (m.t === 'leave') { g.remove(id); room.seats.delete(id); push(room); room = null; }
  };
  ws.on('close', () => { clearInterval(meter); if (!room) return; const x = room.seats.get(id); if (!x || x.ws !== ws) return; x.ws = null; x.gone = Date.now(); const p = room.game.P(id); if (p) { p.online = false; p.voice = false; room.game.moveHost(); room.game.touch(); push(room); } });
});
setInterval(() => { const now = Date.now(); for (const r of rooms.values()) try {
  for (const [id, x] of r.seats) if (x.gone && now - x.gone > 30000) { x.gone = 0; r.game.remove(id); if (r.game.phase === 'lobby') r.seats.delete(id); }
  if (people(r)) r.empty = 0; else if (!r.empty) r.empty = now; else if (now - r.empty > 1200000) { rooms.delete(r.code); continue; } else if (now - r.empty > 60000) { if (r.game.players.length) { r.game.vacate(); r.seats.clear(); } continue; }
  r.game.tick(); record(r); if (r.game.rev !== r.sent) push(r); if (r.game.phase === 'tasks') for (const [id, x] of r.seats) send(x.ws, { t: 'pos', p: r.game.positions(id) });
} catch (e) { broken(r, e); } }, 110);
setInterval(() => wss.clients.forEach(w => { if (!w.alive) return w.terminate(); w.alive = false; w.ping(); }), 25000);

process.on('uncaughtException', e => { console.error(e.stack); store.problem('server', e.message, e.stack); });
process.on('unhandledRejection', e => { console.error(e); store.problem('server', (e && e.message) || e, e && e.stack); });
/* An update or restart: say so, save what is waiting, then stop. */
async function stop() { if (stopping) return; stopping = true; console.log('Stopping'); const ok = await store.idle(12000); if (!ok) console.error('Some games were not saved.'); for (const w of wss.clients) w.close(1012); await new Promise(r => setTimeout(r, 400)); await store.close(); process.exit(0); }
process.on('SIGTERM', stop); process.on('SIGINT', stop);
store.open().then(on => { console.log(on ? 'Database connected' : 'No database: scores stay in the players’ browsers'); if (on) { load(); store.tidy(); } }).catch(e => { console.error('Database problem:', e.message); setTimeout(load, 15000).unref(); });
setInterval(() => { if (rooms.size) store.tidy(); }, 86400000).unref();
server.listen(PORT, () => console.log(`Outlawed is running on http://localhost:${PORT}`));
