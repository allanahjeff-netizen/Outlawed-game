/* Game rules. Runs unchanged in the browser (solo with bots) and in Node (online rooms). */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./themes.js'), require('./avatar.js')); else root.Engine = make(root.Themes, root.Avatar); })(typeof self !== 'undefined' ? self : this, function (Themes, Avatar) {
  /* The four task rooms. Names and looks come from the place (themes.js). Each round every room gets one of these games (games.js). */
  const ROOMS = { engine: 1, kitchen: 1, van: 1, radio: 1 };
  const GAMES = { catch: 'Catch the goods', whack: 'Whack the thieves', slice: 'Slice them up', stack: 'Stack it high', run: 'Run for it', chase: 'Catch the runaway', spin: 'Stop the needle', beat: 'Hit the beat', lights: 'Copy the lights', shoot: 'Take the shot' };
  const EMOTES = ['Sus!', 'Follow me', 'Help!', 'Ha ha!', 'Not me!'], EVENTS = ['rush', 'fog', 'masks', 'prize'];
  /* The map: two floors with three rooms above a corridor on each, joined by stairs at both ends. Coordinates are where a character's feet are. */
  const CARS = ['engine', 'kitchen', 'lounge', 'van', 'radio', 'cabins'], CW = 400, BAY = 130, FL = 540, MW = BAY * 2 + CW * 3, MH = FL * 2, SPEED = 230, SIGHT = 430, DARK = 120, FOG = 170;
  const carX = r => BAY + (CARS.indexOf(r) % 3) * CW + CW / 2, carY = r => CARS.indexOf(r) > 2 ? FL : 0, isHall = z => z === 'hall0' || z === 'hall1', STAIRS = { stairL: 65, stairR: MW - 65 };
  const roomOver = (x, y) => { const c = Math.floor((x - BAY) / CW); return c < 0 || c > 2 ? null : CARS[(y >= FL ? 3 : 0) + c]; };
  const inDoor = x => { const l = (x - BAY) % CW; return x > BAY && x < MW - BAY && l >= 164 && l <= 236; };
  function zoneAt(x, y) {
    if (y > 456 && y < 902) for (const k in STAIRS) if (Math.abs(x - STAIRS[k]) <= 34) return k;
    const f = y >= FL ? 1 : 0, ly = y - f * FL; if (ly >= 362 && ly <= 456) return x >= 26 && x <= MW - 26 ? 'hall' + f : null;
    const r = roomOver(x, y), l = (x - BAY) % CW; if (!r) return null; if (ly >= 200 && ly <= 306) return l >= 30 && l <= 370 ? r : null; return ly > 306 && ly < 362 && inDoor(x) ? 'hall' + f : null;
  }
  /* shut(room) says whether this player cannot go in. Leaving is always allowed. */
  function canStep(x, y, nx, ny, shut) {
    const a = zoneAt(x, y), b = zoneAt(nx, ny), way = v => v % FL < 362 && v % FL > 306; if (!b) return false; if (isHall(b) && way(ny) && !way(y) && a === b && shut(roomOver(nx, ny))) return false;
    if (a === b || !a) return true; if (!isHall(a) && !isHall(b)) return false; if (isHall(a) && isHall(b)) return false; const r = isHall(a) ? b : a; if (STAIRS[r]) return true; if (!inDoor(x) && !inDoor(nx)) return false; return isHall(b) || !shut(b);
  }
  function route(x, y, tx, ty) {
    const a = zoneAt(x, y); let b, o = []; const sk = Object.keys(STAIRS).find(k => Math.abs(tx - STAIRS[k]) < 60);
    if (sk && ty > 470 && ty < 890) { b = sk; tx = STAIRS[sk]; } else { const f = ty >= 520 ? 1 : 0, r = roomOver(tx, f * FL), ly = ty - f * FL; tx = Math.max(32, Math.min(MW - 32, tx)); if (ly < 334 && r) { b = r; const m = carX(r); tx = Math.max(m - 166, Math.min(m + 166, tx)); ty = f * FL + Math.max(204, Math.min(302, ly)); } else { b = 'hall' + f; ty = f * FL + Math.max(368, Math.min(452, ly)); } }
    if (a === b && !(isHall(a) && y % FL < 362)) return [{ x: tx, y: ty }];
    let cx = x, f = y >= 680 ? 1 : 0; const bf = STAIRS[b] ? null : b === 'hall1' || carY(b) && !isHall(b) ? 1 : 0;
    if (STAIRS[a]) { cx = STAIRS[a]; f = bf == null ? f : bf; o.push({ x: cx, y: f * FL + 410 }); } else { f = y >= FL ? 1 : 0; if (!isHall(a)) { cx = carX(a); o.push({ x: cx, y: f * FL + 300 }, { x: cx, y: f * FL + 384 }); } else if (y % FL < 362) o.push({ x, y: f * FL + 384 }); }
    if (STAIRS[b]) { o.push({ x: STAIRS[b], y: f * FL + 410 }, { x: tx, y: ty }); return o; }
    if (bf !== f) { const k = Object.values(STAIRS).sort((p, q) => Math.abs(cx - p) + Math.abs(tx - p) - Math.abs(cx - q) - Math.abs(tx - q))[0]; o.push({ x: k, y: f * FL + 410 }, { x: k, y: bf * FL + 410 }); f = bf; }
    if (!isHall(b)) { const m = carX(b); o.push({ x: m, y: f * FL + 384 }, { x: m, y: f * FL + 300 }); } o.push({ x: tx, y: ty }); return o;
  }
  const RID = Object.keys(ROOMS);
  const BOTS = 'Odette Bruno Mabel Felix Ingrid Tobias Pearl Hugo Greta Silas Amara Otis Vera Kofi Nadia Jasper Lola Emeka Freya Rafael Zuri Milo Hana Dario Ines Kwame Edith Leo Yara Boris Tola Agnes Ravi Wanda Cyrus Bella Ike Selma Pablo Chidi Fern Oscar Mina Abel Rosa Jonas Dalia Viktor Ada Remy'.split(' ');
  const MAX = 10, MIN = 4, JOKER = 7, PICKS = 2, KNOCK = 30000, BELL = 40000;
  /* Points, all paid when the game ends so nobody can read anything into them before that. An innocent player scores for every round they voted for an imposter. An imposter scores for every round survived, and the Joker for being voted out. */
  const PTS = { vote: 20, survive: 5, joker: 50 };
  /* Hints that fit almost anything. Bots fall back on these, and use only these for words the host wrote. */
  const VAGUE = 'familiar funny classic special strange popular famous old new warm serious messy early friendly bold simple lovely slow quick heavy bright noisy useful rare'.split(' ');
  const PACK = { min: 5, max: 60, len: 24 };
  const line = (t, n) => String(t == null ? '' : t).replace(/[\s\u0000-\u001f]+/g, ' ').trim().slice(0, n);
  /* Seconds the host can choose from: per hint, and for the discussion and voting together (0 = until everyone has voted or the host ends it). */
  const TIMES = { talk: [10, 15, 20, 30, 45, 60], vote: [30, 60, 90, 120, 180, 300, 600, 0] };
  const low = w => String(w).toLowerCase();
  const plain = t => ' ' + low(t).replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
  /* How many imposters suit this many players, and the most that still leaves the innocent in the majority. */
  const autoImps = n => Math.max(1, Math.round(n / 9)), maxImps = n => Math.max(1, Math.floor((n - 1) / 2));
  const cap = s => s[0].toUpperCase() + s.slice(1);

  class Game {
    constructor(o = {}) {
      this.rnd = o.random || Math.random; this.now = o.now || Date.now; this.code = o.code || '';
      this.players = []; this.phase = 'lobby'; this.round = 0; this.chat = []; this.mid = 0; this.queue = [];
      this.time = { brief: 25, tasks: 60, talk: 20, vote: 120, reveal: 14 }; this.old = {}; this.seats = 8; this.wantImps = 0; this.imps = []; this.laps = 1; this.place = 'random'; this.played = []; this.spent = []; this.pack = null; this.mode = 'place'; this.jokerOn = false; this.joker = null; this.lobby = null; this.theme = null; this.rev = 0; this.ends = 0; this.seq = 0;
    }
    pick(a) { return a[Math.floor(this.rnd() * a.length)]; }
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    P(id) { return this.players.find(p => p.id === id); }
    alive() { return this.players.filter(p => p.alive); }
    touch() { this.rev++; }
    say(from, text, x = {}) { this.chat.push({ id: ++this.mid, from, text, ...x }); if (this.chat.length > 250) this.chat.shift(); this.touch(); }

    add(name, bot = false, av = null) {
      if (this.phase !== 'lobby') return { error: 'That game has already started.' };
      if (this.players.length >= MAX) return { error: `That game is full (${MAX} players).` };
      name = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Player';
      let base = name, n = 2; while (this.players.some(p => p.name.toLowerCase() === name.toLowerCase())) name = base.slice(0, 11) + ' ' + n++;
      const used = this.players.map(p => p.look); let look = 0; while (used.includes(look)) look++;
      const p = { id: 'p' + (++this.seq) + Math.floor(this.rnd() * 1e6).toString(36), name, bot, look, av: this.dress(av, bot), alive: true, online: true, voice: false, sus: {}, vote: null, human: !bot, score: 0, gain: 0, bank: 0 }; const was = low(name); if (!bot && this.old[was]) { p.score = this.old[was].score; delete this.old[was]; }
      this.players.push(p); if (!bot && !this.P(this.host)) this.host = p.id;
      this.say(null, `${name} joined.`); return p;
    }
    /* Nobody in a lobby looks exactly like anybody else, and bots take an unused fur colour while there is one. */
    twin(av, me) { return this.players.some(p => p !== me && p.av === av); }
    dress(av, bot) {
      let a = Avatar.ok(av) ? av : Avatar.random(this.rnd); if (bot) { const used = this.players.map(p => p.av[1]); for (let i = 0; i < 40 && used.includes(a[1]); i++) a = Avatar.random(this.rnd); }
      for (let i = 0; i < 12 && this.twin(a); i++) { const v = Avatar.read(a), n = v.length - 1; v[n] = (v[n] + 1) % Avatar.PARTS[n][2]; a = Avatar.write(v); } return a;
    }
    keep(p) { if (p.human && p.score) this.old[low(p.name)] = { name: p.name, score: p.score, av: p.av }; }
    /* A lobby is one group of friends. Its scores, seen words and places can be carried over to another day. */
    dump() { const by = {}; for (const x of this.spent) { const i = x.indexOf(':'), id = x.slice(0, i), w = x.slice(i + 1); (by[id] = by[id] || []).push(id === 'pack' ? w : Object.keys(Themes.get(id).words).indexOf(w)); } return { scores: [...this.players.filter(p => p.human && p.score).map(p => [p.name, p.score, p.av]), ...Object.values(this.old).map(o => [o.name, o.score, o.av])], spent: by, played: this.played }; }
    open(name, id, d) {
      this.lobby = { id: /^[a-z0-9-]{6,40}$/.test(id) ? id : Array.from({ length: 12 }, () => Math.floor(this.rnd() * 36).toString(36)).join(''), name: line(name, 24) || 'Our lobby' }; if (!d || typeof d !== 'object') return;
      if (Array.isArray(d.scores)) for (const e of d.scores.slice(0, 40)) { if (!Array.isArray(e)) continue; const n = line(e[0], 14), v = e[1]; if (n && Number.isInteger(v) && v > 0 && v < 1e6) this.old[low(n)] = { name: n, score: v, av: Avatar.ok(e[2]) ? e[2] : Avatar.random(this.rnd) }; }
      if (d.spent && typeof d.spent === 'object') for (const t of Themes.LIST) { const k = Object.keys(t.words), a = Object.prototype.hasOwnProperty.call(d.spent, t.id) ? d.spent[t.id] : null; if (Array.isArray(a)) for (const i of new Set(a)) if (Number.isInteger(i) && k[i]) this.spent.push(t.id + ':' + k[i]); }
      if (d.spent && Array.isArray(d.spent.pack)) d.spent.pack.slice(0, PACK.max).forEach(w => { if (line(w, PACK.len)) this.spent.push('pack:' + line(w, PACK.len)); });
      if (Array.isArray(d.played)) this.played = d.played.filter(x => Themes.LIST.some(t => t.id === x)).slice(-Themes.LIST.length);
    }
    /* Everyone has gone: keep the scores and wait in the lobby in case they come back. */
    vacate() { this.players.forEach(p => this.keep(p)); this.players = []; this.host = null; this.phase = 'lobby'; this.round = 0; this.imps = []; this.joker = null; this.result = null; this.chat = []; this.ends = 0; this.queue = []; this.touch(); }
    remove(id) {
      const p = this.P(id); if (!p) return;
      if (this.phase === 'lobby') { this.keep(p); this.players = this.players.filter(q => q !== p); this.say(null, `${p.name} left.`); }
      else { p.bot = true; p.online = true; this.say(null, `${p.name} lost connection. A bot has taken their seat.`); if (this.speaker() === p) { const t = this.turn; this.later(2, () => { if (this.turn === t) this.botHint(p); }); } if (this.phase === 'vote') this.botVote(p); if (this.phase === 'tasks') this.botTask(p); }
      this.moveHost(); this.touch();
    }
    moveHost() { const h = this.P(this.host); if (h && !h.bot && h.online) return; const n = this.players.find(p => !p.bot && p.online); if (n) this.host = n.id; }

    expect() { return Math.min(MAX, Math.max(this.players.length, this.seats)); }
    isImp(id) { return this.imps.includes(id); }
    impsLeft() { return this.alive().filter(p => this.isImp(p.id)).length; }
    innocents() { return this.alive().filter(p => !this.isImp(p.id)); }
    start() {
      const n = this.expect(); if (n < MIN) return `You need at least ${MIN} players, or let bots fill the seats.`; const k = this.wantImps || autoImps(n); if (k > maxImps(n)) return `${k} imposters need at least ${k * 2 + 1} players.`;
      for (const b of this.shuffle(BOTS)) if (this.players.length < n && !this.players.some(p => p.name === b)) this.add(b, true);
      this.players.forEach((p, i) => { p.alive = true; p.fate = null; p.sus = {}; p.vote = null; p.belled = false; p.bank = 0; p.gain = 0; p.right = 0; }); this.began0 = Date.now();
      this.imps = this.shuffle(this.players).slice(0, k).map(p => p.id); const calm = this.shuffle(this.players.filter(p => !this.isImp(p.id))); this.joker = this.jokerOn && n >= JOKER ? calm[0].id : null; this.move(); this.round = 0; this.result = null; this.chat = [];
      this.go('brief');
    }
    /* Chooses where this game, or this round, happens. Recent places are skipped. */
    move() {
      const fixed = Themes.LIST.find(t => t.id === this.place); if (fixed) { this.theme = fixed; return; }
      const g = this.place.startsWith('g:') ? this.place.slice(2) : null, near = this.played.slice(-4).map(id => Themes.get(id).group), all = Themes.LIST.filter(t => !g || t.group === g);
      let L = all.filter(t => !this.played.includes(t.id)); if (!L.length) { const last = this.played.slice(-Math.min(6, all.length - 1)); this.played = this.played.filter(id => !all.some(t => t.id === id) || last.includes(id)); L = all.filter(t => !last.includes(t.id)); }
      const far = L.filter(t => !near.includes(t.group)); this.theme = this.pick(g || !far.length ? L : far); this.played.push(this.theme.id);
    }
    /* The words for this round: the place's own, or the pack the host wrote. */
    deck() { const own = this.pack && (this.mode === 'pack' || (this.mode === 'both' && this.rnd() < 0.5)); return own ? { id: 'pack', custom: true, any: VAGUE, words: Object.fromEntries(this.pack.words.map(w => [w, []])) } : this.theme; }
    /* No word comes back until this group has had them all. Words are stored from easy to hard, and later rounds reach further in. */
    draw(set) {
      const all = Object.keys(set.words), key = w => set.id + ':' + w; let L = all.filter(w => !this.spent.includes(key(w)));
      if (!L.length) { const last = this.spent.filter(x => x.startsWith(set.id + ':')).pop(); this.spent = this.spent.filter(x => !x.startsWith(set.id + ':')); L = all.filter(w => key(w) !== last); }
      const size = set.custom ? L.length : Math.max(1, Math.ceil(L.length * 0.45)), from = set.custom ? 0 : Math.round((L.length - size) * Math.min(1, (this.round - 1) / 3)); const w = this.pick(L.slice(from, from + size)); this.spent.push(key(w)); return w;
    }
    /* Only an innocent player who won both games this round learns the word. */
    knows(p) { return !!p && !this.isImp(p.id) && (p.rooms || []).length >= PICKS; }
    room(r) { return this.theme.rooms[CARS.indexOf(r)]; }
    leaks(t) { const l = plain(t); return Object.keys(this.set.words).some(k => { const w = plain(k).trim(); return !!w && (l.includes(' ' + w + ' ') || l.includes(' ' + w + 's ')); }); }
    go(ph) {
      this.phase = ph; this.queue = []; this.ends = this.time[ph] ? this.now() + this.time[ph] * 1000 : 0; this.touch();
      if (ph === 'tasks') {
        this.round++; this.blocked = {}; if (this.place === 'rounds' && this.round > 1) this.move(); const set = this.set = this.deck(); this.word = this.draw(set); const file = this.shuffle([this.word, ...this.shuffle(Object.keys(set.words).filter(w => w !== this.word)).slice(0, 4)]);
        this.players.forEach(p => { p.rooms = []; p.file = this.isImp(p.id) ? file.map(w => ({ w, out: false })) : null; p.hints = []; p.reply = 0; p.played = p.alive; for (const k in p.sus) p.sus[k] *= 0.85; p.mission = null; p.vote = null; });
        this.dark = 0; this.bodies = []; const gs = this.shuffle(Object.keys(GAMES).filter(k => !(this.lastGames || []).includes(k))); this.games = Object.fromEntries(RID.map((r, i) => [r, gs[i]])); this.lastGames = Object.values(this.games); this.event = null; this.rushTill = 0; this.eventAt = this.now() + (12 + this.rnd() * 14) * 1000; this.alarm = null; /* One framing a round, shared by all imposters. It starts a round or two later in small games and with several imposters. */ this.frames = this.round <= (this.players.length <= 5 ? 2 : this.players.length === 6 || this.imps.length > 1 ? 1 : 0) ? 0 : 1; this.began = this.stepped = this.now(); this.shuffle(this.alive()).forEach((p, i) => { const many = this.alive().length > 9; p.x = many ? 150 + (i >> 1) * 83 % 1160 : 420 + i * 86; p.y = many ? (i % 2) * FL + 380 + i % 3 * 28 : i % 2 ? 390 : 432; p.double = false; p.em = null; p.vented = 0; p.movedAt = this.now(); p.plan = []; p.path = []; p.saw = null; p.wait = 0; if (p.bot) this.botTask(p); });
      }
      if (ph === 'talk') {
        const al = this.alarm;
        for (const b of this.bodies) this.say(null, al && al.id === b.id ? `${this.P(al.by).name} found ${this.P(b.id).name} framed and locked up ${b.where}, and raised the alarm. ${this.P(b.id).name} is out.` : `${this.P(b.id).name} was framed and locked up ${b.where}, and is out.`, { clue: true });
        
        this.say(null, `Round ${this.round}. Everyone gives a one-word hint about the secret word, one at a time. Don’t make it too easy for the imposter.`);
        this.alive().filter(p => p.double).forEach(p => this.say(null, `${p.name} grabbed the golden prize and has two votes this round.`, { clue: true }));
        const o = this.shuffle(this.alive().map(p => p.id)); this.order = []; for (let i = 0; i < this.laps; i++) this.order.push(...o); this.turn = -1; this.nextTurn();
      }
      if (ph === 'over') this.players.forEach(p => { p.gain = p.bank; p.score += p.bank; p.bank = 0; });
      if (ph === 'vote') { this.players.forEach(p => p.vote = null); this.say(null, 'All hints are in. Every microphone is open, and so is the vote. Whose hint did not fit? Tap a player to vote whenever you like. You can change your vote until time runs out.'); this.alive().filter(p => p.bot).forEach(p => { this.botTalk(p); this.botVote(p); }); }
    }
    next() {
      if (this.phase === 'talk') return this.nextTurn(true);
      const n = { brief: 'tasks', tasks: 'talk' }[this.phase]; if (n) return this.go(n);
      if (this.phase === 'vote') { this.alive().filter(p => p.bot && !p.vote).forEach(p => this.castBot(p)); return this.count(); }
      if (this.phase === 'reveal') return this.result ? this.go('over') : this.go('tasks');
    }
    count() {
      const t = {}; this.alive().forEach(p => { const v = p.vote || 'skip'; (t[v] = t[v] || []).push(p.name); if (p.double) t[v].push(`${p.name} again`); });
      const s = Object.entries(t).sort((a, b) => b[1].length - a[1].length);
      s.forEach(([v, w]) => this.say(null, `${v === 'skip' ? 'No one' : this.P(v).name}: ${w.length} (${w.join(', ')})`));
      const tie = s[1] && s[1][1].length === s[0][1].length, out = !tie && s[0][0] !== 'skip' ? this.P(s[0][0]) : null;
      if (out) { out.alive = false; out.fate = 'outlawed'; const g = this.isImp(out.id), left = this.impsLeft(), many = this.imps.length > 1; this.last = { id: out.id, text: `${out.name} has been outlawed. They were ${g ? '' : 'not '}${many ? 'an' : 'the'} imposter.${many && left ? ` ${left} ${left > 1 ? 'imposters remain' : 'imposter remains'}.` : ''}` }; if (!left) this.result = 'crew'; if (out.id === this.joker) { this.result = 'joker'; this.last.text = `${out.name} has been outlawed. They were the Joker, and that is just what they wanted.`; } }
      else this.last = { id: null, text: tie ? 'The vote was tied. Everyone stays in.' : 'Most of you voted for no one. Everyone stays in.' };
      if (!this.result && this.innocents().length <= this.impsLeft()) this.result = 'imposter';
      this.points(out); this.say(null, this.last.text); this.go('reveal');
    }
    /* Notes what the round earned. Nothing is shown or added to a score until the game is over. */
    points(out, voted = true) {
      for (const p of this.players) { const imp = this.isImp(p.id); p.gain = 0; if (imp && p.alive) p.bank += PTS.survive; if (voted && !imp && p.vote && this.isImp(p.vote)) { p.bank += PTS.vote; p.right++; } if (this.result === 'joker' && p.id === this.joker) p.bank += PTS.joker; }
    }
    tick() {
      const n = this.now(), due = this.queue.filter(q => q.at <= n); this.queue = this.queue.filter(q => q.at > n); const ph = this.phase;
      for (const q of due) { if (this.phase !== ph) return; q.fn(); }
      if (this.phase !== ph) return; if (!this.ends) { if (ph === 'vote' && this.settled()) { this.ends = n + 5000; this.touch(); } return; }
      if (ph === 'tasks') { const dt = Math.min(1, (n - this.stepped) / 1000); this.stepped = n; this.events(); for (const p of this.alive()) { if (this.phase !== ph) return; if (p.bot && p.alive) { this.botWalk(p, dt); if (this.phase === ph) this.botEyes(p, dt); } } if (this.phase !== ph) return; }
      if (n >= this.ends) return this.next();
      if (this.settled()) { if (!['tasks', 'vote'].includes(ph)) this.next(); else if (this.ends > n + 5000) { this.ends = n + 5000; this.touch(); } } // time to read the last clue, or to change a vote
    }
    settled() {
      const a = this.alive().filter(p => p.online || p.bot);
      if (this.phase === 'tasks') return a.every(p => this.isImp(p.id) ? p.mission : p.rooms.length >= PICKS);
      if (this.phase === 'vote') return a.every(p => p.vote);
    }

    act(id, m) {
      const p = this.P(id); if (!p || !m) return; const host = id === this.host, imp = this.isImp(id);
      switch (m.k) {
        case 'seats': if (host && this.phase === 'lobby' && Number.isInteger(m.n) && (m.n === 0 || (m.n >= MIN && m.n <= MAX))) { this.seats = m.n; this.touch(); } return;
        case 'imps': if (host && this.phase === 'lobby' && Number.isInteger(m.n) && m.n >= 0 && m.n <= maxImps(MAX)) { this.wantImps = m.n; this.touch(); } return;
        case 'time': if (host && this.phase === 'lobby' && TIMES[m.what] && TIMES[m.what].includes(m.s)) { this.time[m.what] = m.s; this.touch(); } return;
        case 'more': if (host && ['talk', 'vote'].includes(this.phase) && this.ends && this.ends - this.now() < 570000) { this.ends += 30000; this.touch(); } return;
        case 'place': if (host && this.phase === 'lobby' && (['random', 'rounds'].includes(m.id) || (typeof m.id === 'string' && m.id.startsWith('g:') && Object.keys(Themes.GROUPS).includes(m.id.slice(2))) || Themes.LIST.some(t => t.id === m.id))) { this.place = m.id; this.touch(); } return;
        case 'laps': if (host && this.phase === 'lobby' && [1, 2].includes(m.n)) { this.laps = m.n; this.touch(); } return;
        case 'av': if (this.phase !== 'lobby' || !Avatar.ok(m.av) || m.av === p.av) return; if (this.twin(m.av, p)) return 'Someone here already looks exactly like that. Change one thing.'; p.av = m.av; this.touch(); return;
        case 'joker': if (host && this.phase === 'lobby') { this.jokerOn = !!m.on; this.touch(); } return;
        case 'mode': if (host && this.phase === 'lobby' && ['place', 'pack', 'both'].includes(m.m) && (this.pack || m.m === 'place')) { this.mode = m.m; this.touch(); } return;
        case 'pack': {
          if (!host || this.phase !== 'lobby') return; if (!m.words) { this.pack = null; this.mode = 'place'; this.touch(); return; } if (!Array.isArray(m.words)) return; const w = new Map(); for (const x of m.words.slice(0, 200)) { const t = line(x, PACK.len); if (/[\p{L}\p{N}]/u.test(t) && t !== '__proto__' && !w.has(plain(t))) w.set(plain(t), t); }
          const L = [...w.values()].slice(0, PACK.max); if (L.length < PACK.min) return `A pack needs at least ${PACK.min} different words.`; this.pack = { name: line(m.name, 24) || 'Our words', words: L }; if (this.mode === 'place') this.mode = 'pack'; this.say(null, `The host added the word pack “${this.pack.name}” with ${L.length} words.`); return;
        }
        case 'start': if (host && this.phase === 'lobby') return this.start(); return;
        case 'next': if (host && !['lobby', 'over'].includes(this.phase)) this.next(); return;
        case 'again': if (host && this.phase === 'over') { this.players.forEach(q => { if (q.bot) this.keep(q); q.gain = 0; }); this.players = this.players.filter(q => !q.bot); this.players.forEach(q => { q.alive = true; }); this.phase = 'lobby'; this.round = 0; this.imps = []; this.joker = null; this.result = null; this.chat = []; this.ends = 0; this.queue = []; this.say(null, 'Back in the lobby. The host can start a new game.'); } return;
        case 'clear': if (host && this.phase === 'lobby') { this.old = {}; this.players.forEach(q => { q.score = q.gain = 0; }); this.say(null, 'The host set all scores back to zero.'); } return;
        case 'voice': p.voice = !!m.on; this.touch(); return;
        case 'done': if (this.phase !== 'tasks' || !p.alive || imp || !ROOMS[m.room]) return; if (Math.hypot(p.x - carX(m.room), p.y - carY(m.room) - 205) > 130 || zoneAt(p.x, p.y) !== m.room) return 'You walked away from the task.'; if (p.rooms.length >= PICKS || p.rooms.includes(m.room)) return; p.rooms.push(m.room); this.touch(); return;
        case 'pos': {
          if (this.phase !== 'tasks' || !p.alive || p.bot || !Number.isFinite(m.x) || !Number.isFinite(m.y)) return; const n = this.now(), dt = Math.min(2, (n - p.movedAt) / 1000);
          if (Math.hypot(m.x - p.x, m.y - p.y) > SPEED * (n < this.rushTill ? 1.5 : 1) * dt * 1.25 + 45 || !canStep(p.x, p.y, m.x, m.y, r => this.shut(p, r))) { p.back = (p.back || 0) + 1; return; } p.x = m.x; p.y = m.y; p.movedAt = n; return;
        }
        case 'emote': if (this.phase === 'tasks' && p.alive && EMOTES[m.i]) p.em = { i: m.i, t: this.now() + 2600 }; return;
        case 'vent': { const z = zoneAt(p.x, p.y); if (this.phase !== 'tasks' || !imp || !p.alive || (z !== 'lounge' && z !== 'cabins')) return; if (this.now() < p.vented) return 'The passage is still closing. Wait a few seconds.'; const to = z === 'lounge' ? 'cabins' : 'lounge'; p.x = carX(to); p.y = carY(to) + 260; p.vented = this.now() + 8000; p.movedAt = this.now(); p.back = (p.back || 0) + 1; return; }
        case 'bell': if (this.phase !== 'tasks' || !p.alive || p.belled || zoneAt(p.x, p.y) !== 'lounge') return; if (this.now() - this.began < BELL) return `The bell works after the first ${BELL / 1000} seconds.`; p.belled = true; this.go('talk'); this.say(null, `${p.name} rang the bell and called this meeting early.`); return;
        case 'knock': return this.knock(p, this.P(m.id));
        case 'alarm': { const b = this.phase === 'tasks' && p.alive && this.bodies.find(b => b.id === m.id); if (!b || zoneAt(p.x, p.y) !== zoneAt(b.x, b.y) || Math.hypot(p.x - b.x, p.y - b.y) > 130) return; this.alarm = { by: id, id: b.id }; this.go('talk'); return; }
        case 'mission': {
          if (this.phase !== 'tasks' || !imp || p.mission) return;
          if (m.kind === 'lights') this.dark = this.now() + 12000;
          else if (!RID.some(r => Math.hypot(p.x - carX(r), p.y - carY(r) - 380) < 110 && (m.kind === 'listen' || r === m.room))) return 'Stand by the door first.';
          else if (m.kind === 'listen') this.shuffle(p.file.filter(f => f.w !== this.word)).slice(0, 2).forEach(f => f.out = true);
          else if (!ROOMS[m.room]) return; else if (m.kind === 'jam') this.blocked[m.room] = this.now() + 15000; else return;
          p.mission = { kind: m.kind, room: m.room || null }; this.touch(); return;
        }
        case 'hint': return this.hint(p, m.w, m.aloud);
        case 'vote': if (this.phase !== 'vote' || !p.alive) return; if (m.id !== 'skip' && !(this.P(m.id) && this.P(m.id).alive && m.id !== id)) return; p.vote = m.id; this.touch(); return;
        case 'chat': {
          const t = String(m.text || '').trim().slice(0, 300); if (!t || !this.canChat(p)) return;
          const v = /^\/?vote\s+(.+)$/i.exec(t);
          if (v && this.phase === 'vote' && p.alive) { const w = v[1].trim().toLowerCase(); if (/^(skip|no ?one|nobody)$/.test(w)) return this.act(id, { k: 'vote', id: 'skip' }); const c = this.alive().filter(q => q.id !== id), q = c.find(q => q.name.toLowerCase() === w) || c.find(q => q.name.toLowerCase().startsWith(w)); if (!q) return 'Nobody by that name to vote for.'; return this.act(id, { k: 'vote', id: q.id }); }
          if (p.alive && this.phase === 'talk') return 'One-word hints only. Wait for your turn.';
          if (p.alive && ['vote'].includes(this.phase)) {
            if (this.leaks(t)) return 'That could give the secret word away. Say it without naming a word.';
            if (!/\?\s*$/.test(t)) { if (!p.reply) return 'Type questions only. You can type an answer once someone asks you by name.'; p.reply--; } else this.hear(p, t);
          }
          this.say(id, t, !p.alive && this.phase !== 'over' ? { ghost: true } : {}); return;
        }
      }
    }
    canChat(p) { return ['lobby', 'talk', 'vote', 'over'].includes(this.phase); }

    /* ---- the investigation room: one-word hints, one speaker at a time ---- */
    speaker() { return this.phase === 'talk' ? this.P(this.order[this.turn]) : null; }
    nextTurn(skip) {
      const p = this.speaker(); if (skip && p && p.hints.length <= this.lap()) { p.hints.push('…'); this.say(null, `${p.name} gave no hint.`); this.players.forEach(b => { if (b.bot) b.sus[p.id] = (b.sus[p.id] || 0) + 1.5; }); }
      do this.turn++; while (this.turn < this.order.length && !(this.speaker() && this.speaker().alive)); if (this.turn >= this.order.length) return this.go('vote');
      this.ends = this.now() + this.time.talk * 1000; this.touch(); const q = this.speaker(), t = this.turn; if (q.bot) this.later(2.5 + this.rnd() * 2.5, () => { if (this.turn === t) this.botHint(q); });
    }
    lap() { return Math.floor(this.turn / (this.order.length / this.laps)); }
    hint(p, w, aloud) {
      if (this.speaker() !== p) return; w = String(w || '').trim().replace(/[.!?,]+$/, '');
      if (!w && !aloud) return 'Type your one-word hint.';
      if (w) { if (/\s/.test(w) || w.length > 20 || !/\p{L}/u.test(w)) return 'One word only.'; if (this.leaks(w) || (this.set.custom && Object.keys(this.set.words).some(k => low(w).length > 2 && plain(k).includes(plain(w))))) return 'You can’t use one of the secret words as a hint.'; if (this.alive().some(q => q.hints.some(h => low(h) === low(w)))) return 'Someone already used that hint. Pick another word.'; }
      p.hints.push(w || 'aloud'); this.say(p.id, w || 'Said their hint aloud', w ? { hint: true } : {});
      if (w && !this.set.custom) for (const b of this.players) if (b.bot && b !== p && this.knows(b)) { const many = this.imps.length > 1, l = low(w), fits = this.set.words[this.word].some(h => low(h) === l), vague = this.set.any.some(h => low(h) === l), other = Object.values(this.set.words).some(h => h.some(x => low(x) === l)); b.sus[p.id] = (b.sus[p.id] || 0) + (fits ? -0.4 : vague ? (many ? 0.1 : -0.15) : other ? (many ? 3 : 1.5) : 0.6) * this.rnd() * 2 * (this.joker ? 0.6 : 1); }
      this.nextTurn();
    }
    hear(p, t) {
      const l = plain(t), named = this.alive().filter(q => q !== p && l.includes(' ' + low(q.name) + ' ')); named.forEach(q => { q.reply = Math.min(2, q.reply + 1); });
      if (/ (sus|suspicious|suspect|lying|liar|lied|impost[eo]r|culprit|vote|fake|guilty|fit|weird|odd|wrong) /.test(l)) named.forEach(q => this.alive().forEach(b => { if (b.bot && b !== q) b.sus[q.id] = (b.sus[q.id] || 0) + 0.8; }));
      if (this.phase === 'vote') named.filter(q => q.bot).slice(0, 2).forEach(q => this.later(2 + this.rnd() * 2, () => { const h = q.hints[0]; if (q.alive) this.say(q.id, h && h !== '…' ? this.pick([`“${h}” fits. Think about it again.`, `I kept “${h}” vague on purpose. The imposter is listening.`, `If you know the word, “${h}” makes sense.`]) : 'I froze. That’s all.'); }));
    }

    /* ---- bots ---- */
    later(s, fn) { this.queue.push({ at: this.now() + s * 1000, fn }); }
    botHint(p) {
      const used = this.alive().flatMap(q => q.hints.map(low)), free = a => a.filter(h => !used.includes(low(h))); let w = this.word;
      if (this.isImp(p.id)) { const c = p.file.filter(f => !f.out).map(f => ({ w: f.w, s: used.filter(h => this.set.words[f.w].some(x => low(x) === h)).length + this.rnd() * 0.9 })).sort((a, b) => b.s - a.s); w = c[0].w; if ((used.length < 3 || c[0].s - c[1].s < 0.8 || this.rnd() < 0.2) && free(this.set.any).length) return this.hint(p, this.pick(free(this.set.any))); }
      else if (p.id === this.joker && !this.set.custom && this.imps.length < 2 && this.rnd() < 0.08) w = this.pick(Object.keys(this.set.words).filter(x => x !== this.word)); /* a joker wants to look wrong */
      else if (!this.knows(p)) { /* never read the word: guess from the first letter, or stay vague */
        const c = Object.keys(this.set.words).filter(x => p.rooms.length && x[0] === this.word[0]), v = free(this.set.any); if (!c.length || this.rnd() < 0.4) { if (v.length) return this.hint(p, this.pick(v)); } w = this.pick(c.length ? c : Object.keys(this.set.words)); }
      const o = free(this.set.words[w]), any = free(this.set.any), more = free(VAGUE), h = o.length ? this.pick(o) : any.length ? this.pick(any) : more.length ? this.pick(more) : null; if (h) this.hint(p, h); else this.hint(p, '', true);
    }
    /* Once a round, after KNOCK milliseconds, the imposter can frame someone beside them: a wanted poster goes up and a cell drops over them. Task rooms are safe because they cannot get in. */
    knock(p, v) {
      if (this.phase !== 'tasks' || !this.isImp(p.id) || !p.alive || this.frames < 1 || !v || !v.alive || v === p || this.isImp(v.id)) return; if (this.now() - this.began < KNOCK) return 'Too soon. Wait a little.';
      const z = zoneAt(p.x, p.y); if (zoneAt(v.x, v.y) !== z || Math.hypot(p.x - v.x, p.y - v.y) > 95) return 'Get closer first.';
      this.frames--; v.alive = false; v.fate = 'framed'; this.bodies.push({ id: v.id, x: v.x, y: v.y, where: isHall(z) ? `in the ${z === 'hall0' ? 'upstairs' : 'downstairs'} corridor` : STAIRS[z] ? 'on the stairs' : `(${this.room(z)})` });
      for (const b of this.alive()) if (b.bot && !this.isImp(b.id) && this.positions(b.id).some(q => q[0] === p.id)) { b.sus[p.id] = (b.sus[p.id] || 0) + 8; b.saw = p.id; }
      if (this.innocents().length <= this.impsLeft()) { this.result = 'imposter'; this.last = { id: v.id, text: `${v.name} was framed and locked up. ${this.impsLeft() > 1 ? 'There are now as many imposters as innocent players' : 'Only one innocent player is left'}.`, framed: true }; this.points(null, false); this.go('reveal'); } else this.touch();
    }
    botEyes(p, dt) {
      if (this.rnd() < dt * 0.03) this.act(p.id, { k: 'emote', i: Math.floor(this.rnd() * EMOTES.length) });
      if (!this.isImp(p.id)) { const b = this.bodies.find(b => zoneAt(p.x, p.y) === zoneAt(b.x, b.y) && Math.hypot(p.x - b.x, p.y - b.y) < 120); if (b && this.rnd() < dt * 1.5) { this.positions(p.id).forEach(q => { if (q[0] !== p.id) p.sus[q[0]] = (p.sus[q[0]] || 0) + 0.4; }); this.act(p.id, { k: 'alarm', id: b.id }); } return; }
      if (this.frames < 1 || this.now() - this.began < KNOCK) return; const near = this.positions(p.id).filter(q => !this.isImp(q[0]) && !q[3]), v = near.map(q => this.P(q[0])).find(v => Math.hypot(v.x - p.x, v.y - p.y) < 90);
      if (v && this.rnd() < dt * (near.length === 1 ? 2.5 : near.length === 2 ? 0.02 : 0)) this.knock(p, v);
    }
    shut(p, r) { return !!ROOMS[r] && (this.isImp(p.id) || this.blocked[r] > this.now()); }
    /* Who this player can see right now: same room, or nearby in the corridor. */
    positions(id) {
      const me = this.P(id); if (this.phase !== 'tasks' || !me) return []; const z = me.alive ? zoneAt(me.x, me.y) : null, far = Math.min(this.event && this.event.k === 'fog' ? FOG : SIGHT, this.dark > this.now() && !this.isImp(id) ? DARK : SIGHT), em = p => p.em && p.em.t > this.now() ? p.em.i : -1;
      const sees = o => o === me || !me.alive || (zoneAt(o.x, o.y) === z && Math.hypot(o.x - me.x, o.y - me.y) < far);
      return [...this.alive().filter(sees).map(p => [p.id, Math.round(p.x), Math.round(p.y), 0, em(p), p.back || 0]), ...this.bodies.filter(sees).map(b => [b.id, Math.round(b.x), Math.round(b.y), 1])];
    }
    spot() { const k = this.rnd(), open = k < 0.3 ? 'lounge' : k < 0.6 ? 'cabins' : null; return open ? { x: carX(open) - 130 + this.rnd() * 260, y: carY(open) + 215 + this.rnd() * 80 } : { x: 60 + this.rnd() * (MW - 120), y: (this.rnd() < 0.5 ? FL : 0) + 372 + this.rnd() * 76 }; }
    /* Once a round something happens to everybody. */
    happen() {
      const k = this.pick(EVENTS), n = this.now(), e = this.event = { k, until: n + (k === 'prize' ? 25000 : 15000) }; if (k === 'rush') this.rushTill = e.until + 1500;
      if (k === 'prize') { Object.assign(e, this.spot()); for (const b of this.alive()) if (b.bot && this.rnd() < 0.6 && !b.then) { b.plan.unshift({ x: e.x, y: e.y, stay: 0.5 }); if (b.goal && b.goal.fn) { if (b.path.length) b.plan.splice(1, 0, b.goal); } b.path = []; } } this.touch();
    }
    events() {
      const n = this.now(), e = this.event; if (!e) { if (n > this.eventAt) { this.eventAt = Infinity; this.happen(); } return; } if (n > e.until) { this.event = null; this.touch(); return; }
      if (e.k === 'prize') { const w = this.shuffle(this.alive()).find(p => zoneAt(p.x, p.y) === zoneAt(e.x, e.y) && Math.hypot(p.x - e.x, p.y - e.y) < 46); if (w) { w.double = true; this.event = { k: 'won', by: w.id, until: n + 4000 }; this.touch(); } }
    }
    botTask(p) {
      p.path = []; p.wait = this.rnd() * 2.5; p.then = null; const roam = () => ({ ...this.spot(), stay: 1 + this.rnd() * 5 });
      if (!this.isImp(p.id)) { p.plan = this.shuffle(RID).filter(r => !p.rooms.includes(r)).slice(0, PICKS - p.rooms.length).map(r => ({ x: carX(r) - 50 + this.rnd() * 100, y: carY(r) + 208 + this.rnd() * 16, stay: 7 + this.rnd() * 8, fn: () => this.act(p.id, { k: 'done', room: r }) })); if (this.rnd() < 0.25) p.plan.unshift(roam()); return; }
      const k = this.pick(['listen', 'listen', 'jam', 'lights']), r = this.pick(RID), at = { x: carX(r) + 20, y: carY(r) + 376 };
      p.plan = [roam(), { ...at, stay: 1.5, fn: () => this.act(p.id, { k: 'mission', kind: k, room: r }) }, roam()]; if (p.mission) p.plan = [roam()];
    }
    botWalk(p, dt) {
      if (p.wait > 0) { p.wait -= dt; if (p.wait > 0) return; const f = p.then; p.then = null; if (f) f(); if (this.phase !== 'tasks') return; }
      if (!p.path.length) { p.goal = p.plan.shift() || { ...this.spot(), stay: 2 + this.rnd() * 6 }; p.path = route(p.x, p.y, p.goal.x, p.goal.y); }
      let go = SPEED * 0.85 * (this.event && this.event.k === 'rush' ? 1.5 : 1) * dt; while (go > 0 && p.path.length) { const t = p.path[0], d = Math.hypot(t.x - p.x, t.y - p.y), k = d <= go ? 1 : go / d, nx = p.x + (t.x - p.x) * k, ny = p.y + (t.y - p.y) * k; if (!canStep(p.x, p.y, nx, ny, r => this.shut(p, r))) { if (zoneAt(nx, ny) && !this.shut(p, roomOver(nx, ny))) p.path = []; return; } p.x = nx; p.y = ny; go -= d; if (k === 1) p.path.shift(); }
      if (!p.path.length) { p.wait = p.goal.stay; p.then = p.goal.fn || null; }
    }
    botTalk(p) {
      if (p.saw && !this.isImp(p.id)) { const q = this.P(p.saw); this.later(2 + this.rnd() * 4, () => { if (!p.alive) return; this.say(p.id, `I saw ${q.name} do it! ${q.name} framed them.`); q.reply = Math.min(2, q.reply + 1); this.alive().forEach(b => { if (b.bot && b !== p && b !== q) b.sus[q.id] = (b.sus[q.id] || 0) + 3; }); }); return; }
      if (this.rnd() < 0.6) this.later(4 + this.rnd() * (Math.min(this.time.vote || 90, 90) * 0.5), () => { if (!p.alive) return; const t = this.top(p), h = t && t.q.hints.find(h => h !== '…' && h !== 'aloud');
        this.say(p.id, t && t.s > 1.8 ? (h ? this.pick([`${t.q.name}, how does “${h}” fit?`, `Did anyone else find “${h}” odd?`, `${t.q.name}, do you even know the word?`]) : `${t.q.name}, why was your hint so quiet?`) : this.pick(['Who sounded unsure to you?', 'Whose hint could fit anything?', 'Did someone copy the hint before theirs?', 'Who took too long to answer?', 'Was anyone’s hint too safe?', 'Does everyone’s hint point the same way?'].filter(x => !this.chat.slice(-12).some(c => c.text === x)))); if (t && t.s > 1.8) t.q.reply = Math.min(2, t.q.reply + 1); });
    }
    top(p) { return this.alive().filter(q => q !== p).map(q => ({ q, s: (p.sus[q.id] || 0) + this.rnd() * (this.round > 1 && this.imps.length < 2 ? 2.5 : 1.2) })).sort((a, b) => b.s - a.s)[0]; }
    /* Bots talk first and vote in the second half of the time, so they hear people out. */
    botVote(p) { const T = Math.min(this.time.vote || 60, 90); this.later(T * (0.4 + this.rnd() * 0.4), () => { if (p.alive && !p.vote) this.castBot(p); }); }
    castBot(p) {
      if (this.isImp(p.id)) { const sum = this.innocents().map(q => ({ q, s: this.alive().reduce((n, b) => n + (b.bot && b !== p ? b.sus[q.id] || 0 : 0), 0) + this.rnd() * 2 })).sort((a, b) => b.s - a.s)[0]; return void this.act(p.id, { k: 'vote', id: sum.q.id }); }
      const t = this.top(p); this.act(p.id, { k: 'vote', id: t && (this.round > (this.imps.length > 1 ? 1 : 3) + (this.joker ? 1 : 0) || t.s > (this.joker ? 0.5 : 0) + (this.imps.length > 1 ? 1.1 : 1.7)) ? t.q.id : 'skip' });
    }

    /* Only what this player is allowed to know. */
    view(id) {
      const me = this.P(id), n = this.now(), over = this.phase === 'over', imp = this.isImp(id), inGame = this.phase !== 'lobby';
      return {
        code: this.code, you: id, host: this.host, phase: this.phase, round: this.round, picks: PICKS, left: this.ends ? Math.max(0, this.ends - n) : null, seats: this.seats, expect: this.expect(), wantImps: this.wantImps, autoImps: autoImps(this.expect()), maxImps: maxImps(this.expect()), imps: { total: this.imps.length, left: this.impsLeft() }, mates: imp ? this.imps.filter(x => x !== id) : [], times: { talk: this.time.talk, vote: this.time.vote }, laps: this.laps, turn: (this.speaker() || {}).id || null, upNext: this.phase === 'talk' ? this.order[this.turn + 1] || null : null,
        players: this.players.map(p => ({ id: p.id, name: p.name, look: p.look, av: p.av, bot: p.bot, human: p.human, score: p.score, gain: p.gain, alive: p.alive || (this.phase === 'tasks' && !!me && me.alive && !imp && this.bodies.some(b => b.id === p.id)), online: p.online, voice: p.voice, fate: this.phase === 'tasks' && this.bodies.some(b => b.id === p.id) && !(me && !me.alive) && !imp ? null : p.fate || null, hints: ['talk', 'vote'].includes(this.phase) ? p.hints || [] : [], voted: this.phase === 'vote' && !!p.vote })),
        lobby: this.lobby, away: Object.values(this.old), save: ['lobby', 'over'].includes(this.phase) ? this.dump() : null, pack: this.pack ? { name: this.pack.name, n: this.pack.words.length } : null, mode: this.mode, own: inGame && !!(this.set && this.set.custom && this.round), jokerOn: this.jokerOn, jokerIn: inGame && !!this.joker, joker: !!this.joker && (id === this.joker), jokerWas: over ? this.joker : null, place: this.place, theme: inGame ? this.theme.id : null, scen: inGame ? { title: this.theme.name, text: `${this.theme.crime} Nobody has left ${this.theme.place}, and ${this.imps.length > 1 ? `${this.imps.length} of you are not who you claim` : 'one of you is not who they claim'} to be.` } : null, role: inGame && me ? (imp ? 'imposter' : 'crew') : null,
        rooms: RID.map(r => ({ id: r, name: this.theme ? this.room(r) : '', task: this.games ? GAMES[this.games[r]] : '', game: this.games ? this.games[r] : null, jam: this.blocked && this.blocked[r] > n ? this.blocked[r] - n : 0 })),
        done: this.round && me ? me.rooms || [] : [], knows: this.knows(me), cat: this.round && me && !imp && me.rooms && me.rooms.length ? this.word[0].toUpperCase() : null, word: this.round && this.knows(me) ? this.word : null,
        file: imp && this.round ? me.file.map(f => ({ ...f })) : null, mission: imp && me ? me.mission : null, knock: imp && this.phase === 'tasks' && me && this.frames > 0 ? Math.max(0, this.began + KNOCK - n) : null, event: this.phase === 'tasks' && this.event ? { ...this.event, left: this.event.until - n } : null, double: !!me && !!me.double, bell: !!me && !me.belled, dark: this.phase === 'tasks' && this.dark > n ? this.dark - n : 0, reply: me ? me.reply || 0 : 0,
        myVote: me ? me.vote : null, last: (this.phase === 'reveal' || over) && this.last ? { ...this.last, word: this.knows(me) ? this.word : null } : null, result: over ? this.result : null, imposters: over ? this.imps : [],
        chat: this.chat.slice(-80).filter(c => !c.ghost || over || (me && !me.alive))
      };
    }
  }
  return { Game, zoneAt, canStep, route, carX, carY, isHall, STAIRS, BAY, FL, MW, MH, EMOTES, TIMES, FOG, CARS, CW, SPEED, SIGHT, DARK, PTS, PACK, JOKER, Themes, ROOMS, RID, MAX, MIN };
});
