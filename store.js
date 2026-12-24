/* Everything that is remembered. With DATABASE_URL (any Postgres) it is kept for good. Without it the game still runs, and scores stay in the players' browsers.
   A game never waits for the database: finished games are queued, and retried until they are saved. */
const crypto = require('crypto');
const URL_ = process.env.DATABASE_URL || '', ZONE = process.env.TIME_ZONE || 'Africa/Lagos';
const hash = s => crypto.createHash('sha256').update('outlawed:' + s).digest('hex').slice(0, 32), low = s => String(s).toLowerCase();
let pool = null, ready = null, lastError = '', okAt = 0; const queue = []; let busy = false, wait = 1000, timer = 0;

const STEPS = [`
  create table lobbies(id text primary key, name text not null, created timestamptz not null default now(), last_played timestamptz not null default now(), spent jsonb not null default '{}', played jsonb not null default '[]');
  create table members(lobby text not null references lobbies(id) on delete cascade, key text not null, name text not null, av text, score int not null default 0, games int not null default 0, wins int not null default 0, right_votes int not null default 0, device text, last_seen timestamptz not null default now(), primary key(lobby, key));
  create index members_device on members(device);
  create table games(id uuid primary key, lobby text references lobbies(id) on delete set null, place text not null, players int not null, humans int not null, imps int not null, joker boolean not null, pack boolean not null, result text not null, rounds int not null, started timestamptz not null, ended timestamptz not null);
  create index games_ended on games(ended); create index games_lobby on games(lobby, ended);
  create table seats(game uuid not null references games(id) on delete cascade, name text not null, device text, role text not null, points int not null, right_votes int not null, fate text);
  create index seats_game on seats(game); create index seats_device on seats(device);
  create table devices(id text primary key, name text, first_seen timestamptz not null default now(), last_seen timestamptz not null default now(), games int not null default 0, banned boolean not null default false);
  create table days(day date not null, device text not null, primary key(day, device)); create index days_device on days(device);
  create table feedback(id bigserial primary key, kind text not null, body text not null, name text, device text, created timestamptz not null default now(), done boolean not null default false);
  create table errors(id text primary key, source text not null, message text not null, detail text, times int not null default 1, first_seen timestamptz not null default now(), last_seen timestamptz not null default now());
  create table settings(k text primary key, v jsonb not null);
  create table log(id bigserial primary key, what text not null, created timestamptz not null default now());`];
const TABLES = ['lobbies', 'members', 'games', 'seats', 'devices', 'days', 'feedback', 'errors', 'settings', 'log'];

function open() {
  if (!URL_) return Promise.resolve(false); if (ready) return ready;
  if (!pool) { const { Pool } = require('pg'); pool = new Pool({ connectionString: URL_, max: 5, idleTimeoutMillis: 20000, connectionTimeoutMillis: 10000, statement_timeout: 15000 }); pool.on('error', e => { lastError = e.message; }); }
  ready = (async () => { const c = await pool.connect(); try {
    await c.query('select pg_advisory_lock(7710)'); await c.query('create table if not exists version(n int not null)'); const v = (await c.query('select n from version')).rows[0], from = v ? v.n : 0;
    for (let i = from; i < STEPS.length; i++) { await c.query('begin'); try { await c.query(STEPS[i]); await c.query('delete from version'); await c.query('insert into version values($1)', [i + 1]); await c.query('commit'); } catch (e) { await c.query('rollback'); throw e; } }
    okAt = Date.now(); lastError = ''; return true;
  } finally { await c.query('select pg_advisory_unlock(7710)').catch(() => {}); c.release(); } })();
  ready.catch(e => { lastError = e.message; ready = null; }); return ready;
}
async function q(sql, a) { if (!await open()) throw new Error('No database is connected.'); try { const r = await pool.query(sql, a); okAt = Date.now(); lastError = ''; return r.rows; } catch (e) { lastError = e.message; throw e; } }
async function tx(f) { if (!await open()) throw new Error('No database is connected.'); const c = await pool.connect(); try { await c.query('begin'); const r = await f((s, a) => c.query(s, a).then(x => x.rows)); await c.query('commit'); okAt = Date.now(); lastError = ''; return r; } catch (e) { lastError = e.message; await c.query('rollback').catch(() => {}); throw e; } finally { c.release(); } }

/* One job at a time, in order. A job that can never work is dropped after a few tries so it cannot block the rest. */
function later(name, f) { if (!URL_) return; if (queue.length >= 2000) queue.shift(); queue.push({ name, f, tries: 0 }); run(); }
async function run() {
  if (busy) return; busy = true; clearTimeout(timer);
  while (queue.length) { const j = queue[0]; try { await j.f(); queue.shift(); wait = 1000; } catch (e) {
    lastError = e.message; j.tries++; const data = /^(22|23|42)/.test(e.code || ''); if (data && j.tries >= 3) { console.error(`Dropped "${j.name}": ${e.message}`); queue.shift(); continue; }
    timer = setTimeout(run, wait); wait = Math.min(60000, wait * 2); break; } }
  busy = false;
}
const idle = async ms => { const end = Date.now() + ms; if (queue.length) { wait = 1000; run(); } while (queue.length && Date.now() < end) await new Promise(r => setTimeout(r, 50)); return !queue.length; };

/* ---- lobbies ---- */
async function lobby(id) {
  const [l] = await q('select * from lobbies where id=$1', [id]); if (!l) return null;
  const m = await q('select key,name,av,score,device from members where lobby=$1 order by score desc limit 60', [id]);
  return { id: l.id, name: l.name, save: { scores: m.filter(x => x.score > 0).map(x => [x.name, x.score, x.av]), spent: l.spent, played: l.played }, owners: m.filter(x => x.device).map(x => [x.key, x.device]) };
}
/* g is a finished game. Points are added, never overwritten, and a game id is only ever counted once. */
const saveGame = g => later('game', () => tx(async s => {
  const made = await s('insert into lobbies(id,name,spent,played) values($1,$2,$3,$4) on conflict(id) do update set name=excluded.name, spent=excluded.spent, played=excluded.played, last_played=greatest(lobbies.last_played,$5) returning (xmax=0) as fresh', [g.lobby.id, g.lobby.name, JSON.stringify(g.spent), JSON.stringify(g.played), g.ended]);
  if (made[0].fresh) for (const [name, score, av] of g.base) await s('insert into members(lobby,key,name,av,score) values($1,$2,$3,$4,$5) on conflict do nothing', [g.lobby.id, low(name), name, av, score]);
  if (!(await s('insert into games values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) on conflict do nothing returning id', [g.id, g.lobby.id, g.place, g.players, g.humans.length, g.imps, g.joker, g.pack, g.result, g.rounds, g.started, g.ended])).length) return;
  for (const p of g.humans) {
    await s('insert into seats values($1,$2,$3,$4,$5,$6,$7)', [g.id, p.name, p.device, p.role, p.points, p.right, p.fate]);
    await s('insert into members(lobby,key,name,av,score,games,wins,right_votes,device,last_seen) values($1,$2,$3,$4,$5,1,$6,$7,$8,$9) on conflict(lobby,key) do update set name=excluded.name, av=excluded.av, score=members.score+excluded.score, games=members.games+1, wins=members.wins+excluded.wins, right_votes=members.right_votes+excluded.right_votes, device=coalesce(members.device,excluded.device), last_seen=excluded.last_seen', [g.lobby.id, low(p.name), p.name, p.av, p.points, p.won ? 1 : 0, p.right, p.device, g.ended]);
    if (p.device) await s('update devices set games=games+1 where id=$1', [p.device]);
  }
}));
const resetScores = (id, name) => later('reset', () => tx(async s => { await s('update members set score=0 where lobby=$1', [id]); await s('insert into log(what) values($1)', [`The host of “${name}” set all scores to zero.`]); }));
const freeName = (id, key) => later('free', () => q('update members set device=null where lobby=$1 and key=$2', [id, key]));

/* ---- people. A device is a random number made by the browser, stored only as a hash. ---- */
const seen = (device, name) => { if (device) later('seen', () => tx(async s => { await s('insert into devices(id,name) values($1,$2) on conflict(id) do update set last_seen=now(), name=excluded.name', [device, name]); await s('insert into days values((now() at time zone $1)::date,$2) on conflict do nothing', [ZONE, device]); })); };
const banned = async () => (await q('select id from devices where banned')).map(x => x.id);
const forget = device => tx(async s => { await s('delete from members where device=$1', [device]); await s("update seats set name='Deleted player', device=null where device=$1", [device]); await s('delete from days where device=$1', [device]); await s('delete from feedback where device=$1', [device]); await s('delete from devices where id=$1 and not banned', [device]); });
/* Personal data that nobody has used for a year is removed. */
const tidy = () => later('tidy', () => tx(async s => {
  await s("delete from days where day < now() - interval '400 days'"); await s("delete from members where last_seen < now() - interval '365 days'"); await s("delete from lobbies l where last_played < now() - interval '365 days' and not exists(select 1 from members where lobby=l.id)");
  await s("update seats set name='Old player', device=null where device is not null and game in (select id from games where ended < now() - interval '365 days')"); await s("delete from devices where last_seen < now() - interval '365 days' and not banned"); await s("delete from feedback where created < now() - interval '365 days'"); await s("delete from errors where last_seen < now() - interval '60 days'"); await s("delete from log where created < now() - interval '90 days'"); }));

const feedback = f => q('insert into feedback(kind,body,name,device) values($1,$2,$3,$4)', [f.kind, f.body, f.name, f.device]);
const problem = (source, message, detail) => { message = String(message).slice(0, 300); later('error', () => q('insert into errors(id,source,message,detail) values($1,$2,$3,$4) on conflict(id) do update set times=errors.times+1,last_seen=now()', [hash(source + message), source, message, String(detail || '').slice(0, 2000)])); };
const note = what => later('log', () => q('insert into log(what) values($1)', [what]));
const settings = async () => Object.fromEntries((await q('select k,v from settings')).map(x => [x.k, x.v]));
const set = (k, v) => q('insert into settings values($1,$2) on conflict(k) do update set v=excluded.v', [k, JSON.stringify(v)]);

/* ---- the owner's numbers ---- */
async function overview() {
  const day = `(ended at time zone '${ZONE.replace(/'/g, '')}')::date`, today = `(now() at time zone '${ZONE.replace(/'/g, '')}')::date`;
  const [t] = await q(`select (select count(*) from games)::int games, (select count(*) from games where ${day}=${today})::int games_today, (select count(*) from games where ended>now()-interval '7 days')::int games_week, (select count(*) from lobbies)::int lobbies, (select count(distinct lobby) from games where ended>now()-interval '7 days')::int lobbies_week, (select count(*) from devices)::int players, (select count(*) from days where day=${today})::int players_today, (select count(distinct device) from days where day>${today}-7)::int players_week, (select count(*) from devices where first_seen>now()-interval '7 days')::int new_week, (select count(*) from feedback where not done)::int feedback, (select count(*) from errors where last_seen>now()-interval '7 days')::int errors, (select round(avg(extract(epoch from ended-started))/60.0,1)::float from games where ended>now()-interval '30 days') minutes, (select round(avg(humans),1)::float from games where ended>now()-interval '30 days') humans, pg_database_size(current_database())::float size`);
  /* Of the groups whose first game was 7 to 37 days ago, how many played again on another day within the week after it. */
  const [b] = await q(`with d as (select distinct lobby, ${day} as day from games where lobby is not null), f as (select lobby, min(day) as first from d group by lobby) select count(*)::int as groups, count(*) filter (where exists(select 1 from d where d.lobby=f.lobby and d.day>f.first and d.day<=f.first+7))::int as back from f where first<=${today}-7 and first>${today}-37`);
  const [r] = await q(`select count(*)::int as n from (select lobby from (select distinct lobby, ${day} as day from games where lobby is not null and ended>now()-interval '7 days') x group by lobby having count(*)>1) y`);
  const days = await q(`select to_char(d,'YYYY-MM-DD') as day, (select count(*) from games where ${day}=d::date)::int games, (select count(*) from days where day=d::date)::int players from generate_series(${today}-13, ${today}, interval '1 day') d order by d`);
  return { ...t, back: b, repeat_week: r.n, days };
}
const places = () => q("select place, count(*)::int n, count(*) filter(where result='crew')::int crew, count(*) filter(where result='imposter')::int imposter, count(*) filter(where result='joker')::int joker, round(avg(rounds),1)::float rounds, round(avg(extract(epoch from ended-started))/60.0,1)::float minutes from games group by place order by n desc");
const balance = () => q("select players, imps, joker, count(*)::int n, count(*) filter(where result='crew')::int crew, count(*) filter(where result='imposter')::int imposter, count(*) filter(where result='joker')::int jok from games group by 1,2,3 order by n desc limit 40");
const games = n => q('select g.*, l.name as lobby_name, (select json_agg(json_build_object(\'name\',s.name,\'role\',s.role,\'points\',s.points,\'fate\',s.fate) order by s.points desc) from seats s where s.game=g.id) as seats from games g left join lobbies l on l.id=g.lobby order by ended desc limit $1', [n]);
const like = s => '%' + low(s || '').replace(/[\\%_]/g, '\\$&') + '%';
const lobbies = (s, off) => q('select l.id, l.name, l.created, l.last_played, (select count(*) from games where lobby=l.id)::int games, (select count(*) from members where lobby=l.id)::int members, (select name from members where lobby=l.id order by score desc limit 1) as top from lobbies l where lower(l.name) like $1 or exists(select 1 from members where lobby=l.id and key like $1) order by last_played desc limit 30 offset $2', [like(s), off]);
const members = id => q('select key,name,av,score,games,wins,right_votes,device is not null as locked,last_seen from members where lobby=$1 order by score desc', [id]);
const people = (s, off) => q('select d.*, (select count(*) from days where device=d.id)::int as days from devices d where lower(coalesce(name,\'\')) like $1 order by banned desc, last_seen desc limit 40 offset $2', [like(s), off]);

async function backup() { const out = { app: 'outlawed', version: STEPS.length, made: new Date().toISOString(), tables: {} }; for (const t of TABLES) out.tables[t] = await q(`select * from ${t}`); return out; }
/* Puts back whatever is missing. Rows that already exist are left as they are. */
const restore = b => tx(async s => {
  if (!b || b.app !== 'outlawed' || !b.tables) throw new Error('That is not an Outlawed backup.'); if (b.version > STEPS.length) throw new Error('That backup is from a newer version of the game.'); let n = 0; const known = new Set((await s('select id from games')).map(x => x.id));
  for (const t of TABLES) for (const row of (Array.isArray(b.tables[t]) ? b.tables[t] : [])) { if (t === 'seats' && known.has(row.game)) continue; if (t === 'settings' && row.k === 'closed') continue;
    n += (await s(`insert into ${t} select * from json_populate_record(null::${t}, $1) on conflict do nothing returning 1`, [JSON.stringify(row)])).length; }
  for (const t of ['feedback', 'log']) await s(`select setval(pg_get_serial_sequence('${t}','id'), greatest((select coalesce(max(id),0) from ${t}),1))`); return n;
});
const close = async () => { if (pool) await pool.end().catch(() => {}); };
module.exports = { on: !!URL_, open, q, tx, later, idle, close, hash, low, lobby, saveGame, resetScores, freeName, seen, banned, forget, tidy, feedback, problem, note, settings, set, overview, places, balance, games, lobbies, members, people, backup, restore, state: () => ({ set: !!URL_, ok: !!okAt && !lastError, error: lastError, waiting: queue.length }) };
