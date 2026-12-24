/* The Rascals: every player is an outlaw creature with a striped tail. A look is ten characters, one per part in the order of PARTS. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.Avatar = make(); })(typeof self !== 'undefined' ? self : this, function () {
  const O = '#1d1420', SK = `stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${SK} ${x}/>`, q = (d, f) => `<path d="${d}" fill="${f}"/>`, l = (d, c = O, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const c = (x, y, r, f, s = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s ? SK : ''}/>`, e = (x, y, a, b, f, s = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s ? SK : ''}/>`;
  const star = (x, y, r, f, s = 0) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, k = i % 2 ? r * .45 : r; return (x + Math.cos(a) * k).toFixed(1) + ' ' + (y + Math.sin(a) * k).toFixed(1); }).join('L')}z" fill="${f}" ${s ? SK : ''}/>`;
  const both = f => f(1) + f(-1), X = (s, v) => 50 + s * v; // draws a thing on each side of the face
  const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - k) + parseInt(b.substr(i, 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const FUR = ['#e8743b', '#f2b84b', '#7a4b32', '#3a3346', '#8f98a8', '#f1e4cf', '#5fae6b', '#3fa7b5', '#5673d6', '#9b62cf', '#e87fa6', '#c8413f'];
  const DYE = ['#c22f45', '#f08a24', '#f4cc3a', '#3f9a5c', '#1f8a99', '#2f5fc4', '#7a43b0', '#e667a0', '#f4ecdc', '#33303f'];

  const HEAD = [
    'M50 15q27 0 27 29 0 27-27 27T23 44q0-29 27-29z',
    'M38 17h24q15 0 15 15v23q0 15-15 15H38q-15 0-15-15V32q0-15 15-15z',
    'M50 14q18 0 21 18 11 8 9 21-4 18-30 18T20 53q-2-13 9-21 3-18 21-18z',
    'M50 20q32 0 32 24T50 70 18 44q0-24 32-24z',
    'M23 21q27-11 54 0 4 32-27 51Q19 53 23 21z',
    'M50 13l8 5 9-1 4 8 8 4-1 9 4 8-5 7 0 9-9 2-6 7-9-2-9 2-6-7-9-2v-9l-5-7 4-8-1-9 8-4 4-8 9 1z'];
  /* ears and horns, drawn behind the head: f fur, d dark fur, i inner */
  const EARS = [
    (f, d, i) => both(s => c(X(s, 25), 20, 11, f, 1) + c(X(s, 25), 20, 5, i)),
    (f, d, i) => both(s => p(`M${X(s, 12)} 20L${X(s, 32)} -6L${X(s, 34)} 34z`, f) + q(`M${X(s, 20)} 18L${X(s, 30)} 4L${X(s, 30)} 26z`, i)),
    (f, d, i) => both(s => p(`M${X(s, 16)} 24q${s * -4}-34 ${s * 8}-34t${s * 6} 36z`, f) + q(`M${X(s, 20)} 18q${s * -1}-22 ${s * 4}-22t${s * 2} 24z`, i)),
    (f, d) => both(s => p(`M${X(s, 18)} 20q${s * 26}-8 ${s * 27} 20t${s * -10} 22q${s * -14}-6 ${s * -14}-26z`, d)),
    () => both(s => p(`M${X(s, 14)} 22q${s * 24} 0 ${s * 20}-28q${s * 18} 22 ${s * -2} 40z`, '#efe0bd') + l(`M${X(s, 31)} 16l${s * 6} 3M${X(s, 28)} 23l${s * 7} 4`, '#b79f6c', 2)),
    (f, d) => both(s => l(`M${X(s, 14)} 22Q${X(s, 18)} 2 ${X(s, 31)} 0`) + c(X(s, 32), 0, 6, d, 1)),
    () => both(s => l(`M${X(s, 18)} 24Q${X(s, 26)} 12 ${X(s, 27)}-6M${X(s, 25)} 8l${s * 12}-7M${X(s, 24)} 14l${s * 15} 1`, O, 8) + l(`M${X(s, 18)} 24Q${X(s, 26)} 12 ${X(s, 27)}-6M${X(s, 25)} 8l${s * 12}-7M${X(s, 24)} 14l${s * 15} 1`, '#b98a55', 3.5)),
    (f, d) => both(s => p(`M${X(s, 20)} 26l${s * 24}-14-${0} 0q${s * -5} 9 ${s * 2} 14-${0} 0q${s * -8} 5 ${s * -2} 14l${s * -22} 6z`.replace(/-0 0/g, ''), d)),
    () => ''];
  /* fur markings, drawn on the head: d dark, w light */
  const MARK = [
    d => q('M23 41q8-10 20-6 7 3 14 0 12-4 20 6-1 13-13 14-9 0-14-7-5 7-14 7-12-1-13-14z', d),
    (d, w) => q('M50 16q20 0 26 22-20-4-26 8-6-12-26-8 6-22 26-22z', w),
    d => q('M50 15q27 0 27 29 0 27-27 27z', d),
    d => l('M50 18v10M41 20l2 8M59 20l-2 8M25 48l7 1M26 55l7-1M75 48l-7 1M74 55l-7-1', d, 4),
    d => star(60, 44, 15, d),
    d => c(32, 28, 5, d) + c(66, 26, 6, d) + c(28, 54, 4, d) + c(71, 57, 5, d) + c(50, 22, 3, d),
    () => e(31, 55, 6, 4, '#ff6f7d') + e(69, 55, 6, 4, '#ff6f7d'),
    () => l('M58 30l10 26', '#fff3', 5) + l('M58 30l10 26M59 38l7-3M62 46l7-3M65 53l6-3', '#7d2433', 2)];
  const W = '#fffaf0', eye = (x, r = 7, dx = 1, dy = 0) => c(x, 44, r, W, 1) + c(x + dx, 44 + dy, r * .5, O) + c(x + dx + 1.2, 42.3 + dy, r * .16, W);
  const EYES = [
    () => eye(41) + eye(60), () => eye(41, 7.5, -3) + eye(60, 7.500, -3),
    f => eye(41, 7, 1, 2) + eye(60, 7, 1, 2) + p('M33 44q0-9 8-9t8 9z', f) + p('M52 44q0-9 8-9t8 9z', f),
    () => eye(41, 7, 1, 1) + eye(60, 7, -1, 1) + l('M31 34l15 6M70 34l-15 6', O, 5),
    () => c(50, 43, 12, W, 1) + c(51, 43, 6, '#3f8f5c') + c(51, 43, 3.4, O) + c(53, 41, 1.6, W),
    () => c(41, 44, 7.5, W, 1) + star(41, 44, 5.5, '#e09a12') + c(60, 44, 7.5, W, 1) + star(60, 44, 5.5, '#e09a12'),
    () => l('M35 46q6-8 12 0M54 46q6-8 12 0', O, 4),
    () => eye(41) + l('M55 39l10 10M65 39L55 49', O, 4),
    () => eye(37, 5.5) + eye(50, 5.5) + eye(63, 5.5)];
  const T = '#fffdf4', MOUTH = [
    () => l('M41 57q9 9 18 0'),
    () => l('M39 57q11 7 22 0') + p('M43 59l3 7 3-6zM52 60l3 6 3-7z', T),
    () => l('M40 57q10 5 20 0') + p('M46 59h8v8h-8zM50 59v7', T),
    () => p('M41 56h18q0 11-9 11t-9-11z', '#7a1f33') + p('M47 61h9v6q0 5-4.500 5T47 67z', '#ff7f92'),
    () => l('M42 60q9 3 17-5') + l('M58 57l14 5', '#d9a860', 3),
    () => p('M39 55h22q0 11-11 11T39 55z', T) + l('M46 56v8M54 56v8', O, 2) + q('M47 57h6v7h-6z', '#f2b91f'),
    () => l('M41 62q9-9 18 0'),
    () => c(51, 60, 4.500, '#7a1f33', 1),
    () => p('M36 57q7-6 14 0 7-6 14 0 4 1 7-3-2 11-13 9-5-1-8-4-3 3-8 4-11 2-13-9 3 4 7 3z', '#4a2c1c')];
  /* hats: h the chosen colour, k a darker one */
  const HATS = [
    () => '',
    (h, k) => p('M28 28Q28 4 50 4t22 24z', h) + p('M17 25q33 9 66 0 4 8-4 9-29 5-58 0-8-1-4-9z', k) + star(50, 17, 6, '#f7cf4a'),
    (h, k) => p('M32 25Q30 2 42 4q8 5 16 0 12-2 10 21z', h) + p('M8 18q6 12 42 10t42-10q2 17-42 17T8 18z', h) + l('M32 23q18 5 36 0', k, 4),
    (h, k) => p('M26 28Q24 8 44 4q26-4 40 10-2 10-12 12z', h) + p('M24 24q26-6 52 2l-1 8q-26-7-50 0z', k) + l('M32 27l5 3 5-4 5 3 5-4 5 4 5-3 5 4', '#f7cf4a', 2),
    (h, k) => p('M24 32Q8 14 26 8 34-8 54-6q30-2 30 18 2 14-10 20-26-8-50 0z', h) + l('M28 27Q36 4 62-2M34 28Q52 8 80 10M20 20Q24 8 36 4', k, 3) + c(66, 14, 5, '#f7cf4a', 1),
    () => p('M26 32L22 6l14 11L50 1l14 16L78 6l-4 26q-24-6-48 0z', '#f7cf4a') + c(50, 21, 4, '#c22f45', 1) + c(35, 24, 3, '#2f8fb0') + c(65, 24, 3, '#2f8fb0'),
    (h, k) => p('M26 30Q26 4 50 4t24 26z', h) + p('M23 24q27-7 54 0v9q-27-6-54 0z', k) + c(50, 1, 7, k, 1) + l('M40 12v9M50 10v10M60 12v9', k, 3),
    () => p('M32 32V18Q18 14 24 4q6-9 15-4 11-10 22 0 9-5 15 4 6 10-8 14v14q-18-5-36 0z', '#fdf8ec') + l('M42 26v-8M50 26V16M58 26v-8', '#cfc6b2', 2),
    (h, k) => p('M33 27V-4q17-5 34 0v31z', h) + p('M20 25q30 8 60 0 3 7-4 9-26 4-52 0-7-2-4-9z', h) + p('M33 17q17 5 34 0v9q-17 5-34 0z', k),
    (h, k) => p('M66 26Q82 10 80-8q-16 8-20 30z', k) + l('M66 24L78-3', O, 2) + p('M24 24q26-9 52 0v8q-26-9-52 0z', h),
    (h) => p('M16 28Q18 0 50-2q32 2 34 30-34-9-68 0z', h) + c(36, 13, 5, W, 1) + c(58, 7, 5, W, 1) + c(71, 18, 4, W, 1),
    () => p('M36 24L45-5h10l9 29z', '#f27a2a') + q('M41 9h18l2.500 8h-23z', W) + p('M22 24h56v8q-28-6-56 0z', '#f27a2a'),
    () => l('M50 18Q51 6 50 0', '#2f7a44', 5) + p('M50 4Q34 6 28-8q20-3 22 12zM50 2Q62 4 72-9 52-12 50 2z', '#6cc05f'),
    (h, k) => l('M24 40Q20 4 50 4t26 36', O, 9) + l('M24 40Q20 4 50 4t26 36', h, 4) + p('M17 34h9v19h-9q-5-9 0-19zM83 34h-9v19h9q5-9 0-19z', k),
    (h, k) => p('M30 29L52-9l19 37q-20-6-41 1z', h) + l('M38 18l26 0M44 6l14 4', k, 4) + c(52, -8, 5, '#f7cf4a', 1),
    () => l('M76 18h20', O, 8) + l('M76 18h20', '#8b93a1', 4) + p('M24 30V8q26-7 52 0v22q-26-7-52 0z', '#aeb6c4') + l('M31 13v10', '#e6ebf3', 4)];
  const BODY = 'M9 104Q10 68 50 67t41 37z';
  /* outfits: o the chosen colour, k a darker one, w a light one */
  const WEAR = [
    (o, k) => p(BODY, o) + l('M50 72v30', k, 3) + c(50, 80, 2.500, W) + c(50, 91, 2.500, W),
    (o) => p(BODY, W) + l('M20 81q30-8 60 0M14 93q36-8 72 0', o, 7) + l(BODY),
    (o, k) => p(BODY, o) + p('M28 74q22-13 44 0-6 13-22 13T28 74z', k) + l('M43 84v10M57 84v10', W, 3),
    (o, k, w) => p(BODY, w) + p('M29 104V84h42v20z', o) + l('M32 86L28 72M68 86l4-14', o, 6) + c(33, 87, 3, '#f7cf4a', 1) + c(67, 87, 3, '#f7cf4a', 1) + p('M41 91h18v9H41z', k),
    (o, k) => p(BODY, o) + p('M38 69l12 14 12-14v35H38z', W) + p('M47 76h6l4 22-7 6-7-6z', k) + l('M38 69l-6 14 10 5M62 69l6 14-10 5'),
    (o, k, w) => p(BODY, o) + l('M15 90l8-7 8 7 8-7 8 7 8-7 8 7 8-7 8 7 6-5', w, 4) + l('M24 77l6 4 7-5 7 5 6-5 6 5 7-5 7 5 6-4', k, 4) + l(BODY),
    (o, k, w) => p(BODY, w) + p('M12 104q1-26 25-34l5 34zM88 104q-1-26-25-34l-5 34z', o) + star(29, 88, 8, '#f7cf4a', 1),
    (o, k, w) => p(BODY, o) + l('M50 72v24M42 74q0 16 8 20 8-4 8-20', '#f7cf4a', 3) + star(50, 98, 4, '#f7cf4a') + l('M24 80q7 7 0 18M76 80q-7 7 0 18', w, 3),
    (o, k, w) => p(BODY, o) + [[22, 88], [36, 80], [50, 90], [64, 80], [78, 88], [36, 98], [64, 98]].map(a => c(a[0], a[1], 5, k) + c(a[0], a[1], 2.500, w)).join('') + l(BODY)];

  const PARTS = [['head', 'Head', HEAD.length], ['fur', 'Fur', FUR.length, FUR], ['ears', 'Ears', EARS.length], ['mark', 'Markings', MARK.length], ['eyes', 'Eyes', EYES.length], ['mouth', 'Mouth', MOUTH.length], ['hat', 'Hat', HATS.length], ['hatc', 'Hat colour', DYE.length, DYE], ['wear', 'Outfit', WEAR.length], ['wearc', 'Outfit colour', DYE.length, DYE]];
  const read = s => [...s].map(x => parseInt(x, 36)), write = a => a.map(n => n.toString(36)).join('');
  const ok = s => typeof s === 'string' && s.length === PARTS.length && /^[0-9a-z]+$/.test(s) && read(s).every((n, i) => n < PARTS[i][2]);
  const random = (r = Math.random) => write(PARTS.map(x => Math.floor(r() * x[2])));
  const legs = s => { const a = read(ok(s) ? s : '0000000000'); return { fur: FUR[a[1]], dark: mixc(FUR[a[1]], O, .55) }; };
  function svg(s) {
    const [hd, fu, ea, ma, ey, mo, ha, hc, we, wc] = read(ok(s) ? s : '0000000000'), f = FUR[fu], pale = fu === 5, d = mixc(f, O, pale ? .38 : fu === 3 ? .5 : .45), w = mixc(f, '#fff6e4', .6), dk = x => mixc(DYE[x], O, .35), lt = x => mixc(DYE[x], '#fff8ea', x === 8 ? .1 : .72), tail = 'M78 98Q104 92 97 66q-2-9-9-10';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="224" height="224" viewBox="-6 -12 112 112" aria-hidden="true">${l(tail, O, 18)}${l(tail, f, 12)}<path d="${tail}" fill="none" stroke="${d}" stroke-width="12" stroke-dasharray="7 8"/>${EARS[ea](f, d, w)}${WEAR[we](DYE[wc], dk(wc), lt(wc))}${p(HEAD[hd], f)}${MARK[ma](d, w)}${l(HEAD[hd])}${EYES[ey](f)}${MOUTH[mo]()}${e(50.500, 52, 3.400, 2.400, O)}${HATS[ha](DYE[hc], dk(hc))}</svg>`;
  }
  return { PARTS, FUR, DYE, ok, read, write, random, legs, svg };
});
