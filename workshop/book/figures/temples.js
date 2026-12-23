// Book III: the human body, the kinds of temple, their columns and their steps.
//== body-in-circle-and-square
const G = 274; const K = 212; const X = 186;
const FIGURE = FIG({
  about: 'A man in a square, and with arms and legs spread in a circle about the navel.',
  size: [372, 312], title: 'The body in the circle and the square',
  selects: [{ key: 'form', values: ['both', 'square', 'circle'], names: ['the circle and the square', 'the square', 'the circle'], at: 'both', label: 'Figure' }],
  sliders: [{ key: 'arms', min: 0, max: 42, at: 20, label: 'Arms raised', tell: (v) => `${v} degrees` }],
  place(s) {
    // The height is 1: span of the arms 1, shoulders at 0.82, half their breadth 0.12. The navel is put where the spread hands and feet reach one circle.
    const sh = 0.82; const half = 0.12; const arm = 0.38; const hip = 0.5; const w = 0.055; const leg = Math.hypot(hip, 0);
    const tip = [half + arm * Math.cos(20 * RAD), sh + arm * Math.sin(20 * RAD)]; const spread = 27; const toe = [w + leg * Math.sin(spread * RAD), hip - leg * Math.cos(spread * RAD)];
    // Equal distance from the navel (0, n) to both.
    const n = (tip[0] ** 2 + tip[1] ** 2 - toe[0] ** 2 - toe[1] ** 2) / (2 * (tip[1] - toe[1])); const r = Math.hypot(toe[0], toe[1] - n);
    const at1 = (x, y) => [X + x * K, G - y * K]; const now = [half + arm * Math.cos(s.arms * RAD), sh + arm * Math.sin(s.arms * RAD)];
    return { n, r, tip, toe, now, sh, half, arm, hip, w, at1, reach: Math.hypot(now[0], now[1] - n) };
  },
  measure: (p, s) => ({ navel: p.n, r: p.r, reach: p.reach, form: s.form, arms: s.arms }),
  claims: (p, s) => [['the arms stretched out are as long as the body is high', 2 * (p.half + p.arm), 1], ['the feet are on the circle', Math.hypot(p.toe[0], p.toe[1] - p.n), p.r], s.arms === 20 && ['at 20 degrees the fingers are on the circle', p.reach, p.r]].filter(Boolean),
  draw(p, s) {
    const o = []; const q = p.at1; const line2 = (a, b, w, op = 1) => seg(q(...a), q(...b), { 'stroke-width': w, 'stroke-linecap': 'round', opacity: op });
    const limbs = (hand, foot, op) => [-1, 1].flatMap((d) => [line2([d * p.half, p.sh], [d * hand[0], hand[1]], 7, op), line2([d * p.w, p.hip], [d * foot[0], foot[1]], 9, op)]);
    if (s.form !== 'circle') o.push(box(X - K / 2, G - K, K, K, { stroke: s.form === 'both' ? HI : 'currentColor', 'stroke-width': 1.6 }), limbs([0.5, p.sh], [p.w, 0.012], s.form === 'both' ? 0.32 : 0.8));
    if (s.form !== 'square') o.push(circle(...q(0, p.n), p.r * K, { stroke: s.form === 'both' ? WATER : 'currentColor', 'stroke-width': 1.6 }), limbs(p.now, p.toe, 0.8));
    o.push(poly([q(-p.half, p.sh + 0.01), q(p.half, p.sh + 0.01), q(0.085, p.hip), q(-0.085, p.hip)], { fill: 'currentColor', 'fill-opacity': 0.8, stroke: 'none' }), tag('ellipse', { cx: at(q(0, 0)[0]), cy: at(q(0, 0.932)[1]), rx: at(0.045 * K), ry: at(0.066 * K), fill: 'currentColor', 'fill-opacity': 0.8 }), line2([0, 0.88], [0, 0.82], 9, 0.8));
    o.push(circle(...q(0, p.n), 3.4, { fill: '#fff', stroke: HI, 'stroke-width': 2 })); return o;
  },
  say: (n) => (n.form === 'square' ? 'From the soles to the crown is as far as from finger tip to finger tip: a square.' : `With one foot of the compasses at the navel, the feet are on the circle${Math.abs(n.reach - n.r) < 0.004 ? ', and the fingers too.' : n.reach > n.r ? '. The fingers pass beyond it.' : '. The fingers fall short of it.'}`),
  table: ['Measure', 'Part of the height'], rows: (n) => [['From sole to crown', '1'], ['From finger tip to finger tip', '1'], ['Radius of the circle', num(n.r, 3)], ['From the navel to the finger tips', num(n.reach, 3)]],
  summary: { en: 'A man stands with his arms stretched out. The distance between his finger tips is equal to his height, so a square goes round him. The same man, with his legs spread and his arms raised, is touched at the hands and feet by a circle whose centre is his navel. The slider raises the arms: at 20 degrees the fingers come to the circle.', 'es-MX': 'Un hombre está de pie con los brazos extendidos. La distancia entre las puntas de sus dedos es igual a su estatura, así que lo rodea un cuadrado. El mismo hombre, con las piernas abiertas y los brazos levantados, es tocado en manos y pies por un círculo cuyo centro es su ombligo. El control levanta los brazos: a los 20 grados los dedos llegan al círculo.' },
  plates: [['circle-and-square', {}, 'The circle about the navel and the square about the height and the arms.', 'El círculo con centro en el ombligo y el cuadrado de la estatura y los brazos.'], ['the-square', { form: 'square' }, 'The square: the arms stretched out are as long as the body is high.', 'El cuadrado: los brazos extendidos miden lo mismo que la estatura.'], ['the-circle', { form: 'circle' }, 'The circle: its centre is the navel, and it touches hands and feet.', 'El círculo: su centro es el ombligo, y toca manos y pies.']],
});
//== members-of-the-body
const PART = { face: ['the face, from chin to the roots of the hair', 10, [0.875, 0.975]], hand: ['the open hand, from the wrist', 10, null], head: ['the head, from chin to crown', 8, [0.875, 1]], chest: ['from the top of the breast to the roots of the hair', 6, [0.975 - 1 / 6, 0.975]], crown: ['from the middle of the breast to the crown', 4, [0.75, 1]], foot: ['the foot', 6, null], forearm: ['the forearm', 4, null], breast: ['the breadth of the breast', 4, null] };
const G = 288; const K = 262; const X = 150;
const FIGURE = FIG({
  about: 'The members of the body, each as a part of its height.',
  size: [372, 306], title: 'The members of the body',
  selects: [{ key: 'part', values: Object.keys(PART), names: Object.values(PART).map((p) => p[0]), at: 'face', label: 'Member' }],
  place: (s) => ({ n: PART[s.part][1], range: PART[s.part][2] }),
  measure: (p, s) => ({ n: p.n, name: PART[s.part][0], feet: 6 / p.n }),
  claims: (p, s) => [p.range && ['the marks on the body are as far apart as the part', p.range[1] - p.range[0], 1 / p.n, 1e-9], ['the height is six feet', PART.foot[1], 6], ['the foot is sixteen fingers and the cubit twenty-four', (24 / 96) * 4, 1]].filter(Boolean),
  draw(p, s) {
    const y = (v) => G - v * K; const o = [line(X - 90, G, X + 90, G)]; const bar = (a, b, w, c = 'currentColor', op = 0.75) => seg(a, b, { 'stroke-width': w, 'stroke-linecap': 'round', stroke: c, opacity: op });
    const hip = 0.5; const sh = 0.815; const elbow = [X + 0.155 * K, y(0.63)]; const wrist = [X + 0.17 * K, y(0.48)]; const tip = [X + 0.175 * K, y(0.38)];
    o.push(poly([[X - 0.125 * K, y(sh)], [X + 0.125 * K, y(sh)], [X + 0.085 * K, y(hip)], [X - 0.085 * K, y(hip)]], { fill: 'currentColor', 'fill-opacity': 0.7, stroke: 'none' }), tag('ellipse', { cx: X, cy: at(y(0.9375)), rx: at(0.047 * K), ry: at(0.0625 * K), fill: 'currentColor', 'fill-opacity': 0.7 }), bar([X, y(0.88)], [X, y(0.81)], 11));
    [-1, 1].forEach((d) => { const m = (q) => [X + d * (q[0] - X), q[1]]; o.push(bar([X + d * 0.12 * K, y(sh - 0.01)], m(elbow), 9), bar(m(elbow), m(wrist), 8), bar(m(wrist), m(tip), 6), bar([X + d * 0.045 * K, y(hip)], [X + d * 0.05 * K, y(0.02)], 12)); }); o.push(bar([X - 0.05 * K, y(0.012)], [X - 0.05 * K - 0.13 * K, y(0.012)], 7), bar([X + 0.05 * K, y(0.012)], [X + 0.05 * K + 0.03 * K, y(0.012)], 7));
    if (p.range) { const [a, b] = p.range; o.push(poly([[X - 64, y(a)], [X + 64, y(a)], [X + 64, y(b)], [X - 64, y(b)]], { fill: HI, 'fill-opacity': 0.2, stroke: HI, 'stroke-width': 1.2 })); }
    if (s.part === 'hand') o.push(bar(wrist, tip, 8, HI, 1)); if (s.part === 'forearm') o.push(bar(elbow, tip, 8, HI, 1)); if (s.part === 'foot') o.push(bar([X - 0.05 * K + 0.008 * K, y(0.012)], [X - 0.05 * K - 0.145 * K, y(0.012)], 8, HI, 1)); if (s.part === 'breast') o.push(bar([X - 0.115 * K, y(0.77)], [X + 0.115 * K, y(0.77)], 8, HI, 1));
    const rx = 292; o.push(seg([rx, y(0)], [rx, y(1)], { 'stroke-width': 1.4 })); for (let i = 0; i <= p.n; i += 1) o.push(seg([rx - 7, y(i / p.n)], [rx + 7, y(i / p.n)], { 'stroke-width': 1.4 })); o.push(seg([rx, y(1 - 1 / p.n)], [rx, y(1)], { stroke: HI, 'stroke-width': 6 }), small(rx + 14, y(0.5) + 4, `${p.n} parts`, { 'text-anchor': 'start' })); return o;
  },
  say: (n) => `In the height of the body there are ${n.n} times ${n.name}.`,
  table: ['Member', 'Part of the height', 'In feet, for six feet'], rows: () => Object.values(PART).map(([name, n]) => [name, `1/${n}`, whole(6 / n, 2)]),
  summary: { en: 'A standing man, with a scale of equal parts beside him. The chosen member is drawn in red. The face and the hand are each a tenth of the height, the head an eighth, the foot a sixth, the forearm and the breadth of the breast a fourth. The scale shows how many times that member goes into the whole.', 'es-MX': 'Un hombre de pie, con una escala de partes iguales a su lado. El miembro elegido está en rojo. El rostro y la mano son cada uno un décimo de la estatura; la cabeza, un octavo; el pie, un sexto; el antebrazo y el ancho del pecho, un cuarto. La escala muestra cuántas veces cabe ese miembro en el total.' },
  plates: [['the-face', {}, 'The face is a tenth part of the height.', 'El rostro es la décima parte de la estatura.'], ['the-foot', { part: 'foot' }, 'The foot is a sixth part of the height.', 'El pie es la sexta parte de la estatura.'], ['the-forearm', { part: 'forearm' }, 'The forearm, with the hand, is a fourth part of the height.', 'El antebrazo, con la mano, es la cuarta parte de la estatura.']],
});
//== kinds-of-temple
const T = { antis: ['in antis', 'Two columns between two antae, and nothing round it.'], prostyle: ['prostyle', 'Columns stand before the antae, across the whole front.'], amphiprostyle: ['amphiprostyle', 'The same arrangement in front and in the rear.'], peripteral: ['peripteral', 'Six columns in front and eleven on each side, one row all round.'], pseudodipteral: ['pseudodipteral', 'Eight in front, fifteen on the side. The inner row is left out, and the walk is twice as wide.'], dipteral: ['dipteral', 'Eight in front, fifteen on the side, and two rows all round.'], hypaethral: ['hypaethral', 'Ten in front, two rows all round, and two tiers inside round an open middle.'] };
const FIGURE = FIG({
  about: 'The plans of the seven kinds of temple.',
  size: [372, 250], title: 'The kinds of temple',
  selects: [{ key: 'kind', values: Object.keys(T), names: Object.values(T).map((t) => t[0]), at: 'peripteral', label: 'Temple' }],
  place(s) {
    const cols = []; let front; let side; let cella; const ring = (f, d, x0, y0) => { for (let i = 0; i < f; i += 1) for (let j = 0; j < d; j += 1) if (i === 0 || j === 0 || i === f - 1 || j === d - 1) cols.push([x0 + j, y0 + i]); };
    if (s.kind === 'antis') { front = 4; side = 7; cella = { x: 0, y: 0, w: 6, h: 3, ante: 1.6 }; cols.push([0.15, 1], [0.15, 2]); }
    if (s.kind === 'prostyle' || s.kind === 'amphiprostyle') { front = 4; side = 8; cella = { x: 1, y: 0, w: s.kind === 'prostyle' ? 6 : 5, h: 3, ante: 1.2 }; [0, 1, 2, 3].forEach((i) => cols.push([0, i])); if (s.kind === 'amphiprostyle') [0, 1, 2, 3].forEach((i) => cols.push([7, i])); }
    if (s.kind === 'peripteral') { front = 6; side = 11; ring(6, 11, 0, 0); cella = { x: 1, y: 1, w: 8, h: 3, ante: 1.5 }; }
    if (s.kind === 'pseudodipteral') { front = 8; side = 15; ring(8, 15, 0, 0); cella = { x: 2, y: 2, w: 10, h: 3, ante: 1.7 }; }
    if (s.kind === 'dipteral') { front = 8; side = 15; ring(8, 15, 0, 0); ring(6, 13, 1, 1); cella = { x: 2, y: 2, w: 10, h: 3, ante: 1.7 }; }
    if (s.kind === 'hypaethral') { front = 10; side = 19; ring(10, 19, 0, 0); ring(8, 17, 1, 1); cella = { x: 2, y: 2, w: 14, h: 5, ante: 1.7, both: true }; for (let j = 0; j < 9; j += 1) cols.push([5 + j, 3.1], [5 + j, 5.9]); }
    return { cols, front, side, cella };
  },
  measure: (p, s) => ({ kind: s.kind, front: p.front, side: p.side, n: p.cols.length, inner: { dipteral: 34 }[s.kind] }),
  claims: (p, s, n) => [
    s.kind === 'peripteral' && ['a ring of 6 by 11', n.n, 2 * (6 + 11) - 4], s.kind === 'pseudodipteral' && ['a ring of 8 by 15', n.n, 2 * (8 + 15) - 4], s.kind === 'dipteral' && ['the inner row is the pseudodipteral’s saving', n.n - 42, 2 * (6 + 13) - 4],
    ['peripteral', 'pseudodipteral', 'dipteral', 'hypaethral'].includes(s.kind) && ['twice as many spaces on the side as in front', n.side - 1, 2 * (n.front - 1)],
  ].filter(Boolean),
  draw(p) {
    const W = p.side - 1; const H = p.front - 1; const u = Math.min(326 / (W + 1), 190 / (H + 1), 34); const ox = 186 - (W * u) / 2; const oy = 118 - (H * u) / 2; const q = (x, y) => [ox + x * u, oy + y * u]; const c = p.cella; const t = Math.max(3.4, u * 0.26);
    const a = q(c.x, c.y); const b = q(c.x + c.w, c.y + c.h); const an = c.ante * u; const o = [box(ox - u * 0.6, oy - u * 0.6, (W + 1.2) * u, (H + 1.2) * u, { ...THIN, fill: 'currentColor', 'fill-opacity': 0.04 })];
    const wall = (x1, y1, x2, y2) => box(Math.min(x1, x2) - t / 2, Math.min(y1, y2) - t / 2, Math.abs(x2 - x1) + t, Math.abs(y2 - y1) + t, DARK); const door = Math.min(u * 0.55, c.h * u * 0.22); const my = (a[1] + b[1]) / 2;
    o.push(wall(a[0], a[1], b[0], a[1]), wall(a[0], b[1], b[0], b[1]), wall(a[0] + an, a[1], a[0] + an, my - door), wall(a[0] + an, my + door, a[0] + an, b[1]));
    if (c.both) o.push(wall(b[0] - an, a[1], b[0] - an, my - door), wall(b[0] - an, my + door, b[0] - an, b[1])); else o.push(wall(b[0] - 0, a[1], b[0] - 0, b[1]));
    p.cols.forEach(([x, y]) => o.push(circle(...q(x, y), u * 0.2, { fill: HI, stroke: 'none' })));
    o.push(small(186, 244, 'the front is at the left')); return o;
  },
  say: (n) => T[n.kind][1],
  table: ['Temple', 'Columns in front', 'Columns on the side', 'Columns in the plan'], rows: (n) => [[T[n.kind][0], n.kind === 'antis' ? '2' : String(n.front), ['antis', 'prostyle', 'amphiprostyle'].includes(n.kind) ? '0' : String(n.side), String(n.n)]],
  summary: { en: 'The plan of a temple, with its front at the left. The walls are black and the columns are red dots. From the simplest to the greatest: two columns between the ends of the side walls; a row across the front; a row at both ends; one ring of columns; a ring set two spaces off the walls; two rings; and two rings with columns also inside, round a middle that is open to the sky.', 'es-MX': 'La planta de un templo, con su frente a la izquierda. Los muros están en negro y las columnas son puntos rojos. Del más sencillo al mayor: dos columnas entre los extremos de los muros laterales; una fila al frente; una fila en cada extremo; un anillo de columnas; un anillo a dos intervalos de los muros; dos anillos; y dos anillos con columnas también adentro, en torno a un centro abierto al cielo.' },
  plates: [['peripteral', {}, 'Peripteral: six columns in front, eleven on each side.', 'Períptero: seis columnas al frente y once en cada lado.'], ['in-antis', { kind: 'antis' }, 'In antis: two columns between the antae.', 'In antis: dos columnas entre las antas.'], ['prostyle', { kind: 'prostyle' }, 'Prostyle: a row of columns before the antae.', 'Próstilo: una fila de columnas delante de las antas.'], ['pseudodipteral', { kind: 'pseudodipteral' }, 'Pseudodipteral: the inner row is left out.', 'Seudodíptero: se omite la fila interior.'], ['dipteral', { kind: 'dipteral' }, 'Dipteral: two rows of columns all round.', 'Díptero: dos filas de columnas alrededor.'], ['hypaethral', { kind: 'hypaethral' }, 'Hypaethral: ten in front, and an open middle with columns.', 'Hípetro: diez al frente, y un centro abierto con columnas.']],
});
//== spacing-of-columns
const KIND = { pycnostyle: [1.5, 10], systyle: [2, 9.5], eustyle: [2.25, 9.5], diastyle: [3, 8.5], araeostyle: [4, 8] };
const FIGURE = FIG({
  about: 'The five ways of spacing columns, and the height that goes with each.',
  size: [372, 236], title: 'The spacing of columns',
  selects: [{ key: 'kind', values: Object.keys(KIND), names: Object.keys(KIND), at: 'eustyle', label: 'Temple' }, { key: 'n', values: ['four', 'six', 'eight'], names: ['four columns', 'six columns', 'eight columns'], at: 'six', label: 'Front' }],
  place(s) { const [gap, tall] = KIND[s.kind]; const n = { four: 4, six: 6, eight: 8 }[s.n]; const mid = s.kind === 'eustyle' ? 3 : gap; const xs = [0.5]; for (let i = 1; i < n; i += 1) xs.push(xs[i - 1] + 1 + (i === n / 2 ? mid : gap)); return { gap, tall, n, mid, xs, wide: xs[n - 1] + 0.5 }; },
  measure: (p, s) => ({ kind: s.kind, ...p }),
  claims: (p, s) => [s.kind === 'eustyle' && ['the front is divided as he says', p.wide, { 4: 11.5, 6: 18, 8: 24.5 }[p.n]]].filter(Boolean),
  draw(p) {
    const u = Math.min(340 / p.wide, 15.5); const x0 = 186 - (p.wide * u) / 2; const y = 192; const o = [box(x0 - u * 0.5, y, (p.wide + 1) * u, 5, STONE), box(x0 - u * 0.9, y + 5, (p.wide + 1.8) * u, 5, STONE)];
    p.xs.forEach((x) => o.push(shaft(x0 + x * u, y, p.tall * u, u, u * 0.846))); o.push(box(x0 - u * 0.1, y - p.tall * u - u * 0.55, (p.wide + 0.2) * u, u * 0.55, STONE));
    const g = p.n / 2 - 1; const a = x0 + (p.xs[g] + 0.5) * u; const b = x0 + (p.xs[g + 1] - 0.5) * u; const c = x0 + (p.xs[0] + 0.5) * u; const d = x0 + (p.xs[1] - 0.5) * u; const yy = y - p.tall * u * 0.42;
    o.push(dim([c, yy], [d, yy], whole(p.gap), [0, -6], { stroke: HI })); if (p.mid !== p.gap) o.push(dim([a, yy], [b, yy], whole(p.mid), [0, -6], { stroke: HI })); o.push(small(186, 226, `a column is ${whole(p.tall)} of its thicknesses high`)); return o;
  },
  say: (n) => `${n.kind[0].toUpperCase()}${n.kind.slice(1)}: ${whole(n.gap)} thicknesses between the columns${n.mid !== n.gap ? `, ${whole(n.mid)} in the middle` : ''}${n.kind === 'araeostyle' ? ' or more, and beams of wood above' : ''}. The front measures ${whole(n.wide)}.`,
  table: ['Temple', 'Between columns', 'Height of the column'], rows: () => Object.entries(KIND).map(([k, [g, t]]) => [k, k === 'eustyle' ? '2¼, and 3 in the middle' : k === 'araeostyle' ? 'more than 3' : whole(g), whole(t)]),
  summary: { en: 'The front of a temple, with all measures in thicknesses of a column. The closer the columns stand, the more slender they are: with one and a half thicknesses between them the column is ten thicknesses high, with three it is eight and a half. The eustyle has two and a quarter between its columns and three in the middle. Its front is then exactly eleven and a half, eighteen, or twenty-four and a half thicknesses. For the araeostyle he gives no number: four is drawn.', 'es-MX': 'El frente de un templo, con todas las medidas en gruesos de columna. Cuanto más juntas están las columnas, más esbeltas son: con un grueso y medio entre ellas la columna mide diez gruesos de alto; con tres, ocho y medio. El éustilo tiene dos y cuarto entre columnas y tres en el centro. Su frente es entonces exactamente de once y medio, dieciocho o veinticuatro y medio. Para el areóstilo no da número: se dibuja con cuatro.' },
  plates: [['eustyle', {}, 'Eustyle: 2¼ thicknesses between the columns, 3 in the middle. The front of six columns is 18.', 'Éustilo: 2¼ gruesos entre columnas, 3 en el centro. El frente de seis columnas mide 18.'], ['pycnostyle', { kind: 'pycnostyle' }, 'Pycnostyle: 1½ between the columns, and ten thicknesses high.', 'Picnóstilo: 1½ entre columnas, y diez gruesos de alto.'], ['diastyle', { kind: 'diastyle' }, 'Diastyle: three thicknesses between the columns.', 'Diástilo: tres gruesos entre columnas.'], ['araeostyle', { kind: 'araeostyle', n: 'four' }, 'Araeostyle: columns too far apart for beams of stone.', 'Areóstilo: columnas demasiado separadas para vigas de piedra.']],
});
//== diminution-of-columns
/** The parts of the bottom, of which one less is given to the top. */
const partsOf = (h) => (h <= 15 ? 6 : h <= 20 ? 6.5 : h <= 30 ? 7 : h <= 40 ? 7.5 : 8);
const FIGURE = FIG({
  about: 'The higher a column, the less it is made thinner at the top.',
  size: [372, 262], title: 'The diminution of columns',
  sliders: [{ key: 'high', min: 12, max: 50, at: 24, label: 'Height of the column', tell: (v) => `${v} feet` }],
  place(s) { const n = partsOf(s.high); return { n, top: (n - 1) / n }; },
  measure: (p, s) => ({ high: s.high, n: p.n, top: p.top }),
  claims: (p, s) => [['the top is one part less than the bottom', p.top * p.n, p.n - 1], ['the taller the column, the thicker its top', Math.min(p.top, 5 / 6), 5 / 6]].filter((c) => s.high >= 0 && c),
  draw(p, s) {
    const u = 4.2; const y = 238; const o = [line(8, y, 364, y)]; const x = 70; const d = (s.high / 9.5) * u;
    o.push(shaft(x, y, s.high * u, d, d * p.top), person(x + 50, y, 5.6 * u), small(x, y + 17, `${s.high} feet`));
    // The two ends of the shaft, one over the other, much enlarged.
    const X = 176; const W = 176; const w1 = W / p.n; o.push(box(X, 176, W, 22, STONE)); for (let i = 1; i < p.n; i += 1) o.push(line(X + i * w1, 176, X + i * w1, 198, THIN));
    const x2 = X + w1 / 2; o.push(box(x2, 62, W * p.top, 22, { ...STONE, stroke: HI, 'stroke-width': 1.8 })); for (let i = 1; i < p.n - 1; i += 1) o.push(line(x2 + i * w1, 62, x2 + i * w1, 84, THIN)); o.push(seg([X, 176], [x2, 84], DOTS), seg([X + W, 176], [x2 + W * p.top, 84], DOTS), small(X + W / 2, 52, `the top: ${whole(p.n - 1)} parts`), small(X + W / 2, 216, `the bottom: ${whole(p.n)} parts`)); return o;
  },
  say: (n) => `A column of ${n.high} feet: the bottom is divided into ${whole(n.n)} parts, and the top has ${whole(n.n - 1)} of them.`,
  table: ['Height of the column', 'Parts at the bottom', 'Parts at the top'], rows: () => [['15 feet or less', '6', '5'], ['15 to 20 feet', '6½', '5½'], ['20 to 30 feet', '7', '6'], ['30 to 40 feet', '7½', '6½'], ['40 to 50 feet', '8', '7']],
  summary: { en: 'At the left a column stands beside a person. At the right are its bottom and its top, enlarged and divided into equal parts. A column of fifteen feet has five sixths of its thickness at the top. One of fifty feet has seven eighths. The eye makes what is high look thinner, so the taller column is made less thin at the top.', 'es-MX': 'A la izquierda hay una columna junto a una persona. A la derecha están su base y su parte alta, ampliadas y divididas en partes iguales. Una columna de quince pies conserva arriba cinco sextos de su grueso. Una de cincuenta conserva siete octavos. La vista adelgaza lo que está en alto, y por eso la columna más alta se adelgaza menos.' },
  plates: [['twenty-four-feet', {}, 'A column of 24 feet: seven parts at the bottom, six at the top.', 'Una columna de 24 pies: siete partes abajo y seis arriba.'], ['fifteen-feet', { high: 15 }, 'A column of 15 feet: six parts at the bottom, five at the top.', 'Una columna de 15 pies: seis partes abajo y cinco arriba.'], ['fifty-feet', { high: 50 }, 'A column of 50 feet: eight parts at the bottom, seven at the top.', 'Una columna de 50 pies: ocho partes abajo y siete arriba.']],
});
//== an-odd-number-of-steps
const FIGURE = FIG({
  about: 'The foot that begins a stair, and the foot that ends it.',
  size: [372, 216], title: 'The steps of a temple',
  sliders: [{ key: 'steps', min: 3, max: 10, at: 7, label: 'Number of steps', tell: (v) => String(Math.round(v)) }, { key: 'rise', min: 9, max: 10, step: 0.25, at: 9.5, label: 'Rise of a step', tell: (v) => `${whole(v)} inches` }],
  place(s) { const n = Math.round(s.steps); return { n, right: n % 2 === 1, high: (n * s.rise) / 12 }; },
  measure: (p, s) => ({ n: p.n, right: p.right, high: p.high, deep: 1.75 * p.n, rise: s.rise }),
  claims: (p) => [['the last step is the right foot when the number is odd', p.right, p.n % 2 === 1]],
  draw(p, s) {
    const u = 15.5; const r = (s.rise / 12) * u; const d = 1.75 * u; const x0 = 24; const y0 = 188; const pts = [[x0, y0]]; for (let i = 0; i < p.n; i += 1) pts.push([x0 + i * d, y0 - (i + 1) * r], [x0 + (i + 1) * d, y0 - (i + 1) * r]); pts.splice(1, 0); pts.push([366, y0 - p.n * r], [366, y0]);
    const o = [poly(pts, STONE), line(4, y0, x0, y0)]; for (let i = 0; i < p.n; i += 1) { const right = i % 2 === 0; const x = x0 + i * d + 5; const y = y0 - (i + 1) * r - 1; o.push(path(`M ${at(x)} ${at(y)} h 15 q 2 -4 -5 -5 l -5 -3 h -5 Z`, { fill: right ? HI : 'currentColor', stroke: 'none', 'fill-opacity': right ? 1 : 0.55 })); }
    const cx = x0 + p.n * d + 26; if (cx < 350) o.push(shaft(cx, y0 - p.n * r, Math.min(90, y0 - p.n * r - 4), 20, 18)); o.push(small(70, 30, 'right foot', { fill: HI }), small(70, 48, 'left foot')); return o;
  },
  say: (n) => `${n.n} steps: the right foot takes the first, and the ${n.right ? 'right' : 'left'} foot the last.`,
  table: ['Measure', 'Value'], rows: (n) => [['Steps', String(n.n)], ['Foot on the last step', n.right ? 'right' : 'left'], ['Height of the stair', feet(n.high)], ['Depth of the stair, with treads of 1¾ feet', feet(n.deep)]],
  summary: { en: 'The steps in front of a temple, seen from the side, with a foot on each. The right foot, in red, is put on the first step, and the feet change at every step. With an odd number of steps the right foot is also the first to reach the floor of the temple. With an even number it is the left.', 'es-MX': 'Los escalones del frente de un templo, vistos de lado, con un pie en cada uno. El pie derecho, en rojo, se pone en el primer escalón, y los pies alternan. Con un número impar de escalones, el pie derecho es también el primero en llegar al piso del templo. Con un número par es el izquierdo.' },
  plates: [['seven-steps', {}, 'Seven steps: the right foot is on the first and on the last.', 'Siete escalones: el pie derecho está en el primero y en el último.'], ['six-steps', { steps: 6 }, 'Six steps: the left foot is the first to reach the temple.', 'Seis escalones: el pie izquierdo es el primero en llegar al templo.']],
});
//== scamilli
const X0 = 26; const X1 = 346; const Y = 176;
const FIGURE = FIG({
  about: 'A curved course of stone set out with levelling blocks of unequal height.',
  size: [372, 236], title: 'The unequal levellers',
  sliders: [{ key: 'rise', min: 0, max: 24, at: 14, label: 'Rise in the middle, drawn larger than it is', tell: (v) => `${num(v / 4, 1)} inches in 100 feet` }, { key: 'n', min: 1, max: 7, at: 7, label: 'Blocks set', tell: (v) => String(Math.round(v)) }],
  place(s) { const n = Math.round(s.n); const y = (t) => s.rise * (1 - (2 * t - 1) ** 2); const tall = 34; const t = [0, 1, 0.5, 0.25, 0.75, 0.125, 0.875].slice(0, n); return { n, y, tall, t, hs: t.map((v) => tall - y(v)) }; },
  measure: (p, s) => ({ n: p.n, rise: s.rise, hs: p.hs, t: p.t, tall: p.tall }),
  claims: (p) => p.t.map((v, i) => [`the top of block ${i} is on the line of sight`, p.y(v) + p.hs[i], p.tall]),
  draw(p) {
    const x = (t) => X0 + t * (X1 - X0); const o = [path(`M ${X0 - 14} ${Y + 34} L ${X0 - 14} ${Y} L ${curve((t) => [x(t), Y - p.y(t)], 0, 1, 60).map((q) => q.map(at).join(' ')).join(' L ')} L ${X1 + 14} ${Y} L ${X1 + 14} ${Y + 34} Z`, STONE)];
    for (let i = 1; i < 8; i += 1) o.push(seg([x(i / 8), Y - p.y(i / 8)], [x(i / 8), Y + 34], THIN)); o.push(seg([X0 - 14, Y], [X1 + 14, Y], DOTS), seg([X0 - 20, Y - p.tall], [X1 + 20, Y - p.tall], { stroke: HI, 'stroke-width': 1.2 }));
    p.t.forEach((t, i) => { const top = Y - p.tall; const b = Y - p.y(t); o.push(poly([[x(t), top], [x(t) + 9, Math.min(b, top + 12)], [x(t) + 9, b], [x(t) - 9, b], [x(t) - 9, Math.min(b, top + 12)]], { fill: 'currentColor', 'fill-opacity': 0.45, 'stroke-width': 1.2 })); }); o.push(small(186, Y - p.tall - 12, 'the line of sight'), small(186, 228, 'the stylobate')); return o;
  },
  say: (n) => (n.rise < 1 ? 'With blocks of equal height the course is set level.' : n.n < 3 ? 'Two equal blocks at the ends give the line of sight.' : 'Shorter blocks toward the middle bring the stones up along a curve.'),
  table: ['Place along the course', 'Height of the block'], rows: (n) => n.t.map((t, i) => [t === 0 ? 'one end' : t === 1 ? 'the other end' : t === 0.5 ? 'the middle' : `${num(t * 8, 0)}/8`, `${num(n.hs[i] / 4, 2)} inches`]),
  summary: { en: 'A long course of stone, seen from the front and drawn with its rise made much larger. Two pointed blocks of equal height stand at the ends, and a mason sights along their tops. Blocks that are shorter toward the middle are set on the stones between. When every point is on the line of sight, the course rises along a curve. This is Burnouf’s explanation of the scamilli impares.', 'es-MX': 'Una larga hilada de piedra vista de frente, con su elevación dibujada mucho mayor de lo que es. Dos bloques puntiagudos de igual altura están en los extremos, y el albañil mira a lo largo de sus puntas. Entre ellos se ponen bloques cada vez más cortos hacia el centro. Cuando todas las puntas quedan en la línea de la vista, la hilada sube en curva. Es la explicación de Burnouf de los scamilli impares.' },
  plates: [['seven-blocks', {}, 'Seven blocks with their points on one line, and the course curved beneath them.', 'Siete bloques con las puntas en una línea, y debajo la hilada en curva.'], ['a-level-course', { rise: 0 }, 'With equal blocks the course is level.', 'Con bloques iguales la hilada queda a nivel.']],
});
