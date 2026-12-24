const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { WebSocketServer } = require('ws'); const { Game } = require('./engine.js');
const PORT = process.env.PORT || 3000, PUB = __dirname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
// Optional: ICE_SERVERS='[{"urls":"turn:...","username":"...","credential":"..."}]' for voice on strict networks.
let ICE = [{ urls: 'stun:stun.l.google.com:19302' }]; try { if (process.env.ICE_SERVERS) ICE = ICE.concat(JSON.parse(process.env.ICE_SERVERS)); } catch { console.error('ICE_SERVERS is not valid JSON; ignoring it.'); }

const server = http.createServer((q, s) => {
  const u = q.url.split('?')[0]; if (u === '/health') return s.end('ok');
  const invite = /^\/wanted\/[A-Za-z]{4}\/?$/.test(u), name = u === '/' || invite ? 'index.html' : u.slice(1); if (!['index.html', 'themes.js', 'avatar.js', 'scene.js', 'engine.js', 'games.js', 'world.js', 'client.js', 'style.css'].includes(name)) { s.writeHead(404); return s.end('Not found'); }
  let b = fs.readFileSync(path.join(PUB, name)); if (name === 'index.html') { b = b.toString().replace('data-online="no"', 'data-online="yes"').replace(/(src|href)="(?=[a-z]+\.(js|css)")/g, '$1="/').replace('<meta charset="utf-8">', `<meta charset="utf-8"><meta property="og:type" content="website"><meta property="og:title" content="${invite ? 'You’re wanted! Join my Outlawed lobby' : 'Outlawed'}"><meta property="og:description" content="Find the imposter before they frame you. 4 to 10 players, free in your browser.">`); }
  s.writeHead(200, { 'Content-Type': TYPES[path.extname(name)], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }); s.end(b);
});
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 }), rooms = new Map();
const send = (w, o) => { if (w && w.readyState === 1) w.send(JSON.stringify(o)); };
const newCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let c; do c = Array.from({ length: 4 }, () => A[crypto.randomInt(A.length)]).join(''); while (rooms.has(c)); return c; };
/* Many changes can land together in a big room, so they go out in one update. */
const soon = r => { if (!r.timer) r.timer = setTimeout(() => { r.timer = 0; if (r.game.rev !== r.sent) push(r); }, 40); };
const push = r => { r.sent = r.game.rev; for (const [id, x] of r.seats) send(x.ws, { t: 'view', v: r.game.view(id) }); };

wss.on('connection', ws => {
  let room = null, id = null, n = 0; const meter = setInterval(() => n = 0, 1000); ws.alive = true; ws.on('pong', () => ws.alive = true); ws.on('error', () => {});
  const sit = (r, pid, token) => { room = r; id = pid; r.seats.set(pid, { ws, token, gone: 0 }); send(ws, { t: 'joined', code: r.code, id: pid, token, ice: ICE }); send(ws, { t: 'view', v: r.game.view(pid) }); soon(r); };
  ws.on('message', raw => {
    if (++n > 60) return; let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return;
    if (!room && m.t === 'create') {
      if (rooms.size >= 500) return send(ws, { t: 'err', m: 'The server is full. Try again later.' });
      const code = newCode(), r = { code, game: new Game({ code, random: () => crypto.randomInt(2 ** 32) / 2 ** 32 }), seats: new Map(), sent: 0, empty: 0 }; rooms.set(code, r); r.game.open(m.lobby, m.lid, m.save);
      const h = r.game.add(m.name, false, m.av), on = r.game.dump().scores; if (on.length) r.game.say(null, `This lobby carries on from last time. Scores: ${on.sort((a, b) => b[1] - a[1]).map(x => x.slice(0, 2).join(' ')).join(', ')}.`); return sit(r, h.id, crypto.randomUUID());
    }
    if (!room && m.t === 'join') {
      const r = rooms.get(String(m.code || '').toUpperCase().trim()); if (!r) return send(ws, { t: 'err', m: 'No room with that code.', gone: true });
      if (m.token) for (const [pid, x] of r.seats) if (x.token === m.token && r.game.P(pid)) { const p = r.game.P(pid), old = x.ws; p.online = true; p.bot = false; p.voice = false; r.game.touch(); sit(r, pid, x.token); if (old && old !== ws) old.close(); return; }
      const p = r.game.add(m.name, false, m.av); if (p.error) return send(ws, { t: 'err', m: p.error }); return sit(r, p.id, crypto.randomUUID());
    }
    if (!room) return;
    if (m.t === 'act') { const e = room.game.act(id, m.a); if (typeof e === 'string') send(ws, { t: 'err', m: e }); if (room.game.rev !== room.sent) soon(room); }
    if (m.t === 'rtc') { const x = room.seats.get(m.to); if (x) send(x.ws, { t: 'rtc', from: id, d: m.d }); }
    if (m.t === 'leave') { room.game.remove(id); room.seats.delete(id); push(room); room = null; }
  });
  ws.on('close', () => { clearInterval(meter); if (!room) return; const x = room.seats.get(id); if (!x || x.ws !== ws) return; x.ws = null; x.gone = Date.now(); const p = room.game.P(id); if (p) { p.online = false; p.voice = false; room.game.moveHost(); room.game.touch(); push(room); } });
});
setInterval(() => { const now = Date.now(); for (const r of rooms.values()) {
  for (const [id, x] of r.seats) if (x.gone && now - x.gone > 30000) { x.gone = 0; r.game.remove(id); if (r.game.phase === 'lobby') r.seats.delete(id); }
  if ([...r.seats.values()].some(x => x.ws)) r.empty = 0; else if (!r.empty) r.empty = now; else if (now - r.empty > 1200000) { rooms.delete(r.code); continue; } else if (now - r.empty > 60000) { if (r.game.players.length) { r.game.vacate(); r.seats.clear(); } continue; }
  r.game.tick(); if (r.game.rev !== r.sent) push(r); if (r.game.phase === 'tasks') for (const [id, x] of r.seats) send(x.ws, { t: 'pos', p: r.game.positions(id) }); } }, 110);
setInterval(() => wss.clients.forEach(w => { if (!w.alive) return w.terminate(); w.alive = false; w.ping(); }), 25000);
server.listen(PORT, () => console.log(`Outlawed is running on http://localhost:${PORT}`));
