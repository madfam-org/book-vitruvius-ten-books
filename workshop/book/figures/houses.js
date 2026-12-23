//== the-heaven-as-a-harp
const C = [186, 196]; const R = 158;
const FIGURE = FIG({
  about: 'The triangle N, S, P in the heaven, with its strings.',
  size: [372, 232], title: 'The heaven as a harp',
  sliders: [{ key: 'to', min: 5, max: 95, at: 50, label: 'From south to north', tell: (v) => `${num(v, 0)} hundredths of the way` }],
  place(s) { const lat = 41.6; const N = [C[0] - R, C[1]]; const S = [C[0] + R, C[1]]; const P = polar(C, 180 - lat, R); const foot1 = mix(S, N, s.to / 100); const reach = (x) => { const u = sub(P, S); const k = (x - S[0]) / u[0]; return k <= 1 ? S[1] + u[1] * k : P[1] + (C[1] - P[1]) * ((x - P[0]) / (N[0] - P[0])); }; return { N, S, P, X: foot1, Y: [foot1[0], reach(foot1[0])], reach, lat }; },
  put: { N: [-2, 20], S: [2, 20], P: 'nw' },
  measure: (p, s) => ({ long: far(p.X, p.Y) / R, to: s.to }),
  claims: (p) => [['P stands as high above the north as Rome lies north of the equator', course(sub(p.P, C)), 180 - 41.6], ['the angle at P is right', inner(sub(p.N, p.P), sub(p.S, p.P)), 0]],
  draw(p) {
    const o = [arc(C, R, 0, 180, THIN), seg(add(p.N, [-14, 0]), add(p.S, [14, 0]), BOLD), poly([p.N, p.S, p.P], STONE)];
    for (let k = 6; k < 88; k += 6) { const x = mix(p.S, p.N, k / 100)[0]; o.push(seg([x, C[1]], [x, p.reach(x)], THIN)); } o.push(seg(p.X, p.Y, { stroke: HI, 'stroke-width': 3 }), spot(p.P, 4), circle(p.X[0], p.X[1], 4.5, { fill: HI, stroke: 'none' }), small(C[0], 214, 'the horizon'), small(p.P[0] - 6, p.P[1] - 26, 'the pole')); return o;
  },
  say: (n) => (n.to < 30 ? 'Near the south the heaven is low and the string short: there, he says, voices are high.' : n.to < 72 ? 'Half-way the string is of a middle length, and so, he says, is the voice.' : 'Toward the north the heaven is high above the land, and voices, he says, are deep.'),
  table: ['Measure', 'Value'], rows: (n) => [['Way from south to north', `${num(n.to, 0)} hundredths`], ['Length of the string', num(n.long, 2)]],
  summary: { en: 'N is the north of the horizon, S the south, and P the pole of the sky. The line from S up to P makes a triangle with the horizon, like a harp lying on its side. Strings near S are short, and strings near P are long. From this he explains why the voices of southern nations should be high and those of northern ones deep. It is a pretty comparison and not a fact.', 'es-MX': 'N es el norte del horizonte, S el sur y P el polo del cielo. La línea de S a P forma con el horizonte un triángulo, como un arpa acostada. Las cuerdas cercanas a S son cortas, y las cercanas a P son largas. Con esto explica él por qué las voces de los pueblos del sur serían agudas y las del norte graves. Es una comparación bonita y no un hecho.' },
  plates: [['harp', {}, 'The triangle N, S, P, strung like a harp between the horizon and the pole.', 'El triángulo N, S, P, encordado como un arpa entre el horizonte y el polo.']],
});
//== atrium
const CLASS = { five: ['three parts of five', 3 / 5], three: ['two parts of three', 2 / 3], root: ['a square and its diagonal', Math.SQRT1_2] };
const FIGURE = FIG({
  about: 'The atrium of a house, with its alae and tablinum, for any length.',
  size: [372, 268], title: 'The proportions of an atrium',
  selects: [{ key: 'kind', values: ['five', 'three', 'root'], names: Object.values(CLASS).map((c) => c[0]), at: 'three', label: 'Width' }],
  sliders: [{ key: 'long', min: 30, max: 100, at: 48, label: 'Length', tell: (v) => `${num(v, 0)} feet` }],
  place(s) { const L = s.long; const w = L * CLASS[s.kind][1]; const wing = L / (L <= 40 ? 3 : L <= 50 ? 3.5 : L <= 60 ? 4 : L <= 80 ? 4.5 : 5); const tab = w * (w < 30 ? 2 / 3 : w <= 40 ? 1 / 2 : 2 / 5); return { L, w, wing, tab, high: (w * 3) / 4, open: w * 0.3 }; },
  measure: (p, s) => ({ ...p, kind: s.kind }),
  claims: (p, s) => [s.kind === 'root' ? ['the length is the diagonal of the square on the width', p.L, Math.hypot(p.w, p.w)] : ['the width is so many parts of the length', p.w / p.L, CLASS[s.kind][1]], ['the roof-opening is between a fourth and a third', p.open / p.w > 0.25 && p.open / p.w < 1 / 3 ? 1 : 0, 1]],
  draw(p, s) {
    const u = 290 / (62 + p.L * 0.55); const L = p.L * u; const W = p.w * u; const X = 58; const Y = 120 - W / 2; const o = []; const wing = p.wing * u; const deep = Math.min(wing * 0.8, 28); const T = p.tab * u;
    o.push(box(X, Y, L, W, STONE)); [[Y - deep, deep], [Y + W, deep]].forEach(([y, h]) => o.push(box(X + L - wing, y, wing, h, { ...STONE, 'fill-opacity': 0.16 }))); o.push(box(X + L, Y + (W - T) / 2, 60, T, { ...STONE, 'fill-opacity': 0.16 }));
    const ow = p.open * u; const ol = (p.open * p.L * u) / p.w; o.push(box(X + (L - ol) / 2, Y + (W - ow) / 2, ol, ow, { fill: WATER, 'fill-opacity': 0.25, 'stroke-width': 1.4 })); [[X, Y], [X + L, Y], [X, Y + W], [X + L, Y + W]].forEach(([a, b], i) => o.push(seg([a, b], [X + (L + (i % 2 ? ol : -ol)) / 2, Y + (W + (i > 1 ? ow : -ow)) / 2], DOTS)));
    if (s.kind === 'root') o.push(seg([X, Y], [X + W, Y + W], { stroke: HI, 'stroke-width': 1.4 }), box(X, Y, W, W, { ...DOTS, stroke: HI }));
    o.push(dim([X, 252], [X + L, 252], ''), small(X + L / 2, 246, `${num(p.L, 0)}`), dim([28, Y], [28, Y + W], num(p.w, 0), [-7, 4]), small(X + L + 30, Y + W / 2 + 4, 'tablinum'), small(X + L - wing / 2, Y - deep / 2 + 4, 'ala'), small(X + L - wing / 2, Y + W + deep / 2 + 4, 'ala')); return o;
  },
  say: (n) => `An atrium ${num(n.L, 0)} feet long and ${num(n.w, 1)} wide: alae of ${num(n.wing, 1)} feet, a tablinum of ${num(n.tab, 1)}, and beams ${num(n.high, 1)} feet up.`,
  table: ['Part', 'Feet'], rows: (n) => [['Length', num(n.L, 1)], ['Width', num(n.w, 1)], ['Height to the girders', num(n.high, 1)], ['Width of the alae', num(n.wing, 1)], ['Width of the tablinum', num(n.tab, 1)]],
  summary: { en: 'The plan of an atrium, with the street at the left. The blue square is the opening in the roof, toward which the four slopes of the roof lead the rain. There are three classes of width: three parts of five, two parts of three, or a square whose diagonal is the length. The alae at both sides and the tablinum at the end take a smaller share as the house grows. Where his classes leave a gap we use the nearest one. The table gives all the sizes in feet.', 'es-MX': 'La planta de un atrio, con la calle a la izquierda. El cuadro azul es la abertura del techo, hacia la que las cuatro vertientes llevan la lluvia. Hay tres clases de anchura: tres partes de cinco, dos de tres, o un cuadrado cuya diagonal es el largo. Las alas a los dos lados y el tablino al fondo toman una parte menor cuanto más crece la casa. Donde sus clases dejan un hueco usamos la más cercana. La tabla da todas las medidas en pies.' },
  plates: [['two-thirds', {}, 'An atrium two parts wide and three long, with alae and tablinum.', 'Un atrio de dos partes de ancho por tres de largo, con alas y tablino.'], ['diagonal', { kind: 'root', long: 60 }, 'The third class: the length is the diagonal of a square.', 'La tercera clase: el largo es la diagonal de un cuadrado.']],
});
//== a-line-to-the-sky
const FIGURE = FIG({
  about: 'The test by a stretched line, which tells whether a window will have light.',
  size: [372, 236], title: 'A line to the sky',
  sliders: [{ key: 'wall', min: 6, max: 40, at: 26, label: 'Height of the wall opposite', tell: (v) => `${num(v, 0)} feet` }, { key: 'win', min: 4, max: 24, at: 6, label: 'Height of the window', tell: (v) => `${num(v, 0)} feet` }],
  place(s) { const u = 5; const Y = 214; const W = [250, Y - s.win * u]; const T = [100, Y - s.wall * u]; return { u, Y, W, T, rise: Math.atan2(W[1] - T[1], W[0] - T[0]) / RAD }; },
  measure: (p) => ({ sky: 90 - Math.max(0, p.rise), rise: p.rise }),
  claims: (p, s) => [['the line rises by the difference of the heights', Math.tan(p.rise * RAD) * (p.W[0] - p.T[0]), (s.wall - s.win) * p.u]],
  draw(p) {
    const o = []; const r = 250; const e = polar(p.W, 180 - p.rise, 330); const from = 180 - Math.max(p.rise, 0);
    o.push(tag('g', { 'clip-path': 'inset(0)' }, poly([p.W, ...curve((a) => polar(p.W, a, r), 90, from, 24)].map(([x, y]) => [Math.max(4, x), Math.max(4, y)]), { fill: WATER, 'fill-opacity': 0.2, stroke: 'none' })));
    o.push(box(70, p.T[1], 30, p.Y - p.T[1], STONE), poly([[258, p.Y], [258, 70], [250, 70], [306, 40], [366, 70], [360, 70], [360, p.Y]], STONE), box(252, p.W[1] - 9, 12, 20, { fill: '#fff', 'stroke-width': 1.4 }), seg([4, p.Y], [368, p.Y], BOLD));
    const k = Math.min(1, (p.T[0] - 6 - p.W[0]) / (e[0] - p.W[0]), e[1] < 6 ? (6 - p.W[1]) / (e[1] - p.W[1]) : 1); o.push(seg(p.W, mix(p.W, e, k), { stroke: HI, 'stroke-width': 1.8 }), circle(...p.T, 3.5, { fill: HI, stroke: 'none' })); o.push(person(180, p.Y, 28)); return o;
  },
  say: (n) => `Above the line ${num(n.sky, 0)} degrees of sky are left${n.sky > 60 ? ', and the room will be light.' : n.sky > 45 ? ', enough for a room.' : ', and the room will be dark. The opening must go higher.'}`,
  table: ['Measure', 'Degrees'], rows: (n) => [['The line rises', num(Math.max(0, n.rise), 1)], ['Open sky from there to overhead', num(n.sky, 1)]],
  summary: { en: 'A house at the right and a neighbour’s wall at the left. A line is stretched from the top of the wall to the place where the window is wanted. The blue part is the sky that can be seen above that line. If enough of it is left, the wall will not take away the light. If not, the window must be put higher. The bounds in degrees are ours; he asks only for a considerable space.', 'es-MX': 'Una casa a la derecha y el muro de un vecino a la izquierda. Se tiende una línea desde lo alto del muro hasta el lugar donde se quiere la ventana. La parte azul es el cielo que se ve por encima de la línea. Si queda bastante, el muro no quitará la luz. Si no, hay que poner la ventana más arriba. Los límites en grados son nuestros; él sólo pide un espacio considerable.' },
  plates: [['low-window', {}, 'A line from the top of the wall to the window shows how much sky is left.', 'Una línea desde lo alto del muro hasta la ventana muestra cuánto cielo queda.'], ['high-window', { win: 22 }, 'A higher window sees more of the sky over the same wall.', 'Una ventana más alta ve más cielo sobre el mismo muro.']],
});
//== retaining-wall
const FIGURE = FIG({
  about: 'A wall that holds back earth, with its buttresses, teeth and corner ties.',
  size: [372, 292], title: 'A wall against the earth',
  sliders: [{ key: 'high', min: 8, max: 16, at: 12, label: 'Height of the substructure', tell: (v) => `${num(v, 0)} feet` }],
  checks: [{ key: 'tie', at: true, label: 'Teeth and diagonals' }],
  place(s) { const H = s.high; const t = H / 5; const I = [t, t]; const a = [t + H, t]; const b = [t, t + H]; const m = mix(a, b, 0.5); return { H, t, I, a, b, m, side: 43 }; },
  measure: (p, s) => ({ H: p.H, t: p.t, tie: s.tie }),
  claims: (p) => [['the diagonal starts a height away from the corner on both sides', far(p.I, p.a), far(p.I, p.b)], ['the second goes from its middle to the corner, square to it', inner(sub(p.m, p.I), sub(p.b, p.a)), 0]],
  draw(p, s) {
    const u = 5.4; const X = 30; const Y = 34; const q = ([x, y]) => [X + x * u, Y + y * u]; const o = []; const L = p.side; const bar = (a, b, w, st = DARK) => { const n = unit(sub(b, a)); const v = [(-n[1] * w) / 2, (n[0] * w) / 2]; return poly([add(a, v), add(b, v), add(b, v, -1), add(a, v, -1)].map(q), st); };
    o.push(poly([[p.t, p.t], [L, p.t], [L, L], [p.t, L]].map(q), { fill: GOLD, 'fill-opacity': 0.12, stroke: 'none' })); const t = p.t; o.push(poly([[0, 0], [L, 0], [L, t], [t, t], [t, L], [0, L]].map(q), DARK));
    for (let d = p.H + t; d < L; d += p.H) o.push(poly([[d - t / 2, -t], [d + t / 2, -t], [d + t / 2, 0], [d - t / 2, 0]].map(q), { ...DARK, 'fill-opacity': 0.45 }), poly([[-t, d - t / 2], [0, d - t / 2], [0, d + t / 2], [-t, d + t / 2]].map(q), { ...DARK, 'fill-opacity': 0.45 }));
    if (s.tie) { for (let d = t + 2 * p.H; d + t < L; d += p.H) { o.push(bar([d - p.H * 0.35, t], [d, t + p.H], t * 0.8), bar([t, d - p.H * 0.35], [t + p.H, d], t * 0.8)); if (t + p.H + d > 2 * L) break; } o.push(bar(p.a, p.b, t * 0.8), bar(p.I, p.m, t * 0.8)); } else { o.push(arrow(q([L * 0.55, L * 0.55]), q([t + 3, t + 3]), { stroke: HI })); }
    // The wall cut across, with one buttress.
    const G = 292; const base = 252; const h = p.H * 7; const w = t * 7; o.push(poly([[G + w, base], [G + w, base - h], [366, base - h], [366, base]], { fill: GOLD, 'fill-opacity': 0.16, stroke: 'none' }), box(G, base - h, w, h, DARK), poly([[G, base - h], [G - w * 0.55, base - h], [G - w, base], [G, base]], { ...DARK, 'fill-opacity': 0.4 }), seg([250, base], [366, base], BOLD), dim([360, base], [360, base - h], '', [0, 0])); o.push(small(X + L * u * 0.62, Y + L * u * 0.9, 'earth'), small(310, 272, 'cut across'), small(150, 288, 'from above')); return o;
  },
  say: (n) => (n.tie ? `Buttresses stand ${num(n.H, 0)} feet apart outside. Inside, teeth and diagonals break up the thrust of the earth.` : 'Without teeth the wet earth thrusts with its whole weight, most of all at the corner.'),
  table: ['Measure', 'Feet'], rows: (n) => [['Height of the wall', num(n.H, 1)], ['Distance between buttresses', num(n.H, 1)], ['Length of the teeth', num(n.H, 1)], ['Thickness of the wall', num(n.t, 1)]],
  summary: { en: 'The corner of a substructure that holds back earth, from above, and beside it the wall cut across. In winter the earth takes up rain, grows heavier and thrusts. Outside stand buttresses, as far apart as the wall is high, and broader at the foot. Inside, a row of teeth runs into the earth for the same length. At the corner a diagonal ties the two walls, and a second goes from its middle to the angle. He gives no figure for the thickness; we draw a fifth of the height.', 'es-MX': 'La esquina de un muro que contiene tierra, desde arriba, y al lado el muro cortado. En invierno la tierra absorbe la lluvia, pesa más y empuja. Afuera hay contrafuertes, separados tanto como alto es el muro, y más anchos al pie. Adentro, una fila de dientes entra en la tierra el mismo largo. En la esquina una diagonal une los dos muros, y otra va de su centro al ángulo. Él no da medida para el grueso; dibujamos un quinto de la altura.' },
  plates: [['tied', {}, 'A wall against earth: buttresses outside, teeth and diagonals inside.', 'Un muro contra la tierra: contrafuertes afuera, dientes y diagonales adentro.']],
});
//== layers-of-a-floor
// Thickness in digits, of which sixteen make a foot.
const LAYER = {
  inside: [['boards of winter oak', 2.5, 'wood'], ['fern or straw', 2, 'straw'], ['stones that fill the hand', 5, 'stones'], ['broken stone and lime, 3 to 1', 12, 'rubble'], ['pounded tile and lime, 3 to 1', 6, 'tile'], ['cut slips or cubes', 1.5, 'cubes']],
  open: [['two floors of boards, crossed', 4, 'wood'], ['stones that fill the hand', 5, 'stones'], ['broken stone, tile and lime', 16, 'rubble'], ['pounded tile and lime, 3 to 1', 6, 'tile'], ['large cubes', 2, 'cubes']],
};
const FIGURE = FIG({
  about: 'What lies under a Roman floor, layer by layer.',
  size: [372, 268], title: 'The layers of a floor',
  selects: [{ key: 'where', values: ['inside', 'open'], names: ['in the house', 'in the open air'], at: 'inside', label: 'Floor' }],
  steps: { max: 6, everyMs: 1100 },
  place(s) { let y = 0; const list = LAYER[s.where].map(([name, d, k]) => { const from = y; y += d; return { name, d, k, from, to: y }; }); return { list, k: Math.min(Math.round(s.step), list.length), slope: s.where === 'open' ? 2 / 160 : 0 }; },
  measure: (p, s) => ({ k: p.k, last: p.list[p.k - 1] ?? null, tall: p.list.reduce((a, b) => a + b.d, 0), where: s.where, list: p.list }),
  claims: (p, s) => [s.where === 'inside' ? ['the broken stone is three quarters of a foot', p.list[3].d / 16, 0.75] : ['the broken stone is a foot', p.list[2].d / 16, 1], s.where === 'open' && ['two digits in ten feet', p.slope * 160, 2]].filter(Boolean),
  draw(p) {
    const o = []; const u = 6.4; const Y = 238; const X = 14; const W = 158; const LOOK = { wood: ['#b98a4e', 0.45], straw: [GOLD, 0.25], stones: ['currentColor', 0.05], rubble: ['currentColor', 0.16], tile: [HI, 0.35], cubes: ['#ffffff', 1] };
    p.list.slice(0, p.k).forEach((m, i) => {
      const a = Y - m.to * u; const h = m.d * u; const [f, op] = LOOK[m.k]; o.push(box(X, a, W, h, { fill: f, 'fill-opacity': op, 'stroke-width': i === p.k - 1 ? 2 : 1.1 }));
      if (m.k === 'stones') for (let x = 0; x < 6; x += 1) o.push(tag('ellipse', { cx: at(X + 13 + x * 26.4), cy: at(a + h / 2), rx: 12, ry: at(h * 0.42), fill: '#fff', stroke: 'currentColor', 'stroke-width': 1.2 })); if (m.k === 'rubble') for (let x = 0; x < 70; x += 1) { const c = [X + 5 + ((x * 47) % 148), a + 5 + ((x * 29) % Math.max(4, Math.round(h - 9)))]; o.push(poly([[c[0] - 3, c[1] + 2], [c[0], c[1] - 3], [c[0] + 3, c[1] + 2]], { fill: 'currentColor', 'fill-opacity': 0.35, stroke: 'none' })); }
      if (m.k === 'cubes') for (let x = 1; x < 16; x += 1) o.push(seg([X + (x * W) / 16, a], [X + (x * W) / 16, a + h], { 'stroke-width': 1 })); if (m.k === 'straw') for (let x = 0; x < 20; x += 1) o.push(seg([X + 2 + x * 7.8, a + h - 1], [X + 9 + x * 7.2, a + 2], THIN));
      o.push(small(182, a + h / 2 + 4, m.name, { 'text-anchor': 'start', ...(i === p.k - 1 ? { fill: HI } : {}) }));
    }); [40, 146].forEach((x) => o.push(box(x - 10, Y, 20, 22, { fill: '#b98a4e', 'fill-opacity': 0.6 }))); o.push(small(182, Y + 16, 'the joists', { 'text-anchor': 'start' })); return o;
  },
  say: (n) => (!n.last ? 'First come the joists.' : `${n.last.name[0].toUpperCase()}${n.last.name.slice(1)}: ${n.last.d >= 6 ? `not less than ${n.last.d === 12 ? 'three quarters of a foot' : n.last.d === 16 ? 'a foot' : 'six digits'} thick.` : n.last.k === 'cubes' ? 'laid by rule and level, and rubbed smooth.' : 'laid evenly over what is below.'}`),
  table: ['Layer, from below', 'Digits'], rows: (n) => n.list.map((m) => [m.name, whole(m.d)]),
  summary: { en: 'A floor cut across, built up layer by layer from the joists. In the house: boards, straw to keep the lime off the wood, stones as large as the hand can hold, beaten broken stone three quarters of a foot thick, six digits of pounded tile, and the pavement. In the open air the boards are doubled and crossed, the broken stone is a foot thick, and the whole slopes two digits in ten feet. He gives sizes for the broken stone, the tile and the large cubes; the other layers are ours.', 'es-MX': 'Un piso cortado, construido capa por capa desde las viguetas. En la casa: tablas, paja para que la cal no toque la madera, piedras del tamaño de la mano, piedra quebrada y apisonada de tres cuartos de pie, seis dedos de teja molida, y el pavimento. A la intemperie las tablas son dobles y cruzadas, la piedra quebrada tiene un pie, y todo baja dos dedos en diez pies. Él da medidas para la piedra quebrada, la teja y los cubos grandes; las otras capas son nuestras.' },
  plates: [['in-the-house', {}, 'A floor in the house: boards, straw, stones, broken stone, tile and pavement.', 'Un piso en la casa: tablas, paja, piedras, piedra quebrada, teja y pavimento.'], ['in-the-open', { where: 'open' }, 'A floor in the open air has crossed boards and a foot of broken stone.', 'Un piso a la intemperie lleva tablas cruzadas y un pie de piedra quebrada.']],
});
//== chorobates
const C = [186, 74]; const L = 156; const LEG = 84;
const FIGURE = FIG({
  about: 'The levelling instrument: a long straightedge with plumb lines and a groove of water.',
  size: [372, 220], title: 'The chorobates',
  sliders: [{ key: 'tilt', min: -40, max: 40, at: 0, label: 'Tilt', tell: (v) => (Math.abs(v) < 0.5 ? 'level' : `${num(Math.abs(v) / 10, 1)} degrees`) }],
  place(s) { const a = (s.tilt / 10) * RAD; const t = ([x, y]) => [C[0] + x * Math.cos(a) - y * Math.sin(a), C[1] + x * Math.sin(a) + y * Math.cos(a)]; const hang = [-L + 26, L - 26].map((x) => { const top = t([x, 5]); return { top, end: [top[0], top[1] + LEG - 16], mark: t([x, LEG - 12]) }; }); return { a, t, hang, off: hang[0].end[0] - hang[0].mark[0] }; },
  measure: (p, s) => ({ off: p.off, tilt: s.tilt / 10, inch: Math.tan(Math.abs(p.a)) * 20 * 12 }),
  claims: (p, s) => [['both lines are off by the same', p.hang[0].end[0] - p.hang[0].mark[0], p.hang[1].end[0] - p.hang[1].mark[0]], s.tilt === 0 && ['level: the plumb lines cover the marks', p.off, 0]].filter(Boolean),
  draw(p) {
    const o = []; const q = (...c) => poly(c.map(p.t), { ...STONE, fill: '#b98a4e', 'fill-opacity': 0.35 }); const base = [-L + 8, L - 8].map((x) => p.t([x, LEG + 14]));
    o.push(q([-L, -6], [L, -6], [L, 6], [-L, 6]), ...[-1, 1].flatMap((d) => [q([d * L, 6], [d * (L - 9), 6], [d * (L - 9), LEG + 14], [d * L, LEG + 14]), q([d * (L - 9), LEG - 18], [d * (L - 62), 6], [d * (L - 74), 6], [d * (L - 9), LEG - 4])]));
    const g = [[-42, -6], [42, -6], [42, 2], [-42, 2]].map(p.t); o.push(poly(g, { fill: '#fff', 'stroke-width': 1.2 })); const low = p.a >= 0 ? g[1] : g[0]; const y = low[1] + 0.6; const w = [g[3], g[2]]; const edge = (a, b) => { const k = (y - a[1]) / (b[1] - a[1]); return mix(a, b, clamp(k, 0, 1)); }; const l = edge(g[0], g[3]); const r = edge(g[1], g[2]); const dry = p.a >= 0 ? y > g[3][1] : y > g[2][1]; o.push(poly(dry ? (p.a >= 0 ? [[mix(g[3], g[2], (y - g[3][1]) / (g[2][1] - g[3][1]))[0], y], r, g[2]] : [[mix(g[2], g[3], (y - g[2][1]) / (g[3][1] - g[2][1]))[0], y], l, g[3]]) : [l, r, w[1], w[0]], { fill: WATER, 'fill-opacity': 0.7, stroke: 'none' }));
    p.hang.forEach((h) => o.push(seg(p.t([h.top[0] < C[0] ? -L + 26 : L - 26, LEG - 26]), p.t([h.top[0] < C[0] ? -L + 26 : L - 26, LEG - 2]), { stroke: HI, 'stroke-width': 3 }), seg(h.top, h.end, { 'stroke-width': 1.2 }), poly([[h.end[0] - 4, h.end[1]], [h.end[0] + 4, h.end[1]], [h.end[0], h.end[1] + 11]], { fill: 'currentColor', stroke: 'none' })));
    o.push(poly([base[0], base[1], [368, 214], [4, 214]].map((c, i) => (i === 0 ? add(c, [-20, -20 * Math.tan(p.a)]) : i === 1 ? add(c, [20, 20 * Math.tan(p.a)]) : c)), { ...STONE, 'fill-opacity': 0.12 }), small(186, 44, 'the groove with water')); return o;
  },
  say: (n) => (Math.abs(n.tilt) < 0.05 ? 'Both plumb lines hang on their marks, and the water comes up evenly to the rim: the ground is level.' : `The lines leave their marks, and the water runs to one end. Over twenty feet the fall is ${num(n.inch, 1)} inches.`),
  table: ['Measure', 'Value'], rows: (n) => [['Tilt', deg(Math.abs(n.tilt))], ['Fall over its twenty feet', `${num(n.inch, 1)} inches`]],
  summary: { en: 'A straightedge twenty feet long stands on two equal legs. Two plumb lines hang from it over marks, in red, on the crosspieces. When the ground is level, both hang on their marks. For windy days there is a groove along the top: poured full of water, it shows by its rim whether the instrument is level. The slider tilts the ground.', 'es-MX': 'Una regla de veinte pies descansa sobre dos patas iguales. De ella cuelgan dos plomadas sobre unas marcas, en rojo, en los travesaños. Si el suelo está a nivel, las dos caen en sus marcas. Para los días de viento hay una ranura en la parte de arriba: llena de agua, muestra en su borde si el instrumento está a nivel. El control inclina el suelo.' },
  plates: [['level', {}, 'The chorobates: both plumb lines on their marks, and the water even with the rim.', 'El corobate: las dos plomadas en sus marcas, y el agua pareja con el borde.'], ['tilted', { tilt: 30 }, 'On sloping ground the lines leave their marks and the water runs to one end.', 'En suelo inclinado las plomadas se apartan de sus marcas y el agua corre a un extremo.']],
});
//== water-across-a-valley
const FIGURE = FIG({
  about: 'Water led in pipes across a valley, with a level stretch at the bottom or a bare elbow.',
  size: [372, 236], title: 'Water across a valley',
  selects: [{ key: 'way', values: ['venter', 'elbow'], names: ['with a venter', 'with only an elbow'], at: 'venter', label: 'At the bottom' }],
  sliders: [{ key: 'deep', min: 30, max: 120, at: 90, label: 'Depth of the valley', tell: (v) => `${num(v, 0)} feet` }],
  place(s) { const top = 52; const city = 66; const low = top + s.deep * 1.05; const pipe = s.way === 'venter' ? [[40, top], [84, top + 6], [140, low], [232, low], [288, city], [340, city + 3]] : [[40, top], [84, top + 6], [186, low + 12], [288, city], [340, city + 3]]; return { top, city, low, pipe, deepest: Math.max(...pipe.map((q) => q[1])) }; },
  measure: (p, s) => ({ head: (p.deepest - p.top) / 1.05, way: s.way, deep: s.deep }),
  claims: (p) => [['the city lies lower than the source', p.city > p.top ? 1 : 0, 1]],
  draw(p, s) {
    const o = []; const land = p.pipe.map(([x, y]) => [x, y + 7]); if (s.way === 'venter') { land.splice(2, 2, [134, p.low + 26], [240, p.low + 26]); } o.push(poly([[4, p.top + 7], ...land, [368, p.city + 10], [368, 228], [4, 228]], { ...STONE, fill: '#e9e6e1', 'fill-opacity': 1 }));
    if (s.way === 'venter') { for (let x = 140; x < 232; x += 23) o.push(path(`M ${x} ${at(p.low + 26)} L ${x} ${at(p.low + 5)} L ${x + 23} ${at(p.low + 5)} L ${x + 23} ${at(p.low + 26)} L ${x + 18} ${at(p.low + 26)} L ${x + 18} ${at(p.low + 17)} A 6.5 6.5 0 0 0 ${x + 5} ${at(p.low + 17)} L ${x + 5} ${at(p.low + 26)} Z`, STONE)); }
    o.push(seg([40, p.top], [366, p.top], { ...DOTS, stroke: WATER }), trace(p.pipe, { stroke: 'currentColor', 'stroke-width': 9 }), trace(p.pipe, { stroke: WATER, 'stroke-width': 5 }), box(16, p.top - 18, 28, 24, { fill: WATER, 'fill-opacity': 0.35 }), box(334, p.city - 12, 30, 20, { fill: WATER, 'fill-opacity': 0.35 }));
    for (let x = 100; x < 280; x += 20) { let y = p.top; for (let i = 0; i < p.pipe.length - 1; i += 1) if (x >= p.pipe[i][0] && x <= p.pipe[i + 1][0]) y = mix(p.pipe[i], p.pipe[i + 1], (x - p.pipe[i][0]) / (p.pipe[i + 1][0] - p.pipe[i][0]))[1]; o.push(seg([x, p.top], [x, y - 5], { stroke: WATER, 'stroke-width': 0.8, opacity: 0.6 })); }
    if (s.way === 'elbow') { const e = [186, p.low + 12]; [200, 240, 300, 340].forEach((a) => o.push(seg(polar(e, a, 7), polar(e, a, 20), { stroke: WATER, 'stroke-width': 2.4 }))); o.push(circle(...e, 6, { stroke: HI, 'stroke-width': 2.4 })); }
    o.push(small(34, p.top - 24, 'the source'), small(346, p.city - 18, 'the city')); if (s.way === 'venter') o.push(small(186, p.low - 10, 'venter')); return o;
  },
  say: (n) => (n.way === 'venter' ? `A low wall keeps the pipe level at the bottom, where the water stands ${num(n.head, 0)} feet below the source. It rises quietly to the city.` : `At a bare elbow ${num(n.head, 0)} feet below the source, the water breaks out and bursts the joints.`),
  table: ['Measure', 'Feet'], rows: (n) => [['Depth below the source', num(n.head, 0)]],
  summary: { en: 'A pipe carries water from a source over a valley to a city that lies a little lower. The thin blue lines show how far the pipe lies below the source, and so how hard the water presses. On the bottom a low wall with arches keeps the pipe level for a long way: that is the venter, the belly. If the pipe only makes an elbow there, it bursts.', 'es-MX': 'Un tubo lleva agua desde una fuente, a través de un valle, hasta una ciudad algo más baja. Las líneas azules delgadas muestran cuánto baja el tubo respecto de la fuente, y así cuánto aprieta el agua. En el fondo, un muro bajo con arcos mantiene el tubo a nivel un buen trecho: es el venter, el vientre. Si ahí el tubo sólo hace un codo, revienta.' },
  plates: [['venter', {}, 'A pipe across a valley, with a level stretch, the venter, at the bottom.', 'Un tubo a través de un valle, con un tramo a nivel, el venter, en el fondo.'], ['elbow', { way: 'elbow' }, 'With only an elbow at the bottom the water bursts the pipe.', 'Con sólo un codo en el fondo, el agua revienta el tubo.']],
});
//== lead-pipes
const PIPE = [[5, 60], [8, 100], [10, 120], [15, 180], [20, 240], [30, 360], [40, 480], [50, 600], [80, 960], [100, 1200]];
const FIGURE = FIG({
  about: 'The ten sizes of lead pipe, named from the breadth of the plate they are rolled from.',
  size: [372, 236], title: 'Pipes of lead',
  sliders: [{ key: 'size', min: 1, max: 10, at: 8, label: 'Pipe', tell: (v) => `a “${['five', 'eight', 'ten', 'fifteen', 'twenty', 'thirty', 'forty', 'fifty', 'eighty', 'hundred'][clamp(Math.round(v), 1, 10) - 1]}”` }],
  place(s) { const k = clamp(Math.round(s.size), 1, 10) - 1; const [w, lb] = PIPE[k]; return { k, w, lb, r: w / (2 * Math.PI) }; },
  measure: (p) => ({ ...p, rule: p.w * 12 }),
  claims: (p) => [['the plate goes once round the pipe', 2 * Math.PI * p.r, p.w], p.w !== 8 && ['twelve pounds for every digit', p.lb / p.w, 12], p.w === 8 && ['the eight is four pounds too heavy', p.lb - 12 * p.w, 4]].filter(Boolean),
  draw(p) {
    const o = []; const u = 3; const Y = 44; o.push(box(24, Y, p.w * u, 12, { ...STONE, 'fill-opacity': 0.3 }), dim([24, Y - 10], [24 + p.w * u, Y - 10], ''), small(24 + Math.max(30, (p.w * u) / 2), Y - 17, `a plate ${p.w} digits broad`), circle(318, 104, p.r * u, { 'stroke-width': 5 }), circle(318, 104, Math.max(0.5, p.r * u - 2), { fill: WATER, 'fill-opacity': 0.3, stroke: 'none' }), small(318, 104 + p.r * u + 20, 'rolled up'));
    const X = 36; const B = 206; const W = 212; const H = 118; o.push(seg([X, B], [X + W, B]), seg([X, B], [X, B - H]), seg([X, B], [X + W, B - H], DOTS)); PIPE.forEach(([w, lb], i) => o.push(circle(X + (w / 100) * W, B - (lb / 1200) * H, i === p.k ? 6 : 3.2, { fill: i === p.k ? HI : 'currentColor', stroke: 'none' }))); o.push(small(X + W, B + 16, '100 digits', { 'text-anchor': 'end' }), small(X + 6, B - H - 6, '1200 pounds', { 'text-anchor': 'start' })); return o;
  },
  say: (n) => `A plate ${n.w} digits broad and ten feet long weighs ${n.lb} pounds: ${n.w === 8 ? 'four more than twelve for every digit.' : 'twelve pounds for every digit of breadth.'}`,
  table: ['Pipe', 'Pounds for ten feet', 'Twelve for every digit'], rows: () => PIPE.map(([w, lb]) => [String(w), String(lb), String(w * 12)]),
  summary: { en: 'A lead pipe is named from the breadth of the plate, in digits, before it is rolled. The chart sets the weight of a ten-foot length against that breadth. All ten sizes lie on one line, twelve pounds for each digit, so all have the same thickness of metal. Only the eight, at a hundred pounds, is a little off the line, which would ask for ninety-six.', 'es-MX': 'Un tubo de plomo toma su nombre de la anchura de la plancha, en dedos, antes de enrollarla. La gráfica compara el peso de un tramo de diez pies con esa anchura. Los diez tamaños están en una línea, doce libras por dedo, así que todos tienen el mismo grueso de metal. Sólo el de ocho, con cien libras, se aparta un poco de la línea, que pediría noventa y seis.' },
  plates: [['fifty', {}, 'The pipe called a fifty, from a plate fifty digits broad.', 'El tubo llamado cincuenta, de una plancha de cincuenta dedos.']],
});
