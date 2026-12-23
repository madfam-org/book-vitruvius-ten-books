//== basilica-at-fano
const U = 1.95; const X = 30; const Y = 82;
const FIGURE = FIG({
  about: 'The plan of the basilica that Vitruvius built at Fano, from his own numbers.',
  size: [372, 306], title: 'The basilica at Fano',
  checks: [{ key: 'all', at: false, label: 'Put back the two columns he left out' }],
  place(s) {
    const step = 120 / 7; const cols = [];
    for (let i = 0; i < 8; i += 1) { cols.push([20 + i * step, 80, 'forum']); if (s.all || (i !== 3 && i !== 4)) cols.push([20 + i * step, 20, i === 3 || i === 4 ? 'extra' : 'temple']); }
    [40, 60].forEach((y) => cols.push([20, y, 'end'], [140, y, 'end'])); const r = (23 ** 2 + 15 ** 2) / 30; return { cols, step, r, gap: s.all ? step : 3 * step };
  },
  measure: (p, s) => ({ n: p.cols.length, gap: p.gap, r: p.r, all: s.all }),
  claims: (p, s, n) => [['four columns stand on each end, twenty feet apart', 60 / 3, 20], ['the hemicycle is less than a semicircle', 15 < 23 ? 1 : 0, 1], ['its arc has the chord and the depth he gives', p.r - Math.sqrt(p.r ** 2 - 23 ** 2), 15], !s.all && ['the opening is wider than the tribunal', p.gap > 46 ? 1 : 0, 1], ['columns', n.n, s.all ? 20 : 18]].filter(Boolean),
  draw(p) {
    const q = (x, y) => [X + x * U, Y + y * U]; const o = []; const t = 5; const wall = (a, b, c, d) => box(Math.min(q(a, b)[0], q(c, d)[0]) - t / 2, Math.min(q(a, b)[1], q(c, d)[1]) - t / 2, Math.abs(c - a) * U + t, Math.abs(d - b) * U + t, DARK);
    o.push(box(...q(20, 20), 120 * U, 60 * U, { ...WASH, 'fill-opacity': 0.07 }), wall(0, 0, 54.3, 0), wall(105.7, 0, 160, 0), wall(0, 0, 0, 100), wall(160, 0, 160, 100), wall(0, 100, 66, 100), wall(94, 100, 160, 100));
    const c = [80, -8]; const h = q(c[0], c[1] - 0); const a = Math.asin(23 / p.r) / RAD; const mid = [h[0], h[1] + (p.r - 15) * U]; o.push(arc(mid, p.r * U, 90 - a, 90 + a, BOLD), seg(q(57, -8), q(103, -8), DOTS), wall(54.3, 0, 54.3, -28), wall(105.7, 0, 105.7, -28), small(...add(q(80, -8), [0, -8]), 'tribunal'));
    p.cols.forEach(([x, y, k]) => { o.push(circle(...q(x, y), 2.5 * U, { fill: k === 'extra' ? GOLD : HI, stroke: 'none' })); });
    o.push(small(...add(q(80, 50), [0, 4]), 'the main roof, 120 feet by 60'), small(...add(q(80, 91), [0, 4]), 'aisle, 20 feet'), small(...add(q(80, 100), [0, 26]), 'the forum'), small(...q(80, -34), 'the temple of Augustus')); return o;
  },
  say: (n) => (n.all ? 'With all twenty columns in place, the two in gold stand before the tribunal and hide the temple.' : `Eighteen columns. Where two are left out there is an opening of ${num(n.gap, 0)} feet before the tribunal.`),
  table: ['Measure', 'Feet'], rows: (n) => [['Main roof', '120 by 60'], ['Breadth of the aisle', '20'], ['Height of a column', '50'], ['Thickness of a column', '5'], ['Front of the hemicycle', '46'], ['Depth of the hemicycle', '15'], ['Opening before the temple', num(n.gap, 1)]],
  summary: { en: 'The plan of the basilica at Fano, with the forum below. Red dots are the columns round the main roof: eight toward the forum, four at each end and six on the side of the temple. There the two middle ones are left out, so that nothing hides the temple of Augustus and the curved tribunal in it. All the sizes are those that he gives. A check box puts the two columns back.', 'es-MX': 'La planta de la basílica de Fano, con el foro abajo. Los puntos rojos son las columnas en torno al techo principal: ocho hacia el foro, cuatro en cada extremo y seis del lado del templo. Ahí se omiten las dos de en medio, para que nada tape el templo de Augusto y el tribunal curvo que tiene dentro. Todas las medidas son las que él da. Una casilla repone las dos columnas.' },
  plates: [['plan', {}, 'The basilica at Fano: two columns are left out before the temple of Augustus.', 'La basílica de Fano: se omiten dos columnas ante el templo de Augusto.'], ['two-more', { all: true }, 'With the two columns put back, the temple would be hidden.', 'Con las dos columnas repuestas, el templo quedaría tapado.']],
});
//== voice-in-the-theatre
const FIGURE = FIG({
  about: 'The voice rising over the seats of a theatre, and a wall that stops it.',
  size: [372, 232], title: 'The voice in the theatre',
  sliders: [{ key: 'wave', min: 10, max: 100, at: 80, label: 'How far the voice has come', tell: (v) => `${num(v, 0)} hundredths` }, { key: 'wall', min: 0, max: 40, at: 0, label: 'Height added to the cross-aisle', tell: (v) => (v === 0 ? 'none' : `${num(v / 8, 1)} seats`) }],
  place(s) {
    const S = [44, 176]; const w = 20; const h = 8; const x0 = 116; const y0 = 200; const seats = Array.from({ length: 12 }, (_, i) => { const k = i < 6 ? i : i + 1; return [x0 + k * w, y0 - k * h]; });
    const aisle = [x0 + 6 * w, y0 - 6 * h]; const top = [x0 + 7 * w, y0 - 7 * h - s.wall]; const slope = (q) => (S[1] - (q[1] - 9)) / (q[0] - S[0]); const lost = seats.filter((q, i) => i >= 6 && s.wall > 0 && slope(q) < (S[1] - top[1]) / (top[0] - S[0]) - 1e-9).length; return { S, seats, aisle, top, lost, w, h, far: 300 * (s.wave / 100) };
  },
  measure: (p, s) => ({ lost: p.lost, wall: s.wall }),
  claims: (p, s) => [...p.seats.map((q) => ['one line touches the edges of all the seats', outer(sub(q, p.seats[0]), sub(p.seats[11], p.seats[0])), 0, 1e-6]), s.wall === 0 && ['every seat hears', p.lost, 0]].filter(Boolean),
  draw(p, s) {
    const o = []; const pts = [[100, 200]]; p.seats.forEach(([x, y]) => pts.push([x, y + p.h], [x, y])); const all = [[100, 208], [116, 208]]; for (let k = 0; k < 13; k += 1) { const x = 116 + k * p.w; const y = 200 - k * p.h - (k === 7 ? s.wall : 0); all.push([x, y], [x + (k === 7 && s.wall ? 5 : p.w), y]); if (k === 7 && s.wall) all.push([x + 5, 200 - 7 * p.h], [x + p.w, 200 - 7 * p.h]); } all.push([371, all[all.length - 1][1]], [371, 222], [100, 222]);
    for (let r = 24; r <= p.far; r += 24) { const a = Math.min(88, 90); o.push(arc(p.S, r, -6, a, { stroke: WATER, 'stroke-width': 1.3, opacity: Math.max(0.25, 1 - r / 420) })); }
    if (p.lost) { const e = add(p.S, sub(p.top, p.S), 1.75); const g = [p.top, [366, p.S[1] - ((p.S[1] - p.top[1]) / (p.top[0] - p.S[0])) * (366 - p.S[0])], [366, 200 - 12 * p.h], [p.top[0] + 5, 200 - 7 * p.h]]; o.push(poly(g, { fill: HI, 'fill-opacity': 0.16, stroke: 'none' }), seg(p.S, g[1], { stroke: HI, 'stroke-dasharray': '5 4', 'stroke-width': 1.3 })); }
    o.push(poly(all, { fill: '#fff', stroke: 'none' }), poly(all, STONE), box(6, 188, 84, 34, STONE), person(44, 188, 22)); if (!p.lost) o.push(seg(p.seats[0], [p.seats[11][0], p.seats[11][1]], { stroke: HI, 'stroke-width': 1.4 }));
    o.push(small(48, 212, 'the stage'), small(244, 214, 'the seats')); return o;
  },
  say: (n) => (n.lost ? `The wall behind the cross-aisle throws the voice back, and ${n.lost} ${n.lost === 1 ? 'row does' : 'rows do'} not hear it well.` : n.wall ? 'The wall is higher, but the voice still passes over it to every row.' : 'One line touches the edges of all the seats, so the voice reaches every row.'),
  table: ['Measure', 'Rows'], rows: (n) => [['Rows of seats', '12'], ['Rows the voice does not reach straight', String(n.lost)]],
  summary: { en: 'A theatre cut from the stage to the highest seat. The voice spreads from the actor in circles, like waves in water, and also upwards. A straight line touches the edges of all the seats, so no row stands in the way of another. When the wall behind the cross-aisle is made higher than the slope, the rows above it lie in its shadow.', 'es-MX': 'Un teatro cortado desde la escena hasta el asiento más alto. La voz se extiende desde el actor en círculos, como ondas en el agua, y también hacia arriba. Una recta toca los bordes de todos los asientos, así que ninguna fila estorba a otra. Si el muro detrás del pasillo se hace más alto que la pendiente, las filas de arriba quedan en su sombra.' },
  plates: [['all-hear', {}, 'The voice spreads in circles, and one line touches the edges of all the seats.', 'La voz se extiende en círculos, y una recta toca los bordes de todos los asientos.'], ['too-high', { wall: 28 }, 'A cross-aisle with too high a wall throws the voice back from the rows above.', 'Un pasillo con un muro demasiado alto aparta la voz de las filas de arriba.']],
});
//== tetrachords
const KIND = { enharmonic: [0.25, 0.25, 2], chromatic: [0.5, 0.5, 1.5], diatonic: [0.5, 1, 1] };
const FIGURE = FIG({
  about: 'The three ways of dividing a fourth into three steps.',
  size: [372, 212], title: 'The tetrachord in three classes',
  selects: [{ key: 'kind', values: Object.keys(KIND), names: Object.keys(KIND), at: 'diatonic', label: 'Class' }],
  place(s) { return { rows: Object.entries(KIND).map(([name, steps]) => { let v = 0; return { name, steps, at: [0, ...steps.map((q) => { v += q; return v; })] }; }), kind: s.kind }; },
  measure: (p, s) => ({ kind: s.kind, steps: KIND[s.kind] }),
  claims: (p) => [...p.rows.map((r) => [`${r.name} is two tones and a semitone`, r.at[3], 2.5]), ['lichanos stands one, two and three semitones from hypate', p.rows.map((r) => r.at[2] * 2).join() === '1,2,3' ? 1 : 0, 1]],
  draw(p) {
    const o = []; const X = 34; const W = 304; const x = (v) => X + (v / 2.5) * W;
    p.rows.forEach((r, i) => { const y = 50 + i * 54; const hot = r.name === p.kind; o.push(word(X, y - 20, r.name, { 'text-anchor': 'start', ...(hot ? { fill: HI } : {}) }), seg([X, y], [X + W, y], { 'stroke-width': hot ? 3 : 1.6 })); for (let v = 0; v <= 10; v += 1) o.push(seg([x(v / 4), y], [x(v / 4), y + (v % 2 ? 4 : 7)], { ...THIN, opacity: 0.6 })); r.at.forEach((v, k) => o.push(circle(x(v), y, k % 3 ? 5.5 : 7, { fill: k % 3 ? (hot ? HI : '#fff') : 'currentColor', 'stroke-width': 1.6 }))); r.steps.forEach((q, k) => { if (q >= 0.5) o.push(small((x(r.at[k]) + x(r.at[k + 1])) / 2, y - 7, whole(q))); }); });
    o.push(small(X, 204, 'hypate', { 'text-anchor': 'start' }), small(X + W, 204, 'mese', { 'text-anchor': 'end' })); return o;
  },
  say: (n) => ({ enharmonic: 'Enharmonic: two quarter tones, and then a leap of two tones.', chromatic: 'Chromatic: two semitones, and then a tone and a half.', diatonic: 'Diatonic: a semitone and two whole tones, the easiest to sing.' })[n.kind],
  table: ['Step', 'Tones'], rows: (n) => n.steps.map((q, i) => [['First', 'Second', 'Third'][i], whole(q)]),
  summary: { en: 'Three lines of equal length, each a fourth, which is two tones and a half. The black notes at the ends never move. The two notes between them do. In the enharmonic they lie a quarter tone apart, close to the lower end. In the chromatic they lie a semitone apart. In the diatonic there is a semitone and then two whole tones. The small strokes mark quarter tones.', 'es-MX': 'Tres líneas del mismo largo, cada una una cuarta, que son dos tonos y medio. Las notas negras de los extremos nunca se mueven. Las dos de en medio sí. En el enarmónico están a un cuarto de tono, cerca del extremo grave. En el cromático están a un semitono. En el diatónico hay un semitono y luego dos tonos enteros. Las rayitas marcan cuartos de tono.' },
  plates: [['three-classes', {}, 'Three ways to fill a fourth: enharmonic, chromatic and diatonic.', 'Tres maneras de llenar una cuarta: enarmónica, cromática y diatónica.']],
});
//== sounding-vessels
// Semitones above the lowest note, proslambanomenos.
const RANGE = {
  enharmonic: [['nete hyperbolaeon', 24], ['nete diezeugmenon', 19], ['paramese', 14], ['nete synhemmenon', 17], ['mese', 12], ['hypate meson', 7], ['hypate hypaton', 2]],
  chromatic: [['chromatic hyperbolaeon', 21], ['chromatic diezeugmenon', 16], ['chromatic synhemmenon', 14], ['chromatic meson', 9], ['chromatic hypaton', 4], ['paramese', 14], null],
  diatonic: [['diatonic hyperbolaeon', 22], ['diatonic diezeugmenon', 17], ['diatonic synhemmenon', 15], ['diatonic meson', 10], ['diatonic hypaton', 5], ['proslambanomenos', 0], ['mese', 12]],
};
const FIGURE = FIG({
  about: 'Thirteen niches with bronze vessels, and the note that each one gives.',
  size: [372, 284], title: 'The sounding vessels',
  selects: [{ key: 'range', values: ['enharmonic', 'chromatic', 'diatonic'], names: ['small theatre, or the lowest range', 'the middle range', 'the highest range'], at: 'enharmonic', label: 'Vessels' }],
  sliders: [{ key: 'nth', min: 1, max: 7, at: 1, label: 'Niche, from the end', tell: (v) => String(Math.round(v)) }],
  place(s) { const list = RANGE[s.range]; const k = clamp(Math.round(s.nth), 1, 7) - 1; const niche = Array.from({ length: 13 }, (_, i) => { const q = i <= 6 ? i : 12 - i; return { a: 180 + i * 15, note: list[q], q }; }); return { list, k, niche }; },
  measure: (p, s) => ({ k: p.k, note: p.list[p.k], before: p.list[p.k - 1] ?? null, range: s.range, list: p.list }),
  claims: (p, s) => { const v = p.list.map((q) => q?.[1]); return s.range === 'enharmonic' ? [[0, 1], [1, 2], [3, 4], [4, 5], [5, 6]].map(([a, b]) => ['a fourth below', v[a] - v[b], 5]) : s.range === 'chromatic' ? [...[[0, 1], [2, 3], [3, 4]].map(([a, b]) => ['a fourth below', v[a] - v[b], 5]), ['a fifth to the hyperbolaeon', v[0] - v[5], 7]] : [...[[0, 1], [2, 3], [3, 4], [4, 5]].map(([a, b]) => ['a fourth below', v[a] - v[b], 5]), ['mese is the octave to the lowest', v[6] - v[5], 12], ['and the fifth to the hypaton', v[6] - v[4], 7]]; },
  draw(p) {
    const o = []; const C = [186, 26]; const R = 134;
    o.push(arc(C, 84, 180, 360, THIN), arc(C, R + 26, 180, 360, THIN), box(100, 6, 172, 20, STONE), small(186, 20, 'the stage'), arc(C, R - 22, 180, 360, DOTS));
    p.niche.forEach((n) => { const q = polar(C, n.a + (n.a === 180 ? 3 : n.a === 360 ? -3 : 0), R); const hot = n.q === p.k; if (hot && n.note) o.push(seg(C, q, { stroke: HI, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' })); o.push(circle(...q, 13, { fill: '#fff', 'stroke-width': 1 })); if (n.note) o.push(path(`M ${at(q[0] - 7)} ${at(q[1] + 6)} Q ${at(q[0] - 7)} ${at(q[1] - 8)} ${at(q[0])} ${at(q[1] - 8)} Q ${at(q[0] + 7)} ${at(q[1] - 8)} ${at(q[0] + 7)} ${at(q[1] + 6)} Z`, { fill: hot ? HI : GOLD, 'fill-opacity': hot ? 1 : 0.55, stroke: 'none' })); });
    // The notes on a ladder of semitones.
    const x = (v) => 30 + v * 13; o.push(seg([x(0), 232], [x(24), 232], THIN)); for (let v = 0; v <= 24; v += 1) o.push(seg([x(v), 229], [x(v), 235], THIN)); p.list.forEach((n, i) => n && o.push(circle(x(n[1]), 232, i === p.k ? 7 : 4.5, { fill: i === p.k ? HI : GOLD, stroke: 'none' }))); o.push(small(x(0), 254, 'low', { 'text-anchor': 'start' }), small(x(24), 254, 'high', { 'text-anchor': 'end' }), small(186, 276, p.list[p.k] ? p.list[p.k][0] : 'no vessel', { fill: HI, 'font-size': 13 })); return o;
  },
  say: (n) => { if (!n.note) return 'In the middle of this range there is no vessel, since no other note agrees with the rest.'; const d = n.before ? n.before[1] - n.note[1] : null; return `Niche ${n.k + 1}, on both sides: ${n.note[0]}${d === 5 ? ', a fourth below the last' : d === 7 ? ', a fifth below the last' : ''}.`; },
  table: ['Niche from the end', 'Note', 'Semitones above the lowest'], rows: (n) => n.list.map((q, i) => [String(i + 1), q ? q[0] : 'none', q ? String(q[1]) : '']),
  summary: { en: 'The seats of a theatre from above, with the stage on top. Half-way up are thirteen niches with bronze vessels turned upside down. The same note stands at both ends, and the lowest in the middle. The slider goes from the ends to the middle, and the ladder below shows how high each note lies. Most steps are a fourth, five semitones. A large theatre has three such ranges, one for each class of modes.', 'es-MX': 'Los asientos de un teatro vistos desde arriba, con la escena en lo alto. A media altura hay trece nichos con vasos de bronce puestos boca abajo. La misma nota está en los dos extremos, y la más grave en medio. El control va de los extremos al centro, y la escala de abajo muestra la altura de cada nota. Casi todos los pasos son de una cuarta, cinco semitonos. Un teatro grande tiene tres de estas filas, una por cada clase de modos.' },
  plates: [['small-theatre', {}, 'Thirteen niches: the highest notes at the ends, the lowest in the middle.', 'Trece nichos: las notas más agudas en los extremos, la más grave en medio.'], ['highest-range', { range: 'diatonic', nth: 7 }, 'In the highest range of a large theatre, mese stands in the middle.', 'En la fila más alta de un teatro grande, la mese está en medio.']],
});
//== roman-theatre
const C = [186, 118]; const R = 80;
const NAME = { D: 0, B: 30, M: 60, K: 90, L: 120, A: 150, C: 180, E: 210, F: 240, G: 270, H: 300, I: 330 };
const FIGURE = FIG({
  about: 'The Roman theatre, laid out from four triangles in a circle.',
  size: [372, 304], title: 'The plan of the Roman theatre',
  steps: { max: 4, everyMs: 1700 },
  place(s) { const p = Object.fromEntries(Object.entries(NAME).map(([k, a]) => [k, polar(C, a, R)])); return { ...p, k: Math.round(s.step) }; },
  put: (p) => { const q = Object.fromEntries(Object.entries(NAME).map(([k, a]) => [k, [Math.cos(a * RAD) * 13, -Math.sin(a * RAD) * 13 + 5]])); if (p.k >= 3) { q.A = [-13, 14]; q.B = [13, 14]; } return p.k >= 1 ? q : {}; },
  measure: (p) => ({ k: p.k, deep: C[1] - p.A[1] }),
  claims: (p) => [['A-B is a side of a triangle', far(p.A, p.B), R * Math.sqrt(3)], ['the stage is half the radius deep', C[1] - p.A[1], R / 2], ['C-D goes through the centre', far(p.C, p.D), 2 * R], ['A-B and C-D are parallel', p.A[1] - p.B[1], 0]],
  draw(p) {
    const o = []; const k = p.k; const T = (a) => [0, 120, 240].map((d) => polar(C, a + d, R));
    if (k >= 4) { const r1 = R * 1.62; const r2 = R * 2.12; [210, 240, 270, 300, 330].forEach((a) => o.push(seg(polar(C, a, R + 2), polar(C, a, r1), { 'stroke-width': 3, opacity: 0.55 }))); [195, 225, 255, 285, 315, 345].forEach((a) => o.push(seg(polar(C, a, r1 + 6), polar(C, a, r2), { 'stroke-width': 3, opacity: 0.55 }))); for (let r = R; r <= r1 + 0.1; r += 8.3) o.push(arc(C, r, 180, 360, THIN)); for (let r = r1 + 6; r <= r2 + 0.1; r += 8.5) o.push(arc(C, r, 180, 360, THIN)); o.push(seg([C[0] - r2, C[1]], p.C, { 'stroke-width': 1.6 }), seg(p.D, [C[0] + r2, C[1]], { 'stroke-width': 1.6 }), [210, 240, 270, 300, 330].map((a) => circle(...polar(C, a, R + 13), 9, { fill: '#fff', stroke: 'none' }))); }
    if (k >= 3) { o.push(box(C[0] - 2 * R, p.A[1] - 34, 4 * R, 34, { ...STONE, 'fill-opacity': 0.14 }), box(C[0] - 2 * R, p.A[1], 4 * R, R / 2, { ...WASH, 'fill-opacity': 0.05 })); ['K', 'L', 'M'].forEach((n) => { const x = p[n][0]; o.push(box(x - (n === 'K' ? 11 : 7), p.A[1] - 6, n === 'K' ? 22 : 14, 8, { fill: HI, stroke: 'none' })); }); [-1, 1].forEach((d) => o.push(poly([0, 120, 240].map((a) => polar([C[0] + d * R * 1.42, p.A[1] - 6], a + 90, 10)), { ...STONE, fill: '#fff', 'fill-opacity': 1 }))); }
    o.push(circle(...C, R, { 'stroke-width': 1.8 }), spot(C, 2)); if (k >= 1) [0, 30, 60, 90].forEach((a) => o.push(poly(T(a + 30), a === 0 && k >= 2 ? { ...MARK, 'stroke-width': 1.6 } : { ...THIN, opacity: k >= 3 ? 0.45 : 0.9 })));
    if (k >= 2) o.push(seg(p.A, p.B, { ...MARK, 'stroke-width': 3 }), seg(p.C, p.D, { ...MARK, 'stroke-width': 3 })); return o;
  },
  say: (n) => ['A circle is drawn as large as the lowest row of seats.', 'Four triangles with equal sides touch it in twelve points, like the signs of the zodiac.', 'The nearest side, AB, is the front of the scaena. The line CD ends the platform of the stage.', 'Three doors face the angles K, L and M. The scaena is twice as long as the circle is broad.', 'Seven angles give the lower flights of steps. The upper flights lie midway between them.'][n.k],
  table: ['Measure', 'As a part of the circle’s breadth'], rows: () => [['Depth of the stage', '1/4'], ['Length of the scaena', '2'], ['Flights of steps below', '7'], ['Podium of the scaena', '1/12'], ['Columns on it', '1/4']],
  summary: { en: 'The plan is made in five steps, with the stage at the top. A circle; four equal-sided triangles in it, which mark twelve points; the side AB nearest the scaena, and the parallel CD through the centre, with the stage between them; the wall of the scaena with three doors opposite K, L and M, and two turning triangles for the scenery; last the seats, with steps at the seven points C, E, F, G, H, I, D.', 'es-MX': 'La planta se hace en cinco pasos, con la escena arriba. Un círculo; en él cuatro triángulos equiláteros, que marcan doce puntos; el lado AB más cercano a la scaena, y la paralela CD por el centro, con el tablado entre las dos; el muro de la scaena con tres puertas frente a K, L y M, y dos triángulos giratorios para los decorados; al final los asientos, con escaleras en los siete puntos C, E, F, G, H, I, D.' },
  plates: [['whole-plan', {}, 'The Roman theatre: twelve angles place the stage, the doors and the steps.', 'El teatro romano: doce ángulos sitúan el tablado, las puertas y las escaleras.'], ['four-triangles', { step: 1 }, 'Four triangles in a circle mark twelve points.', 'Cuatro triángulos en un círculo marcan doce puntos.']],
});
//== greek-theatre
const C = [186, 128]; const R = 86;
const FIGURE = FIG({
  about: 'The Greek theatre, laid out from three squares and three centres.',
  size: [372, 304], title: 'The plan of the Greek theatre',
  steps: { max: 4, everyMs: 1700 },
  place(s) {
    const h = R * Math.SQRT1_2; const g = R - Math.sqrt(4 * R * R - h * h);
    return { A: polar(C, 135, R), B: polar(C, 45, R), C: [C[0] - R * 1.6, C[1] - R], D: [C[0] + R * 1.6, C[1] - R], E: [C[0] + R, C[1]], F: [C[0] - R, C[1]], G: [C[0] + g, C[1] - h], H: [C[0] - g, C[1] - h], h, k: Math.round(s.step) };
  },
  put: (p) => ({ ...(p.k >= 2 ? { A: [9, 16], B: [-9, 16], C: [-12, 5], D: [12, 5] } : {}), ...(p.k >= 3 ? { E: [13, 6], F: [-13, 6], G: [-13, 2], H: [13, 2] } : {}) }),
  measure: (p) => ({ k: p.k, stage: (R - p.h) / (2 * R), wide: far(p.G, p.H) / far(p.A, p.B) }),
  claims: (p) => [['A-B is the side of a square', far(p.A, p.B), R * Math.SQRT2], ['G is as far from E as F is', far(p.E, p.G), 2 * R], ['H is as far from F as E is', far(p.F, p.H), 2 * R], ['G lies on the line A-B', p.G[1], p.A[1]], ['the stage is less deep than the Roman', (R - p.h) / (2 * R) < 0.25 ? 1 : 0, 1]],
  draw(p) {
    const o = []; const k = p.k; const T = (a) => [0, 90, 180, 270].map((d) => polar(C, a + d, R)); const to = course(sub(p.G, p.E)); const back = course(sub(p.H, p.F));
    if (k >= 4) { const r1 = R * 1.5; const r2 = R * 1.95; const steps = [195, 225, 255, 285, 315, 345]; steps.forEach((a) => o.push(seg(polar(C, a, R + 2), polar(C, a, r1), { 'stroke-width': 3, opacity: 0.55 }))); [180, 210, 240, 270, 300, 330, 360].forEach((a) => o.push(seg(polar(C, a, r1 + 6), polar(C, a, r2), { 'stroke-width': 3, opacity: 0.55 }))); for (let r = R + 8; r <= r1 + 0.1; r += 8.7) o.push(arc(C, r, 180, 360, THIN)); for (let r = r1 + 6; r <= r2 + 0.1; r += 8.1) o.push(arc(C, r, 180, 360, THIN)); }
    if (k >= 2) o.push(box(p.C[0], p.C[1] - 24, p.D[0] - p.C[0], 24, { ...STONE, 'fill-opacity': 0.14 }), box(p.C[0], p.C[1], p.D[0] - p.C[0], R - p.h, { ...WASH, 'fill-opacity': 0.07 }));
    o.push(circle(...C, R, { 'stroke-width': 1.8 }), spot(C, 2)); if (k >= 1) [15, 75, 45].forEach((a) => o.push(poly(T(a), a === 45 && k >= 2 ? { ...MARK, 'stroke-width': 1.6 } : { ...THIN, opacity: k >= 3 ? 0.45 : 0.9 })));
    if (k >= 2) o.push(seg([p.C[0], p.A[1]], [p.D[0], p.A[1]], { ...MARK, 'stroke-width': 3 }), seg(p.C, p.D, { ...MARK, 'stroke-width': 3 }));
    if (k >= 3) o.push(seg(p.F, p.E, DOTS), arc(p.E, 2 * R, 180, to < 0 ? to + 360 : to, { stroke: WATER, 'stroke-width': 3 }), arc(p.F, 2 * R, 0, back, { stroke: WATER, 'stroke-width': 3 }), spot(p.E), spot(p.F)); return o;
  },
  say: (n) => ['A circle is drawn, as in the Roman theatre.', 'Three squares touch it in twelve points.', 'The nearest side, AB, is the edge of the stage. The scaena stands at CD, where a parallel only touches the circle.', 'From E and from F two arcs carry the round of the orchestra on to the stage, at G and H.', 'The steps rise from the angles of the squares, and the orchestra is roomier than the Roman.'][n.k],
  table: ['Measure', 'As a part of the circle’s breadth'], rows: (n) => [['Depth of the stage', num(n.stage, 3)], ['Depth of the Roman stage', '0.25'], ['Breadth of the orchestra at the stage', num(n.wide * Math.SQRT1_2, 3)]],
  summary: { en: 'The plan is made in five steps, with the stage at the top. In the circle stand three squares. The side AB nearest the scaena gives the edge of the stage, and a parallel that touches the circle, CD, the front of the scaena. Then the compasses are set at E and at F, the ends of the breadth, and draw two flatter arcs up to G and H. So the orchestra is wider and the stage less deep than among the Romans.', 'es-MX': 'La planta se hace en cinco pasos, con la escena arriba. En el círculo hay tres cuadrados. El lado AB más cercano a la scaena da el borde del tablado, y una paralela que toca el círculo, CD, el frente de la scaena. Luego se pone el compás en E y en F, los extremos del ancho, y se trazan dos arcos más tendidos hasta G y H. Así la orquesta es más ancha y el tablado menos profundo que entre los romanos.' },
  plates: [['whole-plan', {}, 'The Greek theatre: three squares, and three centres for the orchestra.', 'El teatro griego: tres cuadrados, y tres centros para la orquesta.'], ['three-centres', { step: 3 }, 'From E and F two arcs open the orchestra toward the stage.', 'Desde E y F dos arcos abren la orquesta hacia el tablado.']],
});
//== sweating-bath
const X = 206; const FLOOR = 198; const U = 12.6;
const FIGURE = FIG({
  about: 'The round sweating bath, its hanging floor and the disc that rules its heat.',
  size: [372, 268], title: 'The sweating bath',
  sliders: [{ key: 'disc', min: 0, max: 100, at: 30, label: 'The bronze disc', tell: (v) => (v < 1 ? 'shut' : `lowered ${num(v, 0)} hundredths`) }],
  place(s) { const w = 9; return { w, h: w, open: s.disc / 100, hole: 0.9 }; },
  measure: (p) => ({ ...p }),
  claims: (p) => [['as high to the dome as it is wide', p.h, p.w]],
  draw(p) {
    const o = []; const W = p.w * U; const H = p.h * U; const y0 = FLOOR; const top = y0 - H; const r = W / 2; const a = Math.asin((p.hole * U) / r) / RAD; const lit = 1 - p.open * 0.75;
    o.push(path(`M ${X - r} ${y0} L ${X - r} ${top} A ${r} ${r} 0 0 1 ${X + r} ${top} L ${X + r} ${y0} Z`, { fill: HI, 'fill-opacity': at(0.06 + 0.28 * lit), stroke: 'none' }));
    const left = polar([X, top], 90 + a, r); const right = polar([X, top], 90 - a, r); [[-1, left], [1, right]].forEach(([d, q]) => { const out = polar([X, top], 90 - d * a, r + 11); o.push(path(`M ${at(X + d * r)} ${y0} L ${at(X + d * r)} ${at(top)} A ${at(r)} ${at(r)} 0 0 ${d > 0 ? 0 : 1} ${at(q[0])} ${at(q[1])} L ${at(out[0])} ${at(out[1])} A ${at(r + 11)} ${at(r + 11)} 0 0 ${d > 0 ? 1 : 0} ${at(X + d * (r + 11))} ${at(top)} L ${at(X + d * (r + 11))} ${y0} Z`, { ...STONE, 'fill-opacity': 0.2 })); });
    const crown = top - Math.sqrt(r * r - (p.hole * U) ** 2); const dy = crown + 5 + p.open * 34; o.push(seg([X - 9, crown - 9], [X - 9, dy], THIN), seg([X + 9, crown - 9], [X + 9, dy], THIN), box(X - p.hole * U - 3, dy, (p.hole * U + 3) * 2, 4, { fill: GOLD, 'stroke-width': 1 })); if (p.open > 0.08) [-1, 1].forEach((d) => o.push(arrow([X + d * (p.hole * U + 8), dy + 8], [X + d * 4, crown - 14 - 12 * p.open], { stroke: HI, 'stroke-width': 1 + 1.4 * p.open })));
    const f = y0 + 5; o.push(box(X - r - 11, y0, W + 22, 5, STONE)); for (let x = X - r; x <= X + r + 0.1; x += 2 * U) { for (let i = 0; i < 6; i += 1) o.push(box(x - (2 / 3) * U * 0.5, f + (i * 2 * U) / 6, (2 / 3) * U, (2 * U) / 6, { ...STONE, 'stroke-width': 0.9 })); }
    const g = f + 2 * U; o.push(poly([[36, g + 10], [X + r + 11, g], [X + r + 11, g + 8], [36, g + 18]], STONE), path(`M 52 ${g + 9} C 44 ${g - 6} 58 ${g - 10} 54 ${g - 26} C 70 ${g - 12} 76 ${g - 4} 66 ${g + 8} Z`, { fill: HI, 'fill-opacity': 0.7, stroke: 'none' }), arrow([84, g - 8], [X - r + 10, g - 10], { stroke: HI }), small(62, 258, 'the furnace'), small(X, y0 - 46, 'the sweating bath'), small(X + 26, 258, 'pillars, two feet high'), dim([X - r, y0 - 14], [X + r, y0 - 14], ''), dim([X + r - 12, y0], [X + r - 12, top], '')); return o;
  },
  say: (n) => (n.open < 0.02 ? 'The disc closes the opening, and the heat stays in.' : n.open < 0.55 ? 'The disc hangs a little below the opening, and some of the heat goes out.' : 'The disc hangs low, the opening is free, and the bath grows cooler.'),
  table: ['Part', 'Measure'], rows: () => [['Height to the dome', 'the width'], ['Pillars under the floor', '2 feet high, of 8-inch bricks'], ['Tiles on the pillars', '2 feet square'], ['Tiles on the ground', '1½ feet square']],
  summary: { en: 'A round room under a dome, cut in two. It is as high up to the dome as it is wide. In the middle of the dome is an opening with a bronze disc on chains: let down, it lets the heat out; drawn up, it keeps it in. The floor hangs on small brick pillars two feet high. The heat of the furnace runs under it, and the ground slopes toward the fire.', 'es-MX': 'Un cuarto redondo bajo una cúpula, cortado por la mitad. Hasta la cúpula es tan alto como ancho. En el centro de la cúpula hay una abertura con un disco de bronce colgado de cadenas: si se baja, deja salir el calor; si se sube, lo guarda. El piso cuelga sobre pilares de ladrillo de dos pies. El calor del horno corre debajo, y el suelo baja hacia el fuego.' },
  plates: [['half-open', {}, 'A round sweating bath: the disc under the opening rules the heat.', 'Un baño de sudor redondo: el disco bajo la abertura gobierna el calor.']],
});
//== palaestra
const FIGURE = FIG({
  about: 'The Greek palaestra with its rooms A to L.',
  size: [372, 330], title: 'The palaestra',
  selects: [{ key: 'room', values: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L'], names: ['A, recesses for talk', 'B, the young men’s hall', 'C, the bag room', 'D, the dust room', 'E, the cold washing room', 'F, the anointing room', 'G, the cold bath', 'H, the way to the furnace', 'I, the sweating bath', 'K, the Laconicum', 'L, the warm washing room'], at: 'B', label: 'Room' }],
  place() {
    const u = 0.62; const X = 93; const Y = 30; const ft = 312.5 / 300; const side = 300 * ft; const q = (x, y) => [X + x * u, Y + y * u];
    // From the north-west corner of the peristyle, in units of ft feet: a side is 300 of them. The south side is below.
    const rooms = { A: [[-58, 40, 40, 70], [-58, 170, 40, 70], [318, 40, 40, 70], [318, 170, 40, 70]], B: [[120, 356, 60, 80]], F: [[72, 356, 46, 46]], G: [[26, 356, 44, 46]], H: [[-36, 356, 60, 46]], C: [[182, 356, 46, 46]], D: [[230, 356, 44, 46]], E: [[276, 356, 60, 46]], I: [[26, 404, 80, 40]], K: [[-14, 404, 38, 40]], L: [[-14, 446, 38, 22]] };
    return { u, q, side, rooms };
  },
  measure: (p, s) => ({ room: s.room, round: 4 * p.side }),
  claims: (p) => [['the walk round it is two stadia of 125 paces of five feet', 4 * p.side, 2 * 125 * 5], ['the hall is a third longer than broad', p.rooms.B[0][3] / p.rooms.B[0][2], 4 / 3], ['the sweating bath is twice as long as broad', p.rooms.I[0][2] / p.rooms.I[0][3], 2]],
  draw(p, s) {
    const o = []; const b = (x, y, w, h, t) => box(...p.q(x, y), w * p.u, h * p.u, t);
    o.push(b(-18, -18, 336, 372, STONE), b(0, 0, 300, 300, { fill: '#fff', 'stroke-width': 1.4 }), small(...p.q(150, 150), 'the open court'), small(...p.q(150, 172), '312½ feet a side')); const dot = (x, y) => circle(...p.q(x, y), 1.5, { fill: 'currentColor', stroke: 'none' });
    for (let i = 0; i <= 20; i += 1) o.push(dot(i * 15, 0), dot(0, i * 15), dot(300, i * 15), dot(i * 15, 300), dot(i * 15, 327));
    Object.entries(p.rooms).forEach(([k, list]) => list.forEach(([x, y, w, h]) => { const hot = s.room === k; const c = p.q(x + w / 2, y + h / 2); o.push(b(x, y, w, h, { 'stroke-width': 1.6, fill: hot ? HI : '#fff', 'fill-opacity': hot ? 0.3 : 1 })); if (k === 'K') o.push(circle(...c, (h / 2) * p.u - 2, THIN)); o.push(letter(c[0], c[1] + 5, k, { 'font-size': h < 30 ? 13 : 17 })); }));
    o.push(small(186, 13, 'north'), small(...add(p.q(240, 452), [20, 6]), 'south: a double colonnade')); return o;
  },
  say: (n) => ({ A: 'In three colonnades there are recesses with seats, where philosophers and others may sit and talk.', B: 'The young men’s hall is in the middle of the double colonnade, a third longer than it is broad.', C: 'At the right of the hall is the bag room.', D: 'Next to it is the dust room.', E: 'At the corner is the cold washing room, called loutron by the Greeks.', F: 'At the left of the hall is the anointing room.', G: 'Next to it is the cold bath room.', H: 'A passage at the corner leads to the furnace room.', I: 'Farther in is the vaulted sweating bath, twice as long as it is broad.', K: 'At one end of it is a round Laconicum.', L: 'Opposite the Laconicum is the warm washing room.' })[n.room],
  table: ['Letter', 'Room'], rows: () => [['A', 'Recesses with seats'], ['B', 'Young men’s hall'], ['C', 'Bag room'], ['D', 'Dust room'], ['E', 'Cold washing room'], ['F', 'Anointing room'], ['G', 'Cold bath'], ['H', 'Passage to the furnace'], ['I', 'Sweating bath'], ['K', 'Laconicum'], ['L', 'Warm washing room']],
  summary: { en: 'The plan of a palaestra with north on top. Four colonnades stand round a square court. The walk round it is two stadia, or twelve hundred and fifty feet. Three have recesses A with seats. The one on the south is double, against driving rain, and behind it lie the rooms: the young men’s hall B in the middle, C, D and E to the right, F, G and H to the left, and the hot rooms I, K and L behind these. Right and left are those of the page. The sizes of the rooms are ours, but for the proportions that he gives.', 'es-MX': 'La planta de una palestra con el norte arriba. Cuatro pórticos rodean un patio cuadrado. La vuelta mide dos estadios, es decir, mil doscientos cincuenta pies. Tres tienen nichos A con asientos. El del sur es doble, contra la lluvia con viento, y detrás están los cuartos: la sala de los jóvenes B en medio, C, D y E a la derecha, F, G y H a la izquierda, y detrás de éstos los cuartos calientes I, K y L. Derecha e izquierda son las de la página. Los tamaños de los cuartos son nuestros, salvo las proporciones que él da.' },
  plates: [['plan', {}, 'The palaestra: a court of colonnades, with the rooms behind the southern one.', 'La palestra: un patio de pórticos, con los cuartos detrás del pórtico sur.']],
});
//== a-block-into-the-sea
const FIGURE = FIG({
  about: 'How a block of concrete is built on sand and dropped into a rough sea.',
  size: [372, 230], title: 'A block let fall into the sea',
  steps: { max: 4, everyMs: 1900 },
  place(s) { return { k: Math.round(s.step), level: 86, x: 150, edge: 258 }; },
  measure: (p) => ({ k: p.k }),
  claims: (p) => [['less than half of the platform is level', (p.x - 20) / (p.edge + 20 - 20) < 0.6 ? 1 : 0, 1]],
  draw(p) {
    const o = []; const k = p.k; const L = p.level; const sea = 148; const bed = 206;
    const ground = [[4, L], [p.x, L], [p.edge, 168], [p.edge + 14, 176], [p.edge + 14, bed], [368, bed], [368, 226], [4, 226]];
    o.push(path(`M ${p.edge - 26} ${sea} ${Array.from({ length: 7 }, (_, i) => `q 10 ${i % 2 ? 6 : -6} 20 0`).join(' ')} L 368 ${sea} L 368 ${bed} L ${p.edge} ${bed} Z`, { fill: WATER, 'fill-opacity': 0.22, stroke: WATER, 'stroke-width': 1.4 }), poly(ground, { ...STONE, fill: '#e9e6e1', 'fill-opacity': 1 }));
    const sand = [[p.x, L], [p.edge + 3, L], [p.edge + 3, 169], [p.edge, 168]]; if (k >= 1 && k < 4) o.push(poly(sand, { fill: GOLD, 'fill-opacity': 0.3, stroke: 'none' }), Array.from({ length: 26 }, (_, i) => circle(p.x + 34 + ((i * 37) % 68), L + 8 + ((i * 23) % 44) * ((((i * 37) % 68) + 34) / 108), 1, { fill: GOLD, stroke: 'none' })));
    if (k >= 1 && k < 3) o.push(box(p.edge + 3, L, 11, 90, { ...STONE, fill: '#fff', 'fill-opacity': 1 })); if (k === 3) o.push(box(p.edge + 3, L, 11, 90, { ...DOTS, stroke: HI }), arrow([330, 132], [p.edge + 18, 126], { stroke: WATER }), arrow([330, 158], [p.edge + 18, 152], { stroke: WATER }));
    const B = [[172, L - 46], [252, L - 46], [252, L], [172, L]]; const turn = (q, c, a) => { const [x, y] = sub(q, c); const t = a * RAD; return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)]; };
    if (k === 2 || k === 3) o.push(poly(B, { ...DARK, 'fill-opacity': 0.45, stroke: 'currentColor' })); if (k === 4) { const c = [212, L - 23]; const m = [322, bed - 24]; o.push(poly(B.map((q) => add(turn(q, c, 4), sub(m, c))), { ...DARK, 'fill-opacity': 0.45, stroke: 'currentColor' }), path(`M 214 48 Q 292 40 318 128`, { ...DOTS, stroke: HI }), poly([[313, 122], [324, 122], [319, 134]], { fill: HI, stroke: 'none' })); }
    o.push(small(76, L + 26, 'the platform'), small(349, sea - 26, 'the sea')); return o;
  },
  say: (n) => ['A strong platform is level for less than half its length and then slopes down to the water.', 'A thin wall is built at the water’s edge, and the space behind it is filled with sand.', 'On the level top a block of concrete is built, and left for two months to dry.', 'The wall is cut away, and the waves wash out the sand.', 'The block falls into the sea. Block after block carries the work out from the shore.'][n.k],
  table: ['Step', 'What is done'], rows: () => [['1', 'Platform, level and then sloping'], ['2', 'Wall a foot and a half thick, and sand behind it'], ['3', 'Block on top, two months to dry'], ['4', 'Wall cut away'], ['5', 'The block falls']],
  summary: { en: 'Five steps, seen from the side. At the shore a platform slopes to the water. A thin wall is set at its edge and the hollow filled with sand up to the level. A block of concrete is built upon the sand and dries for two months. The wall is then cut away, the waves carry off the sand, and the block falls into the sea.', 'es-MX': 'Cinco pasos, vistos de lado. En la orilla una plataforma baja hacia el agua. En su borde se pone un muro delgado y el hueco se llena de arena hasta el nivel. Sobre la arena se construye un bloque de concreto, que se seca durante dos meses. Luego se corta el muro, las olas se llevan la arena y el bloque cae al mar.' },
  plates: [['the-fall', {}, 'The sand is washed out, and the block falls into the sea.', 'La arena se va con las olas, y el bloque cae al mar.'], ['on-the-sand', { step: 2 }, 'The block is built on sand held by a thin wall, and dries for two months.', 'El bloque se construye sobre arena sujeta por un muro delgado, y se seca dos meses.']],
});
