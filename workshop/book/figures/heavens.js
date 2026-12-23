//== doubling-the-square
const X = 70; const Y = 252; const U = 11;
const FIGURE = FIG({
  about: 'A square of ten feet, and the square on its diagonal, which is twice as large.',
  size: [372, 276], title: 'To double a square',
  steps: { max: 3, everyMs: 1500 },
  place(s) { const q = (x, y) => [X + x * U, Y - y * U]; return { q, k: Math.round(s.step), a: q(0, 0), b: q(10, 0), c: q(10, 10), d: q(0, 10), e: q(20, 10), f: q(10, 20) }; },
  measure: (p) => ({ k: p.k }),
  claims: (p) => [['the diagonal makes two halves of fifty feet', area(p.a, p.b, p.c) / U ** 2, 50], ['the square on the diagonal is doubled', area(p.d, p.b, p.e, p.f) / U ** 2, 200], ['fourteen is too little', 14 ** 2, 196], ['fifteen is too much', 15 ** 2, 225]],
  draw(p) {
    const o = []; const tri = (a, b, c, hot) => poly([a, b, c], { fill: hot ? HI : 'currentColor', 'fill-opacity': hot ? 0.22 : 0.08, stroke: 'none' });
    if (p.k >= 1) o.push(tri(p.d, p.b, p.c, 1), tri(p.a, p.b, p.d)); if (p.k >= 3) o.push(tri(p.c, p.b, p.e, 1), tri(p.c, p.e, p.f, 1), tri(p.c, p.f, p.d, 1)); o.push(poly([p.a, p.b, p.c, p.d], { fill: p.k ? 'none' : 'currentColor', 'fill-opacity': 0.08, 'stroke-width': 2 }));
    if (p.k >= 1) o.push(seg(p.d, p.b, { ...MARK, 'stroke-width': 3 })); if (p.k >= 2) o.push(poly([p.d, p.b, p.e, p.f], { ...MARK })); if (p.k >= 3) o.push(seg(p.c, p.e, DOTS), seg(p.c, p.f, DOTS));
    if (p.k >= 1) { const c = (a, b, d) => [(a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3 + 4]; const list = [[p.a, p.b, p.d], [p.b, p.c, p.d]]; if (p.k >= 3) list.push([p.c, p.b, p.e], [p.c, p.e, p.f], [p.c, p.f, p.d]); list.forEach((t) => o.push(small(...c(...t), '50'))); } else o.push(small(...add(mix(p.a, p.c, 0.5), [0, 4]), '100'));
    o.push(dim(add(p.a, [0, 12]), add(p.b, [0, 12]), ''), small(X + 14.4 * U, 268, 'ten feet')); return o;
  },
  say: (n) => ['A square of ten feet holds a hundred. A side of fourteen gives 196, a side of fifteen 225: no number gives two hundred.', 'The diagonal divides the square into two triangles of fifty feet.', 'On the diagonal another square is drawn.', 'It holds four such triangles, two hundred feet: twice the first.'][n.k],
  table: ['Side in feet', 'Square feet'], rows: () => [['10', '100'], ['14', '196'], ['the diagonal of 10', '200'], ['15', '225']],
  summary: { en: 'Below stands a square of ten feet by ten. Its diagonal, in red, cuts it into two triangles of fifty square feet each. On the diagonal another square is drawn. Four triangles like the first fill it, so it has two hundred square feet. No whole number of feet gives the side of that square, and no fraction either.', 'es-MX': 'Abajo hay un cuadrado de diez pies por diez. Su diagonal, en rojo, lo corta en dos triángulos de cincuenta pies cuadrados cada uno. Sobre la diagonal se traza otro cuadrado. Lo llenan cuatro triángulos como el primero, así que tiene doscientos pies cuadrados. Ningún número entero de pies da el lado de ese cuadrado, ni tampoco una fracción.' },
  plates: [['doubled', {}, 'The square on the diagonal holds four of the triangles, twice the first square.', 'El cuadrado sobre la diagonal contiene cuatro de los triángulos, el doble del primero.']],
});
//== stairs-by-three-four-five
const FIGURE = FIG({
  about: 'The right angle from three rules, and a staircase laid out by it.',
  size: [372, 240], title: 'Three, four and five',
  selects: [{ key: 'show', values: ['stairs', 'squares'], names: ['the staircase', 'the three squares'], at: 'stairs', label: 'Show' }],
  sliders: [{ key: 'high', min: 9, max: 15, at: 12, label: 'Height of the story', tell: (v) => `${num(v, 1)} feet`, when: (s) => s.show === 'stairs' }],
  place(s) { const u = s.show === 'stairs' ? 12 : 17; const h = s.show === 'stairs' ? s.high : 3; const w = (h * 4) / 3; const O = s.show === 'stairs' ? [322, 216] : [168, 146]; return { u, h, w, r: (h * 5) / 3, O, A: [O[0], O[1] - h * u], B: [O[0] - w * u, O[1]] }; },
  measure: (p, s) => ({ h: p.h, w: p.w, r: p.r, show: s.show, n: Math.round(p.h / 0.75) }),
  claims: (p) => [['three rules of 3, 4 and 5 shut in a right angle', far(p.A, p.B) / p.u, p.r], ['nine and sixteen are twenty-five', p.h ** 2 + p.w ** 2, p.r ** 2]],
  draw(p, s) {
    const o = []; const { O, A, B, u } = p;
    if (s.show === 'squares') {
      const sq = (a, b) => { const v = sub(b, a); const n = [v[1], -v[0]]; return [a, b, add(b, n), add(a, n)]; }; const grid = (a, b, k) => { const c = sq(a, b); const l = []; for (let i = 1; i < k; i += 1) l.push(seg(mix(c[0], c[1], i / k), mix(c[3], c[2], i / k), THIN), seg(mix(c[0], c[3], i / k), mix(c[1], c[2], i / k), THIN)); return poly(c, STONE) + l.join(''); };
      o.push(grid(A, O, 3), grid(O, B, 4), grid(B, A, 5), poly([O, A, B], { fill: HI, 'fill-opacity': 0.3, 'stroke-width': 2.4 })); const mid = (a, b) => { const c = sq(a, b); return [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2 + 5]; }; [[A, O, '9'], [O, B, '16'], [B, A, '25']].forEach(([a, b, t]) => o.push(circle(...add(mid(a, b), [0, -5]), 12, { fill: '#fff', stroke: 'none' }), word(...mid(a, b), t, { 'font-size': 15 }))); return o;
    }
    const n = Math.round(p.h / 0.75); const dx = (p.w * u) / n; const dy = (p.h * u) / n; let d = `M ${at(B[0])} ${at(B[1])}`; for (let i = 0; i < n; i += 1) d += ` V ${at(B[1] - (i + 1) * dy)} H ${at(B[0] + (i + 1) * dx)}`; o.push(path(`${d} V ${at(O[1])} Z`, STONE), seg(B, A, { ...MARK, 'stroke-width': 3 }), box(O[0], A[1], 46, 12, STONE), seg([14, O[1]], [368, O[1]], BOLD));
    [1, 2].forEach((i) => o.push(seg(mix(O, A, i / 3), add(mix(O, A, i / 3), [8, 0])))); [1, 2, 3].forEach((i) => o.push(seg(add(mix(O, B, i / 4), [0, 0]), add(mix(O, B, i / 4), [0, 7])))); o.push(small(O[0] + 20, mix(O, A, 0.4)[1], '3', { 'font-size': 15 }), small(mix(O, B, 0.375)[0], 234, '4', { 'font-size': 15 }), small(...add(mix(A, B, 0.55), [-14, -16]), '5', { 'font-size': 15, fill: HI })); return o;
  },
  say: (n) => (n.show === 'squares' ? 'The squares on three and four, nine and sixteen, make up the square on five, twenty-five.' : `For a story of ${num(n.h, 1)} feet the foot of the stairs is ${num(n.w, 1)} feet out, and the stringer ${num(n.r, 1)} feet long.`),
  table: ['Side', 'Parts', 'Feet'], rows: (n) => [['Height', '3', num(n.h, 2)], ['On the ground', '4', num(n.w, 2)], ['Stringer', '5', num(n.r, 2)]],
  summary: { en: 'Three rules of three, four and five feet, joined at their ends, make a right angle, since nine and sixteen are twenty-five. A staircase is laid out by them. The height of the story is divided into three parts. Four such parts are measured along the ground, and the slanting beam under the steps, in red, is then five. A second view shows the three squares. The number of steps is ours: about nine inches for each.', 'es-MX': 'Tres reglas de tres, cuatro y cinco pies, unidas por sus puntas, forman un ángulo recto, porque nueve y dieciséis son veinticinco. Con ellas se traza una escalera. La altura del piso se divide en tres partes. Se miden cuatro de esas partes en el suelo, y la viga inclinada bajo los peldaños, en rojo, tiene entonces cinco. Una segunda vista muestra los tres cuadrados. El número de peldaños es nuestro: unas nueve pulgadas para cada uno.' },
  plates: [['staircase', {}, 'A staircase three parts high and four long, with a stringer of five.', 'Una escalera de tres partes de alto y cuatro de largo, con una viga de cinco.'], ['squares', { show: 'squares' }, 'Nine and sixteen make twenty-five.', 'Nueve y dieciséis hacen veinticinco.']],
});
//== crown-of-hiero
const GOLDEN = 19.3; const SILVER = 10.5;
const FIGURE = FIG({
  about: 'Three equal weights, of gold, of silver and the crown, and the water that each puts out.',
  size: [372, 240], title: 'The crown of Hiero',
  sliders: [{ key: 'part', min: 0, max: 50, at: 25, label: 'Silver in the crown', tell: (v) => (v < 0.5 ? 'none' : `${num(v, 0)} parts of a hundred`) }],
  place(s) { const f = s.part / 100; const bulk = (g) => 1000 / g; return { gold: bulk(GOLDEN), silver: bulk(SILVER), crown: (1 - f) * bulk(GOLDEN) + f * bulk(SILVER), f }; },
  measure: (p) => ({ ...p }),
  claims: (p) => [['the crown puts out more than the gold by its share of silver', (p.crown - p.gold) / (p.silver - p.gold), p.f]],
  draw(p) {
    const o = []; [['the gold', p.gold, GOLD], ['the crown', p.crown, GOLD], ['the silver', p.silver, '#8a93a0']].forEach(([name, v, c], i) => {
      const x = 66 + i * 120; const r = Math.sqrt(v) * 2.2; o.push(box(x - 44, 74, 88, 82, { fill: WATER, 'fill-opacity': 0.25, stroke: 'none' }), path(`M ${x - 46} 70 L ${x - 44} 156 L ${x + 44} 156 L ${x + 46} 70`, { 'stroke-width': 2 }), path(`M ${x + 44} 74 Q ${x + 56} 78 ${x + 54} 168`, { stroke: WATER, 'stroke-width': 2.4 }));
      if (i === 1) o.push(path(`M ${at(x - r * 1.15)} 150 L ${at(x - r * 1.3)} ${at(150 - r * 1.4)} L ${at(x - r * 0.6)} ${at(150 - r * 0.8)} L ${x} ${at(150 - r * 1.7)} L ${at(x + r * 0.6)} ${at(150 - r * 0.8)} L ${at(x + r * 1.3)} ${at(150 - r * 1.4)} L ${at(x + r * 1.15)} 150 Z`, { fill: c, 'fill-opacity': 0.8, 'stroke-width': 1.2 })); else o.push(box(x - r * 0.95, 151 - r * 1.75, r * 1.9, r * 1.75, { fill: c, 'fill-opacity': 0.8, 'stroke-width': 1.2 }));
      const h = v * 0.42; o.push(box(x + 28, 214 - h, 30, h, { fill: WATER, 'fill-opacity': 0.5, stroke: 'none' }), path(`M ${x + 28} 168 L ${x + 28} 214 L ${x + 58} 214 L ${x + 58} 168`, { 'stroke-width': 1.6 }), small(x, 60, name, { 'font-size': 13 }), small(x + 43, 230, num(v, 1))); if (i) o.push(seg([x + 26, 214 - p.gold * 0.42], [x + 60, 214 - p.gold * 0.42], { stroke: HI, 'stroke-width': 1.4 })); }); return o;
  },
  say: (n) => (n.f < 0.005 ? 'The crown puts out just as much water as the gold: nothing has been stolen.' : `The crown puts out ${num(n.crown, 1)} measures of water, the gold only ${num(n.gold, 1)}: there is silver in it.`),
  table: ['A thousand weights of', 'Measures of water put out'], rows: (n) => [['Gold', num(n.gold, 1)], ['The crown', num(n.crown, 1)], ['Silver', num(n.silver, 1)]],
  summary: { en: 'Three vessels filled to the brim. In the first lies a mass of gold, in the last one of silver, and between them the crown; all three weigh the same. Below stands the water that has run out of each. Silver is lighter for its bulk, so it puts out most. If the crown is of pure gold it puts out as much as the gold, up to the red line. If there is silver in it, more. We reckon with the weights of gold and silver known today, 19.3 and 10.5 times that of water.', 'es-MX': 'Tres vasijas llenas hasta el borde. En la primera hay una masa de oro, en la última una de plata, y entre ellas la corona; las tres pesan lo mismo. Abajo está el agua que salió de cada una. La plata pesa menos para su tamaño, así que hace salir más. Si la corona es de oro puro, hace salir tanta como el oro, hasta la línea roja. Si tiene plata, más. Calculamos con los pesos del oro y de la plata que hoy se conocen, 19.3 y 10.5 veces el del agua.' },
  plates: [['a-quarter-silver', {}, 'A crown with a quarter of silver puts out more water than its weight in gold.', 'Una corona con una cuarta parte de plata hace salir más agua que su peso en oro.']],
});
//== ants-on-the-wheel
const STARS = ['Moon', 'Mercury', 'Venus', 'Sun', 'Mars', 'Jupiter', 'Saturn'];
const FIGURE = FIG({
  about: 'Seven ants in seven channels of a potter’s wheel, as an image of the planets.',
  size: [372, 292], title: 'Seven ants on a wheel',
  sliders: [{ key: 'walk', min: 0, max: 100, at: 40, label: 'How far each has walked', tell: (v) => `${num(v * 0.07, 1)} rounds of the first channel` }],
  checks: [{ key: 'turn', at: false, label: 'Turn the wheel the other way' }],
  place(s) { const C = [150, 146]; const r = STARS.map((_, i) => 26 + i * 17); const far1 = s.walk * 0.07 * 2 * Math.PI * r[0]; const wheel = s.turn ? s.walk * 5.4 : 0; return { C, r, wheel, own: r.map((q) => far1 / q / RAD), spot: r.map((q) => polar(C, far1 / q / RAD - wheel, q)), path: far1 }; },
  measure: (p, s) => ({ rounds: p.own.map((a) => a / 360), turn: s.turn }),
  claims: (p) => p.r.map((r, i) => ['all have walked equally far', p.own[i] * RAD * r, p.path]),
  draw(p) {
    const o = [circle(...p.C, 140, STONE), circle(...p.C, 5, DARK)]; p.r.forEach((r, i) => { o.push(circle(...p.C, r, { ...THIN, opacity: 0.6 })); const own = Math.min(p.own[i], 359.9); if (own > 0.5) o.push(arc(p.C, r, -p.wheel, own - p.wheel, { stroke: HI, 'stroke-width': 2.4, opacity: 0.55 })); });
    p.spot.forEach((q) => o.push(tag('ellipse', { cx: at(q[0]), cy: at(q[1]), rx: 5, ry: 5, fill: 'currentColor' }))); const mark = polar(p.C, -p.wheel, 140); o.push(seg(polar(p.C, -p.wheel, 146), polar(p.C, -p.wheel, 132), { ...MARK, 'stroke-width': 3 }), spot(mark, 0.1)); STARS.forEach((n, i) => o.push(small(306, 60 + i * 24, n, { 'text-anchor': 'start' }))); return o;
  },
  say: (n) => `All seven have walked equally far. The innermost has gone round ${num(n.rounds[0], 1)} times, the outermost ${num(n.rounds[6], 1)}${n.turn ? ', while the wheel sweeps them all back.' : '.'}`,
  table: ['Channel, from the centre', 'Rounds made'], rows: (n) => STARS.map((q, i) => [q, num(n.rounds[i], 2)]),
  summary: { en: 'A potter’s wheel from above, with seven channels round its centre and an ant in each. All walk equally fast. The one nearest the centre has the shortest way and is round first; the outermost takes longest. So, he says, the Moon goes through the signs in a month and Saturn in nearly thirty years. A check box turns the wheel the other way, as the heaven turns every day, and carries the ants back with it.', 'es-MX': 'Un torno de alfarero desde arriba, con siete canales en torno al centro y una hormiga en cada uno. Todas caminan igual de rápido. La más cercana al centro tiene el camino más corto y da la vuelta primero; la de afuera es la que más tarda. Así, dice él, la Luna recorre los signos en un mes y Saturno en casi treinta años. Una casilla hace girar el torno al revés, como gira el cielo cada día, y se lleva a las hormigas.' },
  plates: [['seven-ants', {}, 'Seven ants that walk equally fast: the innermost is round first.', 'Siete hormigas que caminan igual de rápido: la de adentro da la vuelta primero.']],
});
//== phases-of-the-moon
const FIGURE = FIG({
  about: 'The moon on her way round the earth, and what is seen of her on each day.',
  size: [372, 268], title: 'The phases of the moon',
  selects: [{ key: 'who', values: ['aristarchus', 'berosus'], names: ['Aristarchus: a mirror', 'Berosus: half of her shines'], at: 'aristarchus', label: 'According to' }],
  sliders: [{ key: 'day', min: 1, max: 28, at: 7, label: 'Day of the month', tell: (v) => String(Math.round(v)) }],
  place(s) { const a = (s.day / 28) * 360; const E = [124, 134]; return { E, a, M: polar(E, a, 92), lit: (1 - Math.cos(a * RAD)) / 2 }; },
  measure: (p, s) => ({ day: Math.round(s.day), lit: p.lit, a: p.a, who: s.who }),
  claims: (p, s) => [s.day === 7 && ['half of her on the seventh day', p.lit, 0.5], s.day === 14 && ['all of her on the fourteenth', p.lit, 1], s.day === 28 && ['nothing at the end of the month', p.lit, 0]].filter(Boolean),
  draw(p, s) {
    const o = []; const { E, M } = p; const dark = s.who === 'berosus' ? '#4b78b8' : '#5b5f66'; const LIGHT = '#f3d36b'; o.push(circle(...E, 92, DOTS)); [-1, 0, 1].forEach((k) => o.push(arrow([366, 134 + k * 50], [262, 134 + k * 50], { stroke: GOLD, 'stroke-width': 1.4 })));
    const half = (c, r) => circle(...c, r, { fill: dark, stroke: 'none' }) + path(`M ${at(c[0])} ${at(c[1] - r)} A ${r} ${r} 0 0 1 ${at(c[0])} ${at(c[1] + r)} Z`, { fill: LIGHT, stroke: 'none' }) + circle(...c, r, { 'stroke-width': 1.2 });
    [4, 11, 18, 25].forEach((d) => { const q = polar(E, (d / 28) * 360, 92); if (far(q, M) > 24) o.push(tag('g', { opacity: 0.4 }, half(q, 8))); }); o.push(circle(...E, 13, { fill: '#fff', 'stroke-width': 1.6 }), small(E[0], E[1] + 30, 'the earth'), seg(E, M, { ...DOTS, stroke: HI }), half(M, 13));
    // What is seen: the lit edge toward the sun, and the bound between light and dark a half ellipse.
    const V = [322, 40]; const r = 28; const wax = p.a <= 180 ? 1 : -1; const k = Math.cos(p.a * RAD); o.push(circle(...V, r, { fill: dark, stroke: 'none' }), path(`M ${V[0]} ${V[1] - r} A ${r} ${r} 0 0 ${wax > 0 ? 1 : 0} ${V[0]} ${V[1] + r} A ${at(Math.abs(k) * r)} ${r} 0 0 ${(k > 0) === (wax > 0) ? 0 : 1} ${V[0]} ${V[1] - r} Z`, { fill: LIGHT, stroke: 'none' }), circle(...V, r, { 'stroke-width': 1.2 }), small(V[0] - 34, V[1] + 4, 'as seen', { 'text-anchor': 'end' })); o.push(small(330, 212, 'from the sun')); return o;
  },
  say: (n) => `Day ${n.day}: ${n.lit < 0.02 ? 'she is under the sun and cannot be seen' : n.lit > 0.98 ? 'she stands over against the sun, and is full' : `${num(n.lit * 100, 0)} hundredths of her disc are bright`}. ${n.who === 'berosus' ? 'Her own bright half turns to the sun.' : 'She gives back the light of the sun.'}`,
  table: ['Measure', 'Value'], rows: (n) => [['Day', String(n.day)], ['Distance from the sun', deg(n.a, 0)], ['Bright part of the disc', num(n.lit, 2)]],
  summary: { en: 'The earth is in the middle and the sun far off at the right. The moon goes round the earth in a month, and at the top right is what we see of her. Aristarchus says that she is a mirror and that the half toward the sun is lighted. Berosus says that one half of her ball shines by itself and that the sun draws this half to him. Both give the same picture on every day; only the cause is different. Aristarchus was right.', 'es-MX': 'La tierra está en medio y el sol muy lejos a la derecha. La luna da la vuelta a la tierra en un mes, y arriba a la derecha está lo que vemos de ella. Aristarco dice que es un espejo y que se ilumina la mitad que mira al sol. Beroso dice que media esfera brilla por sí misma y que el sol atrae hacia sí esa mitad. Los dos dan la misma imagen cada día; sólo cambia la causa. Aristarco tenía razón.' },
  plates: [['seventh-day', {}, 'On the seventh day half of the moon’s disc is bright.', 'El séptimo día brilla la mitad del disco de la luna.'], ['berosus', { who: 'berosus', day: 11 }, 'Berosus: a ball with one shining half, which turns toward the sun.', 'Beroso: una esfera con una mitad brillante, que se vuelve hacia el sol.']],
});
//== analemma
const PLACE = { rome: ['Rome', 8, 9], athens: ['Athens', 3, 4], rhodes: ['Rhodes', 5, 7], tarentum: ['Tarentum', 9, 11], alexandria: ['Alexandria', 3, 5] };
const A = [142, 112]; const R = 84; const SUN = 24;
const FIGURE = FIG({
  about: 'The analemma, from which every sundial of a place is drawn.',
  size: [372, 268], title: 'The analemma',
  selects: [{ key: 'place', values: Object.keys(PLACE), names: Object.values(PLACE).map((q) => q[0]), at: 'rome', label: 'Place' }],
  steps: { max: 6, everyMs: 1700 },
  place(s) {
    const [, a, b] = PLACE[s.place]; const lat = Math.atan(a / b) / RAD; const f = -90 + lat; const B = [A[0], A[1] + R]; const on = (deg1) => [A[0] + (R * Math.cos(deg1 * RAD)) / Math.abs(Math.sin(deg1 * RAD)), B[1]];
    const p = { A, B, C: on(f), F: polar(A, f, R), N: polar(A, f + 180, R), E: [A[0] - R, A[1]], I: [A[0] + R, A[1]], G: polar(A, f + SUN, R), H: polar(A, f - SUN, R), T: on(f + SUN), R: on(f - SUN), L: polar(A, f + 180 - SUN, R), K: polar(A, f + 180 + SUN, R) };
    p.M = mix(p.G, p.L, 0.5); p.O = mix(p.H, p.K, 0.5); p.P = polar(A, f + 90, R); p.Q = polar(A, f - 90, R); const ray = sub(p.F, A); p.S = cross(p.G, sub(p.L, p.G), A, [1, 0]); p.V = cross(p.H, sub(p.K, p.H), A, [1, 0]); p.D = mix(p.G, p.H, 0.5); const x = -Math.tan(lat * RAD) * Math.tan(SUN * RAD);
    return { ...p, ray, lat, f, k: Math.round(s.step), day: (2 * Math.acos(x)) / RAD / 15, part: [a, b] };
  },
  as: {}, put: (p) => ({ A: [-10, -5], B: [-9, 17], C: [3, 17], ...(p.k >= 2 ? { E: 'w', I: 'e', F: [13, 9], N: [-9, -7] } : {}), ...(p.k >= 3 ? { G: [15, 0], H: [-11, -4], T: [0, 17], R: [3, 17] } : {}), ...(p.k >= 4 ? { L: [-3, -7], K: [-13, 5], M: [10, 5], O: [-9, -5], P: [7, -7], Q: [-9, 14] } : {}), ...(p.k >= 5 ? { S: [7, -5], V: [-7, -5] } : {}), ...(p.k >= 6 ? { D: [-9, 12] } : {}) }),
  measure: (p, s) => ({ k: p.k, lat: p.lat, day: p.day, name: PLACE[s.place][0], part: p.part }),
  claims: (p) => [['the equinoctial shadow', far(p.B, p.C) / R, p.part[0] / p.part[1]], ['the axis goes through M, A and O, square to the ray', inner(sub(p.M, p.O), p.ray), 0], ['A lies between M and O', far(p.M, p.A), far(p.A, p.O)], ['a fifteenth of the circle is 24 degrees', 360 / 15, SUN], ['the upper diameter is that of summer: opposite H, on the summer ray', outer(sub(p.L, p.A), sub(p.H, p.A)), 0], ['G and H are equally far from D', far(p.D, p.G), far(p.D, p.H)], ['S is on the horizon', p.S[1], p.A[1]]],
  draw(p) {
    const o = []; const k = p.k; const faint = (n) => (k > n ? { opacity: 0.55 } : {}); o.push(seg([8, p.B[1]], [366, p.B[1]], BOLD), seg(p.A, p.B, { 'stroke-width': 3 })); if (k === 0) for (let i = 0; i <= 9; i += 1) o.push(seg([p.A[0] - 4, p.A[1] + (R * i) / 9], [p.A[0] + 4, p.A[1] + (R * i) / 9]));
    if (k >= 1) o.push(circle(...p.A, R, { 'stroke-width': 1.5 }), seg(p.C, k >= 2 ? p.N : p.A, { stroke: GOLD, 'stroke-width': 2.2 })); if (k >= 2) o.push(seg(p.E, p.I, { 'stroke-width': 1.5 }));
    if (k >= 3) o.push(seg(p.T, k >= 3 ? p.K : p.A, { stroke: WATER, 'stroke-width': 1.7, ...faint(4) }), seg(p.R, p.L, { stroke: HI, 'stroke-width': 1.7, ...faint(4) }));
    if (k >= 4) o.push(seg(p.G, p.L, { stroke: HI, 'stroke-width': 2 }), seg(p.H, p.K, { stroke: WATER, 'stroke-width': 2 }), seg(p.P, p.Q, { 'stroke-dasharray': '6 4' }));
    if (k >= 5) { const r = far(p.M, p.G); o.push(arc(p.M, r, p.f, p.f + 180, { stroke: HI, 'stroke-width': 1.4 }), arc(p.O, r, p.f + 180, p.f + 360, { stroke: WATER, 'stroke-width': 1.4 }), spot(p.S, 3), spot(p.V, 3)); } if (k >= 6) o.push(seg(p.G, p.H, { 'stroke-width': 1.5 }), circle(...p.D, far(p.D, p.H), { stroke: LEAF, 'stroke-width': 1.8 }), spot(p.D, 2.4)); return o;
  },
  say: (n) => [`The gnomon AB is divided into ${n.part[1]} parts. The noon shadow at the equinox, BC, has ${n.part[0]} of them at ${n.name}.`, 'From A a circle is drawn through B: the meridian. CA is the ray of the sun at the equinox.', 'EI, level through A, is the horizon.', 'A fifteenth of the circle on both sides of F gives G and H, the rays of winter, AT, and of summer, AR.', 'GL and HK are the diameters of summer and winter, and PQ, square to the ray, is the axis.', 'On them stand half circles, the paths of the sun. The horizon cuts them at S and V into day and night.', 'Round D, on the line GH, is drawn the circle of the months.'][n.k],
  table: ['Measure', 'Value'], rows: (n) => [['Shadow at the equinox', `${n.part[0]}/${n.part[1]} of the gnomon`], ['Latitude that follows', deg(n.lat)], ['Longest day', `${num(n.day, 1)} hours`], ['Shortest day', `${num(24 - n.day, 1)} hours`]],
  summary: { en: 'The upright AB is the gnomon on level ground, and BC its noon shadow at the equinox. A circle about A is the meridian, seen from the side; EI is the horizon. The rays of the winter and the summer solstice, blue and red, lie a fifteenth of the circle to either side of the ray of the equinox. GL and HK are the summer and the winter path of the sun, seen from the edge, and the half circles on them show those paths laid flat. The horizon divides them at S and V into day and night. The green circle is that of the months. Each place has its own shadow, and the latitude follows from it.', 'es-MX': 'La vertical AB es el gnomon sobre el suelo a nivel, y BC su sombra a mediodía en el equinoccio. Un círculo en torno a A es el meridiano, visto de lado; EI es el horizonte. Los rayos de los solsticios de invierno y de verano, azul y rojo, están a un quinceavo del círculo a cada lado del rayo del equinoccio. GL y HK son los caminos del sol en verano y en invierno, vistos de canto, y los medios círculos sobre ellos los muestran abatidos. El horizonte los divide en S y V en día y noche. El círculo verde es el de los meses. Cada lugar tiene su sombra, y de ella resulta la latitud.' },
  plates: [['rome', {}, 'The analemma for Rome, where the shadow is eight ninths of the gnomon.', 'El analema para Roma, donde la sombra es ocho novenos del gnomon.'], ['equinox', { step: 2 }, 'The gnomon AB, its shadow BC at the equinox, the meridian and the horizon.', 'El gnomon AB, su sombra BC en el equinoccio, el meridiano y el horizonte.'], ['rays', { step: 3 }, 'The rays of winter and summer lie a fifteenth of the circle from that of the equinox.', 'Los rayos de invierno y verano están a un quinceavo de círculo del rayo del equinoccio.']],
});
//== water-clock
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dayOf = (m) => { const d = Math.asin(Math.sin(24 * RAD) * Math.sin(((m - 2.7) / 12) * 2 * Math.PI)); return (2 * Math.acos(clamp(-(8 / 9) * Math.tan(d), -1, 1))) / RAD / 15; };
const FIGURE = FIG({
  about: 'The water clock of Ctesibius, whose column carries longer and shorter hours for each month.',
  size: [372, 292], title: 'The water clock',
  sliders: [{ key: 'month', min: 1, max: 12, at: 6, label: 'Month', tell: (v) => MONTHS[clamp(Math.round(v), 1, 12) - 1] }, { key: 'time', min: 0, max: 150, at: 60, label: 'Water that has run in', tell: (v) => `${num(v / 10, 1)} equal hours` }],
  place(s) { const m = clamp(Math.round(s.month), 1, 12) - 1; const day = dayOf(m); const t = s.time / 10; return { m, day, t, hour: (t / day) * 12, y: (v) => 250 - v * 13.4 }; },
  measure: (p) => ({ m: p.m, day: p.day, t: p.t, hour: p.hour }),
  claims: (p) => [['twelve hours fill the day', (p.day / 12) * 12, p.day], ['the longest day of the year is that of the solstice at Rome', dayOf(5.7), (2 * Math.acos(-(8 / 9) * Math.tan(24 * RAD))) / RAD / 15]],
  draw(p) {
    const o = []; const X = 196; const W = 150; const y = p.y; const x = (m) => X + ((m + 0.5) / 12) * W; const level = 268 - p.t * 6.4;
    o.push(box(24, level, 96, 272 - level, { fill: WATER, 'fill-opacity': 0.35, stroke: 'none' }), path('M 24 150 L 24 272 L 120 272 L 120 150', { 'stroke-width': 2.4 }), box(8, 34, 58, 34, { fill: WATER, 'fill-opacity': 0.35, 'stroke-width': 1.6 }), path(`M 37 68 L 37 80`, { 'stroke-width': 4 }), path(`M 37 80 L 37 ${at(level)}`, { stroke: WATER, 'stroke-width': 2.2 }));
    o.push(path(`M 50 ${at(level + 12)} L 50 ${at(level - 2)} Q 50 ${at(level - 12)} 60 ${at(level - 12)} L 96 ${at(level - 12)} Q 106 ${at(level - 12)} 106 ${at(level - 2)} L 106 ${at(level + 12)} Z`, { fill: '#b98a4e', 'fill-opacity': 0.8, 'stroke-width': 1.3 })); const top = level - 100; o.push(box(75, top, 8, 88, { ...STONE, fill: '#fff', 'fill-opacity': 1 })); for (let i = 0; i < 11; i += 1) o.push(seg([83, top + 4 + i * 8], [88, top + 4 + i * 8], { 'stroke-width': 1.6 })); const wheel = [104, 128]; o.push(circle(...wheel, 14, { ...STONE, fill: '#fff', 'fill-opacity': 1 }), Array.from({ length: 11 }, (_, i) => { const a = i * (360 / 11) - p.t * 26; return seg(polar(wheel, a, 14), polar(wheel, a, 19), { 'stroke-width': 1.6 }); }));
    o.push(box(X, y(15.4), W, y(0) - y(15.4), { fill: '#fff', 'stroke-width': 1.6 })); for (let h = 0; h <= 12; h += 1) o.push(trace(curve((m) => [x(m), y((dayOf(m) * h) / 12)], -0.5, 11.5, 48), h % 6 ? THIN : { 'stroke-width': 1.7 })); [0, 3, 6, 9, 12].forEach((h) => o.push(small(X + W + 5, y((dayOf(11.5) * h) / 12) + 4, String(h), { 'text-anchor': 'start' }))); o.push(seg([x(p.m), y(0)], [x(p.m), y(15.4)], { stroke: HI, 'stroke-width': 1.6 }));
    const py = y(p.t); o.push(person(168, py + 21, 32), arrow([170, py], [x(p.m), py], { stroke: HI, 'stroke-width': 1.6 }), small(X + W / 2, 22, 'the column, unrolled'), small(X + W / 2, 270, MONTHS[p.m], { fill: HI, 'font-size': 13 })); return o;
  },
  say: (n) => (n.hour > 12.02 ? `In ${MONTHS[n.m]} the day has only ${num(n.day, 1)} equal hours: the sun has set, and the night’s hours have begun.` : `In ${MONTHS[n.m]} an hour of the day lasts ${num((n.day / 12) * 60, 0)} minutes. The rod points to ${n.hour < 0.05 ? 'sunrise' : `hour ${num(n.hour, 1)}`}.`),
  table: ['Measure', 'Value'], rows: (n) => [['Length of the day', `${num(n.day, 1)} equal hours`], ['One hour of the day', `${num((n.day / 12) * 60, 0)} minutes`], ['Hour shown', num(Math.min(n.hour, 12), 1)]],
  summary: { en: 'Water runs evenly from a cistern into a vessel and lifts a float, the “cork”. A toothed bar on it turns a wheel, and a little figure rises and points with its rod at a column. The Romans divided every day, long or short, into twelve hours, so the hour lines lie farther apart in summer than in winter. The column is turned each month until the right part faces the rod. Here it is shown unrolled, reckoned for Rome.', 'es-MX': 'El agua corre pareja de una cisterna a un vaso y levanta un flotador, el «corcho». Una barra dentada sobre él hace girar una rueda, y una figurita sube y señala con su vara una columna. Los romanos dividían cada día, largo o corto, en doce horas, así que las líneas de las horas están más separadas en verano que en invierno. La columna se gira cada mes hasta que la parte debida mira a la vara. Aquí se muestra desenrollada, calculada para Roma.' },
  plates: [['june', {}, 'In June the hours of the day are long, and the rod climbs slowly past them.', 'En junio las horas del día son largas, y la vara las recorre despacio.'], ['december', { month: 12 }, 'In December the hours of the day are short.', 'En diciembre las horas del día son cortas.']],
});
