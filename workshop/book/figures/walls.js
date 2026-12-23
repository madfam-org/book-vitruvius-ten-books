// Books I and II: the winds, the walls of a city, bricks and the kinds of wall.
//== eight-winds
const A = [186, 176]; const R = 112;
const WINDS = ['Auster', 'Africus', 'Favonius', 'Caurus', 'Septentrio', 'Aquilo', 'Solanus', 'Eurus'];
const STEP = ['A gnomon at A casts the shadow AB in the morning. AB is the radius of a circle.', 'In the afternoon the shadow is as long again, and touches the circle at C.', 'Equal arcs from B and C cross at D. The line DA gives E, the south, and F, the north.', 'A sixteenth part of the circle on each side of E and F gives G, H and I, K.', 'Each side that remains is divided into three equal parts: L and M, N and O.', 'The eight winds have equal parts, and the streets follow the lines between them.'];
const FIGURE = FIG({
  about: 'How the quarters of the eight winds are found from the shadow of a gnomon.',
  size: [372, 340], title: 'The quarters of the eight winds',
  steps: { max: 5, at: 5, everyMs: 1700 },
  sliders: [{ key: 'hour', min: 24, max: 60, at: 40, label: 'Direction of the morning shadow', tell: (v) => `${v} degrees west of north` }],
  place(s) {
    const k = Math.round(s.step); const on = (a) => polar(A, a, R); const p = { A, B: on(90 + s.hour), k };
    if (k >= 1) p.C = on(90 - s.hour);
    if (k >= 2) { const half = far(p.B, p.C) / 2; p.D = [A[0], p.B[1] - Math.sqrt((half * 1.25) ** 2 - half ** 2)]; p.E = on(270); p.F = on(90); }
    if (k >= 3) Object.assign(p, { G: on(292.5), H: on(247.5), I: on(67.5), K: on(112.5) });
    if (k >= 4) Object.assign(p, { L: on(22.5), M: on(-22.5), N: on(202.5), O: on(157.5) });
    return p;
  },
  put: { A: [12, -7], B: 'nw', C: 'ne', D: [13, 0], E: 's', F: [-11, -8], G: 'se', H: 'sw', I: [15, -8], K: [-14, -8], L: 'e', M: 'e', N: 'w', O: 'w' },
  measure: (p, s) => ({ k: p.k, shadow: s.hour }),
  claims: (p) => [
    p.C && ['the two shadows are equal', far(A, p.B), far(A, p.C)],
    p.D && ['D is as far from B as from C', far(p.D, p.B), far(p.D, p.C)], p.D && ['DA cuts the angle of the shadows in half', far(p.F, p.B), far(p.F, p.C)],
    p.G && ['EG is a sixteenth part of the circle', far(p.E, p.G), 2 * R * Math.sin(Math.PI / 16)], p.G && ['G, A and K are in one line', outer(sub(p.G, A), sub(p.K, A)), 0, 1e-6],
    ...(p.L ? [[p.G, p.M], [p.M, p.L], [p.L, p.I], [p.I, p.K], [p.K, p.O], [p.O, p.N], [p.N, p.H], [p.H, p.G]].map(([a, b], i) => [`part ${i} is an eighth`, far(a, b), 2 * R * Math.sin(Math.PI / 8)]) : []),
  ].filter(Boolean),
  draw(p) {
    const o = [circle(...A, R, { 'stroke-width': 1.5 }), seg(A, p.B, p.k < 2 ? BOLD : THIN), spot(A, 4)];
    if (p.C) o.push(seg(A, p.C, p.k < 2 ? BOLD : THIN), spot(p.C));
    if (p.D) { const r = far(p.B, p.D); [p.B, p.C].forEach((c) => { const a = course(sub(p.D, c)); o.push(arc(c, r, a - 12, a + 12, THIN)); }); o.push(seg(p.D, p.E, p.k === 2 ? { ...MARK } : DOTS), spot(p.D)); }
    if (p.G) o.push(seg(p.G, p.K, p.k === 3 ? MARK : {}), seg(p.H, p.I, p.k === 3 ? MARK : {}));
    if (p.L) o.push(seg(p.M, p.O, p.k === 4 ? MARK : {}), seg(p.L, p.N, p.k === 4 ? MARK : {}));
    if (p.k === 5) WINDS.forEach((w, i) => { const a = 270 - i * 45; const q = polar(A, a, R * 0.7); o.push(small(q[0], q[1] + 4 + (i % 4 ? 0 : i ? -4 : 4), w)); });
    o.push(spot(p.B)); return o;
  },
  say: (n) => STEP[n.k],
  table: ['Wind', 'Blows from', 'Between the letters'],
  rows: () => [['Auster', 'South', 'G and H'], ['Africus', 'Southwest', 'H and N'], ['Favonius', 'West', 'N and O'], ['Caurus', 'Northwest', 'O and K'], ['Septentrio', 'North', 'K and I'], ['Aquilo', 'Northeast', 'I and L'], ['Solanus', 'East', 'L and M'], ['Eurus', 'Southeast', 'M and G']],
  summary: { en: 'North is above. An upright rod, the gnomon, stands at A. In the morning its shadow ends at B, and AB is the radius of a circle. In the afternoon the shadow touches the same circle at C. Equal arcs from B and C cross at D, and the line from D through A gives F, the north, and E, the south. G and H are set off at a sixteenth part of the circle on both sides of E, and I and K on both sides of F. What remains on each side is divided into three. The circle then has eight equal parts, one for each wind.', 'es-MX': 'El norte está arriba. Una varilla vertical, el gnomon, está en A. Por la mañana su sombra termina en B, y AB es el radio de un círculo. Por la tarde la sombra toca el mismo círculo en C. Arcos iguales trazados desde B y C se cortan en D, y la línea de D por A da F, el norte, y E, el sur. G y H se marcan a una dieciseisava parte del círculo a ambos lados de E, y I y K a ambos lados de F. Lo que queda de cada lado se divide en tres. El círculo tiene entonces ocho partes iguales, una para cada viento.' },
  plates: [['the-eight-quarters', {}, 'The finished figure: eight equal parts, and a wind in each.', 'La figura terminada: ocho partes iguales, y un viento en cada una.'], ['the-two-shadows', { step: 1 }, 'The two shadows AB and AC are equal. The line that halves the angle between them points to the north.', 'Las dos sombras, AB y AC, son iguales. La línea que divide en dos su ángulo apunta al norte.'], ['north-and-south', { step: 2 }, 'The arcs from B and C cross at D. DA gives the north at F and the south at E.', 'Los arcos desde B y C se cortan en D. DA da el norte en F y el sur en E.'], ['the-sixteenth-parts', { step: 3 }, 'G, H, I and K stand at a sixteenth part of the circle from E and F.', 'G, H, I y K están a una dieciseisava parte del círculo de E y F.']],
});
//== streets-and-winds
const C = [150, 150]; const R = 128; const NAME = ['Septentrio', 'Aquilo', 'Solanus', 'Eurus', 'Auster', 'Africus', 'Favonius', 'Caurus'];
const FIGURE = FIG({
  about: 'Streets turned toward a wind and streets turned between two winds.',
  size: [300, 306], title: 'Streets and winds',
  selects: [{ key: 'wind', values: NAME.map((n) => n.toLowerCase()), names: NAME, at: 'septentrio', label: 'Wind' }],
  sliders: [{ key: 'turn', min: 0, max: 45, step: 0.5, at: 22.5, label: 'Streets turned from the north', tell: (v) => `${num(v, 1)} degrees` }],
  place(s) { const i = NAME.findIndex((n) => n.toLowerCase() === s.wind); const from = 90 - i * 45; const t = 90 - s.turn; const off = [0, 90].map((q) => { const d = Math.abs((((from - t - q) % 180) + 180) % 180); return Math.min(d, 180 - d); }); return { i, from, t, off: Math.min(...off) }; },
  measure: (p) => ({ name: NAME[p.i], off: p.off, down: Math.cos(p.off * RAD) }),
  claims: (p, s, n) => [['no street lies more than 45 degrees from a wind', Math.max(p.off, 45), 45], s.turn === 22.5 && ['between two winds every street is 22½ degrees from its nearest wind', p.off, 22.5]].filter(Boolean),
  draw(p) {
    const o = []; const u = toward(p.t); const v = toward(p.t - 90); const w = 40; const g = 12;
    for (let i = -4; i < 4; i += 1) for (let j = -4; j < 4; j += 1) { const c = add(add(C, u, i * w + g / 2), v, j * w + g / 2); const q = [c, add(c, u, w - g), add(add(c, u, w - g), v, w - g), add(c, v, w - g)]; if (q.every((z) => far(z, C) < R - 6)) o.push(poly(q, STONE)); }
    o.push(circle(...C, R, { 'stroke-width': 3 }));
    const d = toward(p.from + 180); const n = [-d[1], d[0]]; const open = p.off < 12;
    [-1, 0, 1].forEach((k) => { const a = add(add(C, d, -R - 16), n, k * 26); const b = add(a, d, open && k === 0 ? 2 * R - 10 : 46); o.push(arrow(add(a, d, 4), b, { stroke: WATER, 'stroke-width': open && k === 0 ? 3 : 2 })); });
    const q = polar(C, 90, R + 12); o.push(small(q[0], q[1] + 2, 'N')); return o;
  },
  say: (n) => (n.off < 12 ? `${n.name} blows straight along a street, for the whole width of the town.` : `${n.name} meets every street at ${deg(n.off)} or more, and breaks on the corners of the blocks.`),
  table: ['Wind', 'Angle with the nearest street', 'Part of its speed along the street'],
  rows: (n) => [[n.name, deg(n.off), num(n.down)]],
  summary: { en: 'A round town, with north above. Its blocks of houses are divided by two sets of streets at right angles. An arrow shows one of the eight winds. When the streets point to the north, a wind blows straight down them. When they are turned by 22½ degrees, to the line between the quarters of two winds, every wind strikes the corners of the blocks and is broken.', 'es-MX': 'Una ciudad redonda, con el norte arriba. Sus manzanas están divididas por dos series de calles en ángulo recto. Una flecha muestra uno de los ocho vientos. Cuando las calles apuntan al norte, el viento sopla de lleno por ellas. Cuando se giran 22½ grados, hasta la línea entre los cuartos de dos vientos, todo viento da contra las esquinas de las manzanas y se rompe.' },
  plates: [['between-two-winds', {}, 'Streets on the line between two winds: the wind breaks on the corners.', 'Calles en la línea entre dos vientos: el viento se rompe en las esquinas.'], ['full-in-the-wind', { turn: 0 }, 'Streets that point to the north: Septentrio blows down their whole length.', 'Calles que apuntan al norte: Septentrio sopla por todo su largo.']],
});
//== towers-of-the-wall
const Y = 118; const SHOT = 86;
const FIGURE = FIG({
  about: 'Towers that stand out from a wall, at less than a bowshot from each other.',
  size: [376, 262], title: 'The towers of a city wall',
  sliders: [{ key: 'gap', min: 0.5, max: 1.6, step: 0.05, at: 0.9, label: 'From tower to tower', tell: (v) => `${num(v)} of a bowshot` }],
  checks: [{ key: 'road', at: true, label: 'The road to the gate' }],
  place(s) { const w = s.gap * SHOT; const xs = [-2, -1, 0, 1, 2].map((i) => 188 + i * w).filter((x) => x > 16 && x < 360); return { xs, w, mid: 188 + w / 2 }; },
  measure: (p, s) => ({ gap: s.gap, both: s.gap <= 1, foot: Math.max(0, 1 - s.gap) }),
  claims: (p, s, n) => [['a tower reaches the foot of its neighbour only when they are within a bowshot', n.both, p.w <= SHOT + 1e-9]],
  draw(p, s) {
    const o = [];
    p.xs.forEach((x) => o.push(path(`M ${at(x - SHOT)} ${Y + 8} A ${SHOT} ${SHOT} 0 0 0 ${at(x + SHOT)} ${Y + 8} Z`, { fill: HI, 'fill-opacity': 0.1, stroke: HI, 'stroke-width': 0.8, 'stroke-dasharray': '3 4' })));
    o.push(box(-4, Y - 22, 384, 22, { ...STONE, 'fill-opacity': 0.16 }));
    p.xs.forEach((x) => { o.push(box(x - 13, Y - 23, 26, 24, { fill: 'currentColor', 'fill-opacity': 0.02, stroke: 'none' }), circle(x, Y + 2, 15, { ...STONE, fill: 'currentColor', 'fill-opacity': 0.24 }), line(x - 13, Y - 22, x - 13, Y - 10, {}), line(x + 13, Y - 22, x + 13, Y - 10, {}), [-6, 0, 6].map((d) => line(x - 11, Y - 14 + d, x + 11, Y - 14 + d, { 'stroke-width': 0.7 })).join('')); });
    if (s.road) { const g = p.mid; o.push(box(g - 7, Y - 24, 14, 26, { fill: 'currentColor', 'fill-opacity': 0.5, stroke: 'none' }), trace([[366, 250], [330, 214], [g + 96, Y + 44], [g + 20, Y + 24], [g, Y + 4]], { 'stroke-width': 9, opacity: 0.16, 'stroke-linejoin': 'round' }), arrow([g + 74, Y + 38], [g + 30, Y + 27])); }
    o.push(small(188, 26, 'the town'), small(110, 246, 'the enemy')); return o;
  },
  say: (n) => (n.both ? `At ${num(n.gap)} of a bowshot, whoever attacks one tower is within shot of the towers at his right and left.` : `At ${num(n.gap)} bowshots, the next towers cannot reach an attacker at the foot of a tower.`),
  table: ['Measure', 'In bowshots'], rows: (n) => [['From tower to tower', num(n.gap)], ['Reach of a tower beyond the next', num(n.foot)]],
  summary: { en: 'A city wall seen from above, with the town behind it and the enemy in front. Round towers stand out from the wall. A dotted half circle round each one shows how far its missiles carry. When the towers are less than a bowshot apart, each is covered by its neighbours. Behind each tower the wall is broken off, and only loose planks lead across. The road comes to the gate from the right to the left, so that the side without a shield is next to the wall.', 'es-MX': 'La muralla de una ciudad vista desde arriba, con la ciudad detrás y el enemigo delante. Torres redondas sobresalen de la muralla. Un medio círculo punteado alrededor de cada una muestra hasta dónde llegan sus proyectiles. Cuando las torres están a menos de un tiro de flecha, cada una queda cubierta por sus vecinas. Detrás de cada torre la muralla se interrumpe, y sólo la cruzan tablones sueltos. El camino llega a la puerta de derecha a izquierda, para que el costado sin escudo quede junto a la muralla.' },
  plates: [['within-a-bowshot', {}, 'Each tower covers the foot of its neighbours.', 'Cada torre cubre el pie de sus vecinas.'], ['too-far-apart', { gap: 1.5, road: false }, 'Towers too far apart: at the foot of each one an attacker is safe from the others.', 'Torres demasiado separadas: al pie de cada una el atacante está a salvo de las demás.']],
});
//== brick-bond
const FIGURE = FIG({
  about: 'How courses of whole bricks and of half-bricks cross each other in a wall.',
  size: [372, 246], title: 'The bond of a brick wall',
  selects: [{ key: 'kind', values: ['tetradoron', 'pentadoron'], names: ['tetradoron, 4 palms', 'pentadoron, 5 palms'], at: 'tetradoron', label: 'Brick' }],
  sliders: [{ key: 'courses', min: 1, max: 6, at: 4, label: 'Courses laid', tell: (v) => String(Math.round(v)) }],
  place(s) { const n = Math.round(s.courses); const palms = s.kind === 'tetradoron' ? 4 : 5; const w = palms * 15; return { n, palms, w }; },
  measure: (p) => ({ n: p.n, palms: p.palms, thick: p.palms * 1.5 }),
  claims: (p, s, n) => [['a whole brick and a half make the thickness', p.palms + p.palms / 2, n.thick]],
  draw(p) {
    const o = []; const h = 24; const y0 = 214; const x0 = 14; const L = p.w * 4; const dep = [0.5, -0.42]; const T = p.w * 1.5; const pt = (x, y, z) => [x0 + x + z * dep[0], y0 - y + z * dep[1]];
    for (let c = 0; c < p.n; c += 1) {
      const wholeFront = c % 2 === 0; const y = c * h; const start = wholeFront ? 0 : -p.w / 2;
      for (let x = start; x < L - 1; x += p.w) { const a = Math.max(0, x); const b = Math.min(L, x + p.w); o.push(poly([pt(a, y, 0), pt(b, y, 0), pt(b, y + h, 0), pt(a, y + h, 0)], { ...STONE, fill: wholeFront ? HI : 'currentColor', 'fill-opacity': wholeFront ? 0.2 : 0.06 })); }
      const cut = wholeFront ? p.w : p.w / 2;
      [[0, cut, wholeFront], [cut, T, !wholeFront]].forEach(([a, b, f]) => o.push(poly([pt(L, y, a), pt(L, y, b), pt(L, y + h, b), pt(L, y + h, a)], { ...STONE, fill: f ? HI : 'currentColor', 'fill-opacity': f ? 0.28 : 0.12 })));
      if (c === p.n - 1) { [[0, cut, wholeFront], [cut, T, !wholeFront]].forEach(([a, b, f]) => { const s0 = f ? 0 : -p.w / 2; for (let x = s0; x < L - 1; x += p.w) { const q = Math.max(0, x); const r = Math.min(L, x + p.w); o.push(poly([pt(q, y + h, a), pt(r, y + h, a), pt(r, y + h, b), pt(q, y + h, b)], { ...STONE, fill: f ? HI : 'currentColor', 'fill-opacity': f ? 0.12 : 0.03 })); } }); }
    }
    o.push(small(x0 + L / 2, y0 + 20, `the course on the face has ${p.n % 2 ? 'whole bricks' : 'half-bricks'}`)); return o;
  },
  say: (n) => `${n.n} ${n.n === 1 ? 'course' : 'courses'}. A course of whole bricks on one face has half-bricks behind it, and the next course is the other way round.`,
  table: ['Measure', 'Palms'], rows: (n) => [['Side of the brick', String(n.palms)], ['Breadth of the half-brick', num(n.palms / 2)], ['Thickness of the wall', num(n.thick)]],
  summary: { en: 'A piece of wall built of square bricks and half-bricks. In one course the whole bricks, tinted red, are on the near face and the half-bricks behind them. In the next course it is the other way round. The joints of each course fall on the middle of the bricks below, and the joint inside the wall changes its place from course to course, so the two faces are bound together.', 'es-MX': 'Un trozo de muro hecho de ladrillos cuadrados y medios ladrillos. En una hilada los ladrillos enteros, teñidos de rojo, están en la cara de este lado y los medios detrás. En la siguiente es al revés. Las juntas de cada hilada caen a la mitad de los ladrillos de abajo, y la junta interior cambia de lugar de una hilada a otra, de modo que las dos caras quedan trabadas.' },
  plates: [['four-courses', {}, 'Four courses: whole bricks and half-bricks change places from one to the next.', 'Cuatro hiladas: los ladrillos enteros y los medios cambian de lugar de una a otra.']],
});
//== kinds-of-wall
const KIND = { incertum: ['opus incertum', 'Rubble of every shape, in rough courses that overlap. Not beautiful, but strong.'], reticulatum: ['opus reticulatum', 'Small squares set on their corners. It looks better, and its joints invite a crack.'], isodomum: ['isodomum', 'All the courses are of the same height, and every joint is broken.'], pseudisodomum: ['pseudisodomum', 'The courses are of unequal heights, but level, and the joints are broken.'], emplecton: ['emplecton', 'Two faces with a filling. The Greeks bind it with single stones right through the wall.'] };
const X0 = 20; const Y0 = 22; const W = 214; const H = 176;
/** A pattern that is always the same. */
const dice = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const FIGURE = FIG({
  about: 'Five ways of building a wall: the face, and the wall cut across.',
  size: [372, 230], title: 'Kinds of wall',
  selects: [{ key: 'kind', values: Object.keys(KIND), names: Object.values(KIND).map((k) => k[0]), at: 'reticulatum', label: 'Wall' }],
  checks: [{ key: 'line', at: false, label: 'The easiest way for a crack' }],
  place(s) {
    const cells = []; let crack = []; let cut = [];
    const rows = { isodomum: Array(6).fill(H / 6), pseudisodomum: [40, 20, 36, 18, 42, 20], emplecton: Array(6).fill(H / 6) }[s.kind];
    if (rows) { let y = Y0 + H; rows.forEach((h, r) => { const w = s.kind === 'emplecton' ? 38 : 50; y -= h; for (let x = X0 - (r % 2 ? w / 2 : 0); x < X0 + W; x += w) cells.push([[Math.max(X0, x), y], [Math.min(X0 + W, x + w), y], [Math.min(X0 + W, x + w), y + h], [Math.max(X0, x), y + h]]); crack.push([X0 + 100 + (r % 2 ? 25 : 0), y + h], [X0 + 100 + (r % 2 ? 25 : 0), y]); cut.push([y, h, r]); }); }
    if (s.kind === 'reticulatum') { const d = 22; for (let i = -1; i < W / d + 1; i += 1) for (let j = 0; j < (2 * H) / d + 1; j += 1) { const c = [X0 + i * d + (j % 2 ? d / 2 : 0), Y0 + (j * d) / 2]; cells.push([[c[0], c[1] - d / 2], [c[0] + d / 2, c[1]], [c[0], c[1] + d / 2], [c[0] - d / 2, c[1]]]); } crack = [[X0 + 22 * 5 - 11 * 5, Y0 + H], [X0 + 22 * 5 - 11 * 5 + 176, Y0]].map((q) => [Math.min(q[0], X0 + W), q[1]]); }
    if (s.kind === 'incertum') { const n = 9; const g = (i, j) => [X0 + (i * W) / n + (i > 0 && i < n ? (dice(i * 9 + j) - 0.5) * 15 + (j % 2 ? 6 : -6) : 0), Y0 + (j * H) / 8 + (j > 0 && j < 8 ? (dice(i + j * 31) - 0.5) * 13 : 0)]; for (let i = 0; i < n; i += 1) for (let j = 0; j < 8; j += 1) cells.push([g(i, j), g(i + 1, j), g(i + 1, j + 1), g(i, j + 1)]); crack = Array.from({ length: 9 }, (_, j) => g(4, 8 - j)); }
    return { cells, crack, cut };
  },
  measure(p, s) { const L = p.crack.slice(1).reduce((n, q, i) => n + far(q, p.crack[i]), 0); const turns = p.crack.slice(2).filter((q, i) => Math.abs(outer(sub(p.crack[i + 1], p.crack[i]), sub(q, p.crack[i + 1]))) > 1).length; return { kind: s.kind, L: L / H, turns }; },
  claims: (p, s, n) => [s.kind === 'reticulatum' && ['the joints of the network run straight from top to bottom', n.turns, 0], s.kind !== 'reticulatum' && ['in the others a crack must turn', Math.min(n.turns, 5), 5]].filter(Boolean),
  draw(p, s) {
    const clip = (q) => q.map(([x, y]) => [clamp(x, X0, X0 + W), clamp(y, Y0, Y0 + H)]); const o = p.cells.map((c) => { const q = clip(c); return area(...q) > 2 ? poly(q, { ...STONE, 'stroke-width': 1.1 }) : ''; });
    o.push(box(X0, Y0, W, H, { 'stroke-width': 1.8 }));
    const x = 262; const w = 86;
    if (s.kind === 'isodomum' || s.kind === 'pseudisodomum') p.cut.forEach(([y, h, r]) => { const c = r % 2 ? [0, 0.62, 1] : [0, 0.38, 1]; [0, 1].forEach((i) => o.push(box(x + c[i] * w, y, (c[i + 1] - c[i]) * w, h, STONE))); });
    else if (s.kind === 'emplecton') p.cut.forEach(([y, h, r]) => { if (r % 3 === 1) o.push(box(x, y, w, h, { ...STONE, stroke: HI, 'stroke-width': 1.8 })); else [0, 1, 2].forEach((i) => o.push(box(x + (i * w) / 3, y, w / 3, h, STONE))); });
    else { const f = s.kind === 'reticulatum' ? 22 : 24; o.push(box(x, Y0, w, H, { fill: 'currentColor', 'fill-opacity': 0.04 })); for (let j = 0; j < 8; j += 1) { const y = Y0 + j * 22; [[x, 1], [x + w, -1]].forEach(([e, d]) => o.push(poly([[e, y], [e + d * f, y + 8], [e + d * f, y + 14], [e, y + 22]], STONE))); } for (let i = 0; i < 40; i += 1) o.push(circle(x + 28 + dice(i) * 30, Y0 + 8 + dice(i + 50) * (H - 16), 1.6 + dice(i + 90) * 2.2, { 'stroke-width': 0.8 })); }
    o.push(small(X0 + W / 2, Y0 + H + 20, 'the face'), small(x + w / 2, Y0 + H + 20, 'cut across'));
    if (s.line) o.push(trace(p.crack, { ...MARK, 'stroke-width': 3 })); return o;
  },
  say: (n) => KIND[n.kind][1],
  table: ['Wall', 'Way of a crack through the joints'], rows: (n) => [[KIND[n.kind][0], n.turns ? `turns ${n.turns} times` : 'one straight line']],
  summary: { en: 'At the left is the face of a wall, and at the right the same wall cut across. In opus reticulatum the squares stand on their corners and form a net: their joints are straight lines from the top to the bottom. In opus incertum stones of every shape overlap. The two Greek walls have level courses, equal or unequal, and the joints never fall one over another. In the emplecton some stones, drawn in red, go right through the wall.', 'es-MX': 'A la izquierda está la cara de un muro, y a la derecha el mismo muro cortado de través. En el opus reticulatum los cuadros se apoyan en una esquina y forman una red: sus juntas son líneas rectas de arriba abajo. En el opus incertum se traslapan piedras de toda forma. Los dos muros griegos tienen hiladas a nivel, iguales o desiguales, y las juntas nunca caen una sobre otra. En el emplecton algunas piedras, dibujadas en rojo, atraviesan todo el muro.' },
  plates: [['the-net', { line: true }, 'Opus reticulatum. Its joints lie in straight lines, and a crack follows them.', 'Opus reticulatum. Sus juntas están en líneas rectas, y una grieta las sigue.'], ['the-rubble', { kind: 'incertum' }, 'Opus incertum: rubble that overlaps.', 'Opus incertum: piedra irregular que se traslapa.'], ['equal-courses', { kind: 'isodomum' }, 'Isodomum: all the courses have the same height.', 'Isódomo: todas las hiladas tienen la misma altura.'], ['unequal-courses', { kind: 'pseudisodomum' }, 'Pseudisodomum: the courses have unequal heights.', 'Pseudisódomo: las hiladas tienen alturas desiguales.'], ['stones-right-through', { kind: 'emplecton' }, 'Emplecton in the Greek manner, with stones that go right through.', 'Emplecton a la manera griega, con piedras que atraviesan el muro.']],
});
