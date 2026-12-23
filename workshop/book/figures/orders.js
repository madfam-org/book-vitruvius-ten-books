//== bases
const U = 148; const X = 140; const FLOOR = 214;
// Heights from the ground up, as parts of the thickness of the column.
const PARTS = {
  attic: [['plinth', 1 / 6, 'plinth'], ['lower torus', 1 / 8, 'torus'], ['scotia', 1 / 8, 'hollow'], ['upper torus', 1 / 12, 'torus']],
  ionic: [['plinth', 1 / 6, 'plinth'], ['lower trochilus', 2 / 21, 'hollow'], ['upper trochilus', 2 / 21, 'hollow'], ['torus', 1 / 7, 'torus']],
};
const WIDE = { attic: 1.5, ionic: 1.375 };
const FIGURE = FIG({
  about: 'The Attic and the Ionic base, with the height of each member.',
  size: [372, 242], title: 'Bases of columns',
  selects: [{ key: 'kind', values: ['attic', 'ionic'], names: ['Attic', 'Ionic'], at: 'attic', label: 'Base' }],
  place(s) { let y = 0; return { list: PARTS[s.kind].map(([name, h, form]) => { const from = y; y += h; return { name, h, form, from, to: y }; }), wide: WIDE[s.kind], tall: y }; },
  measure: (p, s) => ({ list: p.list, wide: p.wide, tall: p.tall, out: (p.wide - 1) / 2, kind: s.kind }),
  claims: (p, s, n) => [['the base is half a thickness high', n.tall, 0.5], ['without its plinth it is a third part high', n.tall - p.list[0].h, 1 / 3], s.kind === 'ionic' && ['the projection is three sixteenths', n.out, 3 / 16], s.kind === 'ionic' && ['the torus takes three parts of seven', p.list[3].h / (1 / 3), 3 / 7], s.kind === 'attic' && ['the upper torus takes a fourth', p.list[3].h / (1 / 3), 1 / 4], s.kind === 'attic' && ['the lower torus is equal to the scotia', p.list[1].h, p.list[2].h]].filter(Boolean),
  draw(p, s) {
    const o = []; const half = p.wide / 2; const y = (v) => FLOOR - v * U; const n = p.list.length;
    p.list.forEach((m, i) => {
      const a = y(m.to); const b = y(m.from); const h = b - a; const inn = 1 - (i / (n - 1)) * 0.55; const e = X + (0.5 + (half - 0.5) * inn) * U; const w = X - (e - X);
      if (m.form === 'plinth') o.push(box(X - half * U, a, half * 2 * U, h, STONE));
      if (m.form === 'torus') o.push(path(`M ${at(w + h / 2)} ${at(a)} L ${at(e - h / 2)} ${at(a)} A ${at(h / 2)} ${at(h / 2)} 0 0 1 ${at(e - h / 2)} ${at(b)} L ${at(w + h / 2)} ${at(b)} A ${at(h / 2)} ${at(h / 2)} 0 0 1 ${at(w + h / 2)} ${at(a)} Z`, { ...STONE, 'fill-opacity': 0.14 }));
      if (m.form === 'hollow') { const k = Math.min(h * 0.55, e - X - 0.5 * U + 4); o.push(path(`M ${at(w + k * 0.7)} ${at(a)} L ${at(e - k * 0.7)} ${at(a)} Q ${at(e - k * 1.5)} ${at(b - h * 0.25)} ${at(e)} ${at(b)} L ${at(w)} ${at(b)} Q ${at(w + k * 1.5)} ${at(b - h * 0.25)} ${at(w + k * 0.7)} ${at(a)} Z`, STONE)); }
      o.push(small(258, (a + b) / 2 + 4, m.name, { 'text-anchor': 'start' }));
    });
    o.push(poly([[X - U / 2, y(0.5)], [X + U / 2, y(0.5)], [X + U / 2 - 1, 72], [X - U / 2 + 1, 72]], STONE), dim([X - U / 2, 56], [X + U / 2, 56], 'the thickness of the column'), dim([340, y(0)], [340, y(0.5)], '½', [8, 4]), dim([X - half * U, 226], [X + half * U, 226], '', [0, 0], { stroke: HI }), small(X, 239, whole(p.wide, 3), { fill: HI })); return o;
  },
  say: (n) => (n.kind === 'attic' ? 'The Attic base is half a thickness high and one and a half broad. Its two rounds have a hollow between them.' : 'The Ionic base is half a thickness high and one and three eighths broad. Its one round lies above two hollows.'),
  table: ['Member', 'Height, as a part of the thickness'], rows: (n) => [...n.list].reverse().map((m) => [m.name, { [num(1 / 6, 4)]: '1/6', [num(1 / 8, 4)]: '1/8', [num(1 / 12, 4)]: '1/12', [num(1 / 7, 4)]: '1/7', [num(2 / 21, 4)]: '2/21' }[num(m.h, 4)]]),
  summary: { en: 'The base of a column from the side. Both kinds are half as high as the column is thick, and a square plinth takes one third of that height. Above the plinth the Attic base has a round, a hollow and a smaller round. The Ionic has two equal hollows and one large round at the top.', 'es-MX': 'La basa de una columna vista de lado. Las dos clases miden de alto la mitad del grueso de la columna, y un plinto cuadrado ocupa la tercera parte de esa altura. Sobre el plinto, la basa ática tiene un bocel, una media caña y un bocel menor. La jónica tiene dos medias cañas iguales y un bocel grande arriba.' },
  plates: [['attic', {}, 'The Attic base: plinth, round, hollow and a smaller round.', 'La basa ática: plinto, bocel, media caña y un bocel menor.'], ['ionic', { kind: 'ionic' }, 'The Ionic base: plinth, two hollows and one large round.', 'La basa jónica: plinto, dos medias cañas y un bocel grande.']],
});
//== ionic-volute
const U = 27; const E = [170, 164];
const CENTRE = [[0.25, 0.25], [-0.25, 0.25], [-0.25, -0.25], [0.25, -0.25]];
const quarter = (k) => ({ c: CENTRE[k % 4], r: 4.25 - k / 2, from: 90 + 90 * k });
const FIGURE = FIG({
  about: 'The volute drawn with the compasses, a quarter of a circle at a time.',
  size: [372, 290], title: 'To draw the volute',
  steps: { max: 8 },
  place(s) {
    const px = ([x, y]) => [E[0] + x * U, E[1] - y * U]; const list = []; const whole8 = Math.min(8, Math.max(0, s.step));
    for (let k = 0; k < Math.ceil(whole8 - 1e-9); k += 1) { const q = quarter(k); const part = Math.min(1, whole8 - k); list.push({ ...q, to: q.from + 90 * part, part }); }
    const point = (q, a) => [q.c[0] + q.r * Math.cos(a * RAD), q.c[1] + q.r * Math.sin(a * RAD)];
    const all = Array.from({ length: 8 }, (_, k) => { const q = quarter(k); return curve((a) => point(q, a), q.from, q.from + 90, 45); }).flat();
    return { px, list, point, all };
  },
  measure: (p, s) => ({ k: Math.round(s.step), r: s.step >= 0.5 ? quarter(Math.max(0, Math.round(s.step) - 1)).r : 0, top: Math.max(...p.all.map((q) => q[1])), low: Math.min(...p.all.map((q) => q[1])), end: p.all[p.all.length - 1][1] }),
  claims: (p, s, n) => [['it rises 4½ parts above the centre of the eye', n.top, 4.5], ['it falls 3½ parts below it', n.low, -3.5], ['the whole is 8 parts high', n.top - n.low, 8], ['two turns end level with the top of the eye', n.end, 0.5], ...[1, 2, 3, 4, 5, 6, 7].map((k) => ['each quarter begins where the last one ended', far(p.point(quarter(k - 1), 90 + 90 * k), p.point(quarter(k), 90 + 90 * k)), 0])],
  draw(p, s) {
    const o = []; const top = E[1] - 4.5 * U; const low = E[1] + 3.5 * U; const k = Math.round(s.step);
    o.push(box(E[0] - 5.4 * U, top - 1.5 * U, 11 * U, 1.5 * U, STONE), small(E[0], top - 0.75 * U + 4, 'the abacus, 1½ parts'), seg([E[0], top], [E[0], low + 12], DOTS), seg([E[0] - 5.2 * U, low], [E[0] + 4.6 * U, low], DOTS));
    o.push(dim([318, top], [318, E[1]], '4½', [9, 4]), dim([318, E[1]], [318, low], '3½', [9, 4]), seg([E[0] + U / 2, E[1]], [318, E[1]], DOTS));
    o.push(circle(...E, U / 2, { ...STONE, 'fill-opacity': 0.16 }));
    p.list.forEach((q, i) => o.push(trace(curve((a) => p.px(p.point(q, a)), q.from, q.to, 40), { ...BOLD, ...(i === k - 1 ? { stroke: HI } : {}) })));
    const last = p.list[p.list.length - 1]; if (last) { const c = p.px(last.c); const tip = p.px(p.point(last, last.to)); o.push(seg(c, tip, { stroke: HI, 'stroke-width': 1.2 }), spot(c, 2.6)); const start = p.px(p.point(last, last.from)); o.push(seg(c, start, { ...DOTS, stroke: HI })); }
    o.push(...CENTRE.map((c) => circle(...p.px(c), 1.4, { fill: 'currentColor', stroke: 'none' }))); return o;
  },
  say: (n) => (n.k === 0 ? 'The eye is one part across. Its centre is four and a half parts below the abacus.' : `Quarter ${n.k}: the compasses are opened ${n.r < 1 ? `${whole(n.r)} of a part` : `${whole(n.r)} parts`}${n.k === 8 ? ', and the line comes home to the eye' : ', half a part less for each new quarter'}.`),
  table: ['Quarter', 'Opening of the compasses, in parts'], rows: (n) => Array.from({ length: n.k }, (_, i) => [String(i + 1), whole(quarter(i).r)]),
  summary: { en: 'Under the abacus eight parts are measured down. The eye is a small circle one part across, its centre four and a half parts below the abacus. The compasses then draw one quarter of a circle after another. Each is half a part smaller than the last, and its centre is the next corner of a little square inside the eye. After eight quarters the line has gone twice round and reaches the eye. The little square is ours: the figure that he promised at the end of the book is lost, and this is the simplest drawing that keeps all his measures.', 'es-MX': 'Bajo el ábaco se miden ocho partes hacia abajo. El ojo es un círculo pequeño de una parte de ancho, con su centro cuatro partes y media bajo el ábaco. El compás traza entonces un cuarto de círculo tras otro. Cada uno es media parte menor que el anterior, y su centro es la siguiente esquina de un cuadradito dentro del ojo. Tras ocho cuartos la línea ha dado dos vueltas y llega al ojo. El cuadradito es nuestro: la figura que él prometió al final del libro se perdió, y éste es el dibujo más sencillo que respeta todas sus medidas.' },
  plates: [['eight-quarters', {}, 'Eight quarters of a circle, each half a part smaller, wind twice round to the eye.', 'Ocho cuartos de círculo, cada uno media parte menor, dan dos vueltas hasta el ojo.'], ['first-quarter', { step: 1 }, 'The first quarter: the compasses are opened four and a quarter parts.', 'El primer cuarto: el compás se abre cuatro partes y un cuarto.'], ['four-quarters', { step: 4 }, 'After four quarters the line has gone once round.', 'Tras cuatro cuartos la línea ha dado una vuelta.']],
});
//== ionic-capital
const X = 186; const TOP = 40;
const CENTRE = [[0.25, 0.25], [-0.25, 0.25], [-0.25, -0.25], [0.25, -0.25]];
const spiral = (k) => { const c = CENTRE[k % 4]; const r = 4.25 - k / 2; return curve((a) => [c[0] + r * Math.cos(a * RAD), c[1] + r * Math.sin(a * RAD)], 90 + 90 * k, 180 + 90 * k, 14); };
const LINE = Array.from({ length: 8 }, (_, k) => spiral(k)).flat();
const FIGURE = FIG({
  about: 'The cushion-shaped capital, measured in parts of the column.',
  size: [372, 240], title: 'The Ionic capital',
  checks: [{ key: 'high', at: false, label: 'Column higher than 25 feet' }],
  place(s) { const breadth = s.high ? 10 / 9 : 19 / 18; const tall = breadth / 2; const part = tall / 9.5; return { breadth, tall, part }; },
  measure: (p, s) => ({ ...p, high: s.high }),
  claims: (p, s) => [!s.high && ['one part is an eighteenth of the column', p.part, 1 / 18], ['the height is half the breadth of the abacus', p.tall * 2, p.breadth], ['the volute is 8 parts of 9½', (Math.max(...LINE.map((q) => q[1])) - Math.min(...LINE.map((q) => q[1]))) / 9.5, 8 / 9.5]].filter(Boolean),
  draw(p) {
    const U = 200; const u = p.part * U; const half = (p.breadth * U) / 2; const o = []; const eye = [half - 1.5 * u, TOP + 6 * u];
    const neck = (5 / 12) * U; const as = TOP + 6.5 * u;
    o.push(poly([[X - neck, as], [X + neck, as], [X + neck + 4, 232], [X - neck - 4, 232]], STONE));
    o.push(path(`M ${at(X - neck - 2)} ${at(as)} Q ${at(X - neck - u * 1.2)} ${at(as - u * 1.6)} ${at(X - neck + 4)} ${at(as - u * 2.6)} L ${at(X + neck - 4)} ${at(as - u * 2.6)} Q ${at(X + neck + u * 1.2)} ${at(as - u * 1.6)} ${at(X + neck + 2)} ${at(as)} Z`, { ...STONE, 'fill-opacity': 0.12 }));
    [-1, 1].forEach((d) => { const q = LINE.map(([x, y]) => [X + d * (eye[0] - x * u), eye[1] - y * u]); o.push(poly(q.slice(0, 61), { fill: '#fff', stroke: 'none' }), poly(q.slice(0, 61), { ...STONE, stroke: 'none' }), trace(q, { 'stroke-width': 2 }), circle(X + d * eye[0], eye[1], u / 2, { fill: HI, stroke: 'none' }), seg([X + d * eye[0], TOP + 1.5 * u], [X + d * eye[0], TOP + 11 * u], DOTS)); });
    o.push(seg([X - eye[0], TOP + 1.5 * u], [X + eye[0], TOP + 1.5 * u], { 'stroke-width': 2 }), box(X - half, TOP, half * 2, 1.5 * u, STONE), dim([X - half, 28], [X + half, 28], p.breadth > 1.1 ? 'the thickness of the column and a ninth' : 'the thickness of the column and an eighteenth'));
    o.push(dim([16, TOP], [16, TOP + 9.5 * u], '9½', [8, 4]), small(X, 206, 'the shaft')); return o;
  },
  say: (n) => `The abacus is ${n.high ? 'one ninth' : 'one eighteenth'} broader than the column, and the capital is half as high as the abacus is broad.`,
  table: ['Measure', 'In thicknesses of the column'], rows: (n) => [['Breadth of the abacus', n.high ? '1 1/9' : '1 1/18'], ['Height of the capital', n.high ? '5/9' : '19/36'], ['One of its 9½ parts', n.high ? '10/171' : '1/18']],
  summary: { en: 'The Ionic capital from the front. The abacus is a little broader than the foot of the column. The height of the capital is half that breadth and is divided into nine and a half parts: one and a half for the abacus, eight for the volutes that hang down on both sides. The red dots are their eyes. For columns higher than twenty-five feet the abacus is made broader still.', 'es-MX': 'El capitel jónico visto de frente. El ábaco es un poco más ancho que el pie de la columna. La altura del capitel es la mitad de esa anchura y se divide en nueve partes y media: una y media para el ábaco y ocho para las volutas que cuelgan a los dos lados. Los puntos rojos son sus ojos. En columnas de más de veinticinco pies el ábaco se hace aún más ancho.' },
  plates: [['front', {}, 'The Ionic capital: nine and a half parts high, eight of them for the volutes.', 'El capitel jónico: nueve partes y media de alto, ocho de ellas para las volutas.']],
});
//== ionic-entablature
const rule = (h) => (h <= 15 ? ['half the thickness of the column', h / 9.5 / 2] : h <= 20 ? ['a thirteenth of the column’s height', h / 13] : h <= 25 ? ['two twenty-fifths of the column’s height', h / 12.5] : ['a twelfth of the column’s height', h / 12]);
const FIGURE = FIG({
  about: 'The members above an Ionic column, whose sizes follow from its height.',
  size: [372, 316], title: 'The Ionic entablature',
  sliders: [{ key: 'high', min: 12, max: 30, at: 24, label: 'Height of the column', tell: (v) => `${num(v, 1)} feet` }],
  checks: [{ key: 'relief', at: false, label: 'Reliefs on the frieze' }],
  place(s) {
    const [why, A] = rule(s.high); const rest = (A * 6) / 7; const F = s.relief ? A * 1.25 : A * 0.75; const M = (rest * 4) / 12;
    const list = [['lowest fascia', (rest * 3) / 12, 0], ['middle fascia', M, 0.03], ['highest fascia', (rest * 5) / 12, 0.06], ['cymatium', A / 7, 0.06 + 1 / 7], ['frieze', (F * 6) / 7, 0.02], ['its cymatium', F / 7, 0.02 + F / 7 / A], ['dentils', (M * 5) / 6, 0.02 + (M * 5) / 6 / A], ['their cymatium', M / 6, 0.02 + M / A], ['corona', M, 0.02 + (2 * M) / A]];
    let y = 0; return { high: s.high, why, A, F, M, list: list.map(([name, h, out]) => { const from = y; y += h; return { name, h, out: out * A, from, to: y }; }), tall: y };
  },
  measure: (p, s) => ({ A: p.A, F: p.F, M: p.M, tall: p.tall, why: p.why, high: s.high, relief: s.relief }),
  claims: (p, s, n) => [['three, four and five parts and the cymatium make the architrave', p.list.slice(0, 4).reduce((a, m) => a + m.h, 0), n.A], ['frieze', p.list[4].h + p.list[5].h, n.A * (s.relief ? 1.25 : 0.75)], ['dentils are as high as the middle fascia', p.list[6].h + p.list[7].h, p.list[1].h], ['corona too', p.list[8].h, p.list[1].h], ['corona and dentils project as far as they are high', p.list[8].out - p.list[4].out, p.list[8].to - p.list[6].from]],
  draw(p) {
    const k = (262 * 12) / 2.85 / p.high; const Y = 300; // the column is always drawn equally high: what grows is its beams' share of it
    const X = 168; const y = (v) => Y - v * k; const o = [];
    p.list.forEach((m) => {
      const a = y(m.to); const h = m.h * k; const e = X + m.out * k; const big = /frieze|corona|fascia|dentils/.test(m.name) && !/cym/.test(m.name);
      if (m.name === 'dentils') { const w = h / 2; const gap = (w * 2) / 3; o.push(box(12, a, X - 12, h, { ...THIN, fill: 'currentColor', 'fill-opacity': 0.2 })); for (let x = e - w; x > 12; x -= w + gap) o.push(box(Math.max(12, x), a, Math.min(w, x + w - 12), h, { fill: '#fff', 'stroke-width': 1 })); }
      else o.push(box(12, a, e - 12, h, { ...STONE, 'fill-opacity': m.name === 'frieze' ? 0.16 : 0.06 }));
      if (big || h > 13) o.push(seg([e + 3, a + h / 2], [264, a + h / 2], { ...DOTS, opacity: 0.6 }), small(268, a + h / 2 + 4, m.name, { 'text-anchor': 'start' }));
    });
    const [a, f] = [p.A, p.A + p.F]; o.push(dim([358, y(0)], [358, y(a)], '', [0, 0]), dim([358, y(a)], [358, y(f)], '', [0, 0], { stroke: HI })); return o;
  },
  say: (n) => `Above a column of ${feet(n.high, 1)} the architrave is ${n.why}: ${num(n.A * 12, 0)} inches. The frieze is ${n.relief ? 'a fourth higher' : 'a fourth less'}.`,
  table: ['Member', 'Height in inches'], rows: (n) => [['Corona', num(n.M * 12, 1)], ['Dentils', num(n.M * 12, 1)], ['Frieze', num(n.F * 12, 1)], ['Architrave', num(n.A * 12, 1)]],
  summary: { en: 'The beams above an Ionic column, seen from the front with the edge at the right. The architrave has three bands, of three, four and five parts. Then come the frieze, the row of dentils and the overhanging corona. The higher the column, the greater the share of its height that the architrave takes. The drawing keeps all columns equally high, so the beams swell as the slider goes up. The table gives twelfths of a Roman foot. Up to fifteen feet he gives the architrave half the thickness of the column; we take a column nine and a half thicknesses high.', 'es-MX': 'Las vigas sobre una columna jónica, vistas de frente, con el borde a la derecha. El arquitrabe tiene tres bandas, de tres, cuatro y cinco partes. Siguen el friso, la fila de dentículos y la corona saliente. Cuanto más alta es la columna, mayor es la parte de su altura que toma el arquitrabe. El dibujo muestra todas las columnas igual de altas, así que las vigas crecen al subir el control. La tabla da doceavos de pie romano. Hasta quince pies él da al arquitrabe la mitad del grueso de la columna; tomamos una columna de nueve gruesos y medio de alto.' },
  plates: [['plain-frieze', {}, 'Over a column of 24 feet: architrave, frieze, dentils and corona.', 'Sobre una columna de 24 pies: arquitrabe, friso, dentículos y corona.'], ['with-reliefs', { relief: true }, 'A frieze with reliefs is a fourth higher than the architrave.', 'Un friso con relieves es una cuarta parte más alto que el arquitrabe.']],
});
//== flutes
const C = [100, 118]; const R = 84; const D = [276, 96]; const W = 116;
const FIGURE = FIG({
  about: 'The section of a fluted column, and how the hollow of a flute is drawn.',
  size: [372, 220], title: 'Flutes',
  selects: [{ key: 'order', values: ['ionic', 'doric'], names: ['Ionic, 24', 'Doric, 20'], at: 'ionic', label: 'Column' }],
  sliders: [{ key: 'turn', min: 15, max: 75, at: 40, label: 'Carpenter’s square', tell: (v) => `turned ${num(v, 0)} degrees`, when: (s) => s.order === 'ionic' }],
  place(s) {
    const n = s.order === 'ionic' ? 24 : 20; const pitch = 360 / n; const open = s.order === 'ionic' ? pitch * 0.8 : pitch; const a = [D[0] - W / 2, D[1]]; const b = [D[0] + W / 2, D[1]];
    const tip = s.order === 'ionic' ? add(D, [Math.cos(s.turn * 2 * RAD) * (W / 2), Math.sin(s.turn * 2 * RAD) * (W / 2)]) : null; const centre = [D[0], D[1] - W / 2]; return { n, pitch, open, a, b, tip, centre, r: W / Math.SQRT2 };
  },
  measure: (p, s) => ({ order: s.order, n: p.n, deep: s.order === 'ionic' ? 0.5 : (p.r - W / 2) / W, corner: p.tip ? Math.acos(inner(unit(sub(p.a, p.tip)), unit(sub(p.b, p.tip)))) / RAD : 90 }),
  claims: (p, s, n) => [s.order === 'ionic' ? ['the square touches both fillets and the hollow', n.corner, 90] : ['the circle about the square goes through its corners', far(p.centre, p.a), p.r], s.order === 'doric' && ['the depth is that of the segment', n.deep, (Math.SQRT2 - 1) / 2]].filter(Boolean),
  draw(p, s) {
    const o = []; let d = '';
    for (let i = 0; i < p.n; i += 1) { const m = i * p.pitch; const a = polar(C, m - p.open / 2, R); const b = polar(C, m + p.open / 2, R); const w = far(a, b); const r = s.order === 'ionic' ? w / 2 : w / Math.SQRT2; d += `${i ? 'L' : 'M'} ${at(a[0])} ${at(a[1])} A ${at(r)} ${at(r)} 0 0 1 ${at(b[0])} ${at(b[1])} `; }
    o.push(path(`${d}Z`, STONE), circle(...C, R, DOTS), small(C[0], C[1] + 4, `${p.n} flutes`));
    const wall = [[D[0] - W / 2 - 24, D[1]], p.a]; const other = [p.b, [D[0] + W / 2 + 24, D[1]]];
    if (s.order === 'ionic') {
      o.push(path(`M ${wall[0].map(at).join(' ')} L ${p.a.map(at).join(' ')} A ${W / 2} ${W / 2} 0 0 0 ${p.b.map(at).join(' ')} L ${other[1].map(at).join(' ')} L ${at(other[1][0])} 180 L ${at(wall[0][0])} 180 Z`, STONE));
      const grow = (q) => add(p.tip, unit(sub(q, p.tip)), Math.max(far(q, p.tip) + 26, 60)); o.push(seg(p.tip, grow(p.a), { ...MARK, 'stroke-width': 4, opacity: 0.8 }), seg(p.tip, grow(p.b), { ...MARK, 'stroke-width': 4, opacity: 0.8 }), spot(p.tip, 3.4), small(D[0], 200, 'one flute and its two fillets'));
    } else {
      o.push(path(`M ${wall[0][0] + 10} ${at(D[1] + 12)} L ${p.a.map(at).join(' ')} A ${at(p.r)} ${at(p.r)} 0 0 0 ${p.b.map(at).join(' ')} L ${other[1][0] - 10} ${at(D[1] + 12)} L ${other[1][0] - 10} 180 L ${wall[0][0] + 10} 180 Z`, STONE), box(p.a[0], D[1] - W + 14, W, W - 14, { ...DOTS, stroke: 'none' }), seg(p.a, [p.a[0], 12], { ...DOTS, stroke: HI }), seg(p.b, [p.b[0], 12], { ...DOTS, stroke: HI }), seg(p.a, p.b, { ...DOTS, stroke: HI }), spot(p.centre, 3), seg(p.centre, p.a, { stroke: HI, 'stroke-width': 1.2 }), seg(p.centre, p.b, { stroke: HI, 'stroke-width': 1.2 }), small(D[0], 200, 'one flute, under its square'));
    } return o;
  },
  say: (n) => (n.order === 'ionic' ? 'However the square is turned, its arms touch both fillets and its tip the hollow: the flute is a half circle.' : 'The compasses stand in the middle of a square on the flute, and the hollow is the arc below its side.'),
  table: ['Column', 'Flutes', 'Depth, as a part of the breadth'], rows: (n) => [[n.order === 'ionic' ? 'Ionic' : 'Doric', String(n.n), n.order === 'ionic' ? '½' : num(n.deep, 3)]],
  summary: { en: 'At the left, a column cut across. At the right, one flute enlarged. An Ionic column has twenty-four flutes with a flat fillet between them, and each is a half circle, so a carpenter’s square turned in it always touches both edges and the bottom. A Doric column has twenty, which meet in sharp edges. Their shallow hollow is drawn from the middle of a square that stands on the flute.', 'es-MX': 'A la izquierda, una columna cortada de través. A la derecha, una estría ampliada. La columna jónica tiene veinticuatro estrías con un filete plano entre ellas, y cada una es medio círculo, así que la escuadra del carpintero, al girar dentro, toca siempre los dos bordes y el fondo. La dórica tiene veinte, que se juntan en aristas. Su hueco poco profundo se traza desde el centro de un cuadrado levantado sobre la estría.' },
  plates: [['ionic', {}, 'Ionic: 24 flutes, each a half circle, in which a carpenter’s square can turn.', 'Jónica: 24 estrías, cada una medio círculo, en que puede girar una escuadra.'], ['doric', { order: 'doric' }, 'Doric: 20 flutes, each drawn from the middle of a square.', 'Dórica: 20 estrías, cada una trazada desde el centro de un cuadrado.']],
});
//== corinthian-capital
const X = 112; const TOP = 34; const T = 128; const Q = [290, 112]; const K = 70;
const leaf = (x, y, w, h) => path(`M ${at(x - w * 0.3)} ${at(y)} C ${at(x - w * 0.75)} ${at(y - h * 0.5)} ${at(x - w * 0.55)} ${at(y - h * 0.95)} ${at(x)} ${at(y - h)} C ${at(x + w * 0.55)} ${at(y - h * 0.95)} ${at(x + w * 0.75)} ${at(y - h * 0.5)} ${at(x + w * 0.3)} ${at(y)} Z`, { fill: '#fff', 'stroke-width': 1.3 }) + path(`M ${at(x)} ${at(y)} L ${at(x)} ${at(y - h * 0.9)}`, THIN);
const curl = (c, r, d, from) => trace(curve((a) => polar(c, d > 0 ? from + a : 180 - from - a, r * (1 - a / 640)), 0, 520, 60), { 'stroke-width': 1.7 });
const FIGURE = FIG({
  about: 'The Corinthian capital from the front, and its abacus from above.',
  size: [372, 240], title: 'The Corinthian capital',
  selects: [{ key: 'show', values: ['all', 'low', 'second', 'stalks', 'abacus'], names: ['all', 'the lowest leaves', 'the second leaves', 'the stalks and volutes', 'the abacus'], at: 'all', label: 'Mark' }],
  place() {
    const side = Math.SQRT2; const deep = side / 9; const r = ((side / 2) ** 2 + deep ** 2) / (2 * deep); const h = side / 2; const corners = [[-h, -h], [h, -h], [h, h], [-h, h]]; return { side, deep, r, corners, parts: [2 / 7, 2 / 7, 2 / 7, 1 / 7] };
  },
  measure: (p, s) => ({ side: p.side, deep: p.deep, show: s.show, tall: p.parts.reduce((a, b) => a + b, 0) }),
  claims: (p, s, n) => [['the diagonal is twice the height', far(p.corners[0], p.corners[2]), 2], ['three equal parts and the abacus make one thickness', n.tall, 1], ['the arc goes through the corners', p.r - Math.sqrt(p.r ** 2 - (p.side / 2) ** 2), p.deep]],
  draw(p, s) {
    const o = []; const h = T / 7; const y = (k) => TOP + T - k * h * 2; const neck = (T * 5) / 12; const lip = T * 0.46; const half = (p.side * T) / 2; const hot = (k) => (s.show === k ? 0.3 : 0);
    o.push(poly([[X - neck, y(0)], [X + neck, y(0)], [X + T / 2 - 4, 236], [X - T / 2 + 4, 236]], STONE), poly([[X - neck, y(0)], [X + neck, y(0)], [X + lip, y(3)], [X - lip, y(3)]], STONE));
    if (hot('stalks')) o.push(box(X - half, y(3), half * 2, h * 2, { fill: HI, 'fill-opacity': 0.2, stroke: 'none' })); if (hot('second')) o.push(box(X - half, y(2), half * 2, h * 2, { fill: HI, 'fill-opacity': 0.2, stroke: 'none' })); if (hot('low')) o.push(box(X - half, y(1), half * 2, h * 2, { fill: HI, 'fill-opacity': 0.2, stroke: 'none' })); if (hot('abacus')) o.push(box(X - half - 3, TOP - 3, half * 2 + 6, h + 6, { fill: HI, 'fill-opacity': 0.25, stroke: 'none' }));
    [-1, 1].forEach((d) => o.push(path(`M ${at(X + d * 14)} ${at(y(1.6))} Q ${at(X + d * 30)} ${at(y(2.6))} ${at(X + d * (half - 14))} ${at(y(3) + 4)}`, { 'stroke-width': 1.7 }), curl([X + d * (half - 13), y(3) + 13], 11, d, 90), path(`M ${at(X + d * 14)} ${at(y(1.6))} Q ${at(X + d * 18)} ${at(y(2.6))} ${at(X + d * 11)} ${at(y(3) + 6)}`, { 'stroke-width': 1.4 }), curl([X + d * 9, y(3) + 11], 6, -d, 90)));
    [-1, 0, 1].forEach((k) => o.push(leaf(X + k * 36, y(0), 34, h * 4))); [-1.5, -0.5, 0.5, 1.5].forEach((k) => o.push(leaf(X + k * 29, y(0), 27, h * 2)));
    o.push(box(X - half, TOP, half * 2, h, { ...STONE, fill: '#fff', 'fill-opacity': 1 }), circle(X, TOP + h / 2, h / 2, { fill: '#fff', 'stroke-width': 1.4 }), circle(X, TOP + h / 2, 2.5, { fill: 'currentColor', stroke: 'none' }), dim([X - half, 24], [X + half, 24], ''), dim([X + half + 8, TOP], [X + half + 8, y(0)], '', [0, 0]), small(X, 18, '1.41 thicknesses'));
    const c = p.corners.map((q) => add(Q, q, K)); o.push(path(`M ${c[0].map(at).join(' ')} ${[1, 2, 3, 0].map((i) => `A ${at(p.r * K)} ${at(p.r * K)} 0 0 0 ${c[i].map(at).join(' ')}`).join(' ')} Z`, STONE), poly(c, DOTS), circle(...Q, (K * 5) / 12, { ...STONE, 'fill-opacity': 0.15 }), circle(...Q, K / 2, DOTS), seg(c[0], c[2], { stroke: HI, 'stroke-width': 1.4 }), small(Q[0], 196, 'the abacus from above'), small(Q[0], 212, 'red: twice the height', { fill: HI })); return o;
  },
  say: (n) => ({ all: 'The capital is as high as the column is thick. One seventh is the abacus, and the rest is three equal parts.', low: 'The lowest leaves take the first of the three equal parts.', second: 'The second leaves rise to the top of the second part.', stalks: 'In the third part the stalks bend outward into volutes under the corners.', abacus: 'The abacus is a seventh of the height. Its sides bend inward by a ninth of their length.' })[n.show],
  table: ['Measure', 'In thicknesses of the column'], rows: (n) => [['Height of the capital', '1'], ['Height of the abacus', '1/7'], ['Height of each of the three parts', '2/7'], ['From corner to corner', '2'], ['Side of the abacus', num(n.side, 3)], ['Bend of the side', num(n.deep, 3)]],
  summary: { en: 'The Corinthian capital is as high as the column is thick. The abacus on top is one seventh of that. Below it are three equal parts: low leaves, higher leaves, and the stalks that end in volutes under the four corners. At the right the abacus is seen from above: its diagonal, in red, is twice the height of the capital, and its sides curve inward by one ninth.', 'es-MX': 'El capitel corintio es tan alto como gruesa es la columna. El ábaco de arriba es la séptima parte. Debajo hay tres partes iguales: hojas bajas, hojas más altas y los tallos que terminan en volutas bajo las cuatro esquinas. A la derecha se ve el ábaco desde arriba: su diagonal, en rojo, es el doble de la altura del capitel, y sus lados se curvan hacia adentro un noveno.' },
  plates: [['front-and-plan', {}, 'The Corinthian capital from the front, and its abacus from above.', 'El capitel corintio de frente, y su ábaco visto desde arriba.'], ['abacus', { show: 'abacus' }, 'The abacus is one seventh of the height, and its diagonal twice the height.', 'El ábaco es la séptima parte de la altura, y su diagonal el doble de ella.']],
});
//== timber-to-stone
const WOOD = { fill: '#b98a4e', 'fill-opacity': 0.35, 'stroke-width': 1.2 };
const FIGURE = FIG({
  about: 'How the ends of wooden beams became the triglyphs of a stone temple.',
  size: [372, 236], title: 'From timber to stone',
  steps: { max: 4, everyMs: 1900 },
  place(s) { return { x: [58, 186, 314], k: Math.round(s.step), w: 40 }; },
  measure: (p) => ({ k: p.k, gap: p.x[1] - p.x[0] - p.w }),
  claims: (p) => [['the beams are evenly spaced', p.x[1] - p.x[0], p.x[2] - p.x[1]]],
  draw(p) {
    const o = []; const k = p.k; const stone = k === 4; const M = stone ? STONE : WOOD; const y0 = 178; const h = 60;
    o.push(box(12, y0, 348, 30, M)); [122, 250].forEach(() => 0); p.x.forEach((x) => o.push(poly([[x - 19, 234], [x + 19, 234], [x + 17, y0 + 30], [x - 17, y0 + 30]], M)));
    if (k >= 1) o.push(box(12, y0 - h, 348, h, { ...(stone ? STONE : WOOD), 'fill-opacity': stone ? 0.04 : 0.14 }));
    p.x.forEach((x) => {
      if (k <= 1) { o.push(poly([[x - 20, y0 - h], [x - 6, y0 - h - 14], [x + 34, y0 - h - 14], [x + 20, y0 - h]], WOOD), poly([[x + 20, y0 - h], [x + 34, y0 - h - 14], [x + 34, y0 - 14], [x + 20, y0]], { ...WOOD, 'fill-opacity': 0.6 })); }
      o.push(box(x - 20, y0 - h, 40, h, { ...M, ...(k === 3 ? { fill: WATER, 'fill-opacity': 0.5 } : k === 2 ? { 'fill-opacity': 0.55 } : k < 2 ? { fill: '#d9b98a', 'fill-opacity': 1 } : { 'fill-opacity': 0.14 }) }));
      if (k <= 2) o.push(circle(x, y0 - h / 2, 11, THIN), circle(x, y0 - h / 2, 5, THIN));
      if (k >= 3) [-1, 1].forEach((d) => { o.push(poly([[x + d * 6.7 - 3.4, y0 - h + 5], [x + d * 6.7 + 3.4, y0 - h + 5], [x + d * 6.7 + 3.4, y0], [x + d * 6.7 - 3.4, y0]], { fill: 'currentColor', 'fill-opacity': 0.35, stroke: 'none' }), box(x + d * 18.3 - 1.7, y0 - h + 5, 3.4, h - 5, { fill: 'currentColor', 'fill-opacity': 0.35, stroke: 'none' })); });
      if (stone) o.push(box(x - 20, y0, 40, 4, STONE), [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((g) => poly([[x + g * 6.7 - 1.6, y0 + 4], [x + g * 6.7 + 1.6, y0 + 4], [x + g * 6.7 + 2.4, y0 + 10], [x + g * 6.7 - 2.4, y0 + 10]], { fill: 'currentColor', stroke: 'none' })));
    });
    if (k >= 2) { o.push(box(6, y0 - h - 34, 360, 22, stone ? STONE : WOOD)); [58, 122, 186, 250, 314].forEach((x) => o.push(poly([[x - 20, y0 - h - 12], [x + 20, y0 - h - 12], [x + 20, y0 - h - 6], [x - 20, y0 - h - 6]], stone ? { ...STONE, 'fill-opacity': 0.2 } : { ...WOOD, 'fill-opacity': 0.7 }))); }
    o.push(small(186, 24, ['the main beam lies on the columns, and the tie-beams on it', 'the space between the beams is closed up', 'the ends are cut off flush with the wall', 'boards are fastened on the ends and painted with blue wax', 'the same in stone: triglyphs, and metopes between them'][k], { 'font-size': 13 })); return o;
  },
  say: (n) => ['Tie-beams lie across the main beam, and their ends stick out from the wall.', 'The carpenters close up the space between the beams.', 'They cut off the ends, but the cut wood looks ugly.', 'They nail boards on the ends, shaped as triglyphs are now, and paint them with blue wax.', 'The masons copy it all in stone. The board is the triglyph, and the space between is the metope.'][n.k],
  table: ['In timber', 'In stone'], rows: () => [['End of a tie-beam, with its board', 'Triglyph'], ['Space between two beams', 'Metope'], ['End of a principal rafter', 'Mutule']],
  summary: { en: 'Five steps. Beams lie across the main beam and stick out. The wall between them is closed. The ends are cut off. Boards painted with blue wax hide the cuts. At last masons carve the same in stone, with triglyphs where the boards were, metopes between them, and slabs under the cornice where the rafters came out.', 'es-MX': 'Cinco pasos. Las vigas descansan sobre la viga maestra y sobresalen. Se cierra el muro entre ellas. Se cortan los extremos. Unas tablas pintadas con cera azul ocultan los cortes. Al final los canteros labran lo mismo en piedra: triglifos donde estaban las tablas, metopas entre ellos, y losas bajo la cornisa donde salían los pares.' },
  plates: [['in-stone', {}, 'In stone: triglyphs where the ends of the beams were, metopes between.', 'En piedra: triglifos donde estaban los extremos de las vigas, y metopas entre ellos.'], ['in-timber', { step: 0 }, 'In timber: the ends of the tie-beams stick out over the main beam.', 'En madera: los extremos de las vigas sobresalen de la viga maestra.'], ['blue-boards', { step: 3 }, 'Boards painted with blue wax cover the cut ends.', 'Unas tablas pintadas con cera azul cubren los extremos cortados.']],
});
//== doric-front
const FRONT = { diastyle: { 4: 27, 6: 42, side: 3, mid: 4 }, systyle: { 4: 19.5, 6: 29.5, side: 2, mid: 3 } };
const FIGURE = FIG({
  about: 'The front of a Doric temple, whose every measure is counted in modules.',
  size: [372, 232], title: 'The front of a Doric temple',
  selects: [{ key: 'kind', values: ['diastyle', 'systyle'], names: ['diastyle', 'systyle'], at: 'diastyle', label: 'Spacing' }, { key: 'cols', values: ['4', '6'], names: ['four', 'six'], at: '6', label: 'Columns' }],
  checks: [{ key: 'edge', at: false, label: 'Triglyph at the very corner' }],
  place(s) {
    const f = FRONT[s.kind]; const n = Number(s.cols); const P = 2.5; const gaps = Array.from({ length: n - 1 }, (_, i) => (i === (n - 2) / 2 ? f.mid : f.side)); const axis = [0]; gaps.forEach((g) => axis.push(axis[axis.length - 1] + g * P)); const span = axis[n - 1];
    const tri = []; for (let k = 0; k <= Math.round(span / P); k += 1) tri.push(k * P); if (s.edge) { tri[0] = -0.5; tri[tri.length - 1] = span + 0.5; } return { n, axis: axis.map((a) => a - span / 2), tri: tri.map((a) => a - span / 2), wide: span + 2, rule: f[n], span };
  },
  measure: (p, s) => ({ wide: p.wide, n: p.n, tri: p.tri.length, kind: s.kind, edge: s.edge, metope: p.tri[1] - p.tri[0] - 1, corner: p.wide / 2 - (p.tri[p.tri.length - 1] + 0.5) }),
  claims: (p, s, n) => [['the front has as many modules as he says', n.wide, p.rule], ['the other metopes are a module and a half', p.tri[2] - p.tri[1] - 1, 1.5], s.edge ? ['the metope at the corner is too broad by half a triglyph', n.metope, 2] : ['half a metope is left at the corner', n.corner, 0.5]],
  draw(p, s) {
    const u = Math.min(350 / (p.wide + 2), 9.3); const X = 186; const Y = 212; const x = (v) => X + v * u; const y = (v) => Y - v * u; const o = []; const W = p.wide / 2;
    o.push(box(x(-W - 0.6), Y, (p.wide + 1.2) * u, 4, STONE), box(x(-W - 1.2), Y + 4, (p.wide + 2.4) * u, 4, STONE));
    p.axis.forEach((a) => o.push(shaft(x(a), Y, 13 * u, 2 * u, (5 / 3) * u), poly([[x(a - 5 / 6), y(13.33)], [x(a + 5 / 6), y(13.33)], [x(a + 13 / 12), y(13.67)], [x(a - 13 / 12), y(13.67)]], STONE), box(x(a - 5 / 6), y(13.33), (5 / 3) * u, u / 3, STONE), box(x(a - 13 / 12), y(14), (13 / 6) * u, u / 3, STONE)));
    o.push(box(x(-W), y(15), p.wide * u, u, STONE), box(x(-W), y(16.5), p.wide * u, 1.5 * u, STONE));
    p.tri.forEach((a, i) => { const end = i === 0 || i === p.tri.length - 1; o.push(box(x(a - 0.5), y(16.5), u, 1.5 * u, { fill: s.edge && end ? HI : 'currentColor', 'fill-opacity': 0.7, stroke: 'none' })); if (u > 7) [-1, 1].forEach((d) => o.push(seg([x(a + d / 6), y(16.3)], [x(a + d / 6), y(15)], { stroke: '#fff', 'stroke-width': 0.8 }))); });
    o.push(box(x(-W - 2 / 3), y(17), (p.wide + 4 / 3) * u, u / 2, STONE), poly([[x(-W - 2 / 3), y(17)], [x(W + 2 / 3), y(17)], [X, y(17 + p.wide / 9 + 0.5)]], STONE)); return o;
  },
  say: (n) => (n.edge ? 'With a triglyph at the very corner, the metope beside it is two modules broad and no longer square.' : `${n.n === 4 ? 'Four' : 'Six'} columns, ${n.kind}: the front is divided into ${whole(n.wide)} modules, and every metope is square.`),
  table: ['Measure', 'Modules'], rows: (n) => [['Breadth of the front', whole(n.wide)], ['Thickness of a column', '2'], ['Height of a column', '14'], ['Triglyphs in the front', String(n.tri)], ['Metope next to the corner one', whole(n.metope)]],
  summary: { en: 'The front of a Doric temple. Its breadth is divided into a set number of modules: 42 for six columns widely spaced, 27 for four; 29½ and 19½ when they stand closer. A column is two modules thick and fourteen high. A triglyph stands over each column, and others between. If the last triglyph is moved out to the very corner, as Greek builders did, the metope beside it becomes too broad, which is the fault he wants to avoid.', 'es-MX': 'El frente de un templo dórico. Su anchura se divide en un número fijo de módulos: 42 para seis columnas muy separadas, 27 para cuatro; 29½ y 19½ cuando están más juntas. Una columna tiene dos módulos de grueso y catorce de alto. Hay un triglifo sobre cada columna, y otros en medio. Si el último triglifo se lleva hasta la esquina misma, como hacían los griegos, la metopa de al lado queda demasiado ancha, que es el defecto que él quiere evitar.' },
  plates: [['six-diastyle', {}, 'Six columns widely spaced: a front of 42 modules.', 'Seis columnas muy separadas: un frente de 42 módulos.'], ['four-systyle', { kind: 'systyle', cols: '4' }, 'Four columns closer together: a front of 19½ modules.', 'Cuatro columnas más juntas: un frente de 19½ módulos.'], ['corner-triglyph', { edge: true }, 'With triglyphs at the very corners the metopes beside them are too broad.', 'Con triglifos en las esquinas mismas, las metopas de al lado quedan demasiado anchas.']],
});
//== doric-entablature
const M = 70; const X = 186; const Y = 222;
const FIGURE = FIG({
  about: 'The triglyph and its neighbours, measured in sixths of a module.',
  size: [372, 262], title: 'Triglyph and metope',
  selects: [{ key: 'show', values: ['triglyph', 'metope', 'guttae', 'corona'], names: ['the triglyph', 'the metope', 'the guttae', 'the corona'], at: 'triglyph', label: 'Measure' }],
  place() { const edges = [0]; [0.5, 1, 1, 1, 1, 1, 0.5].forEach((w) => edges.push(edges[edges.length - 1] + w)); return { edges, y: { arch: 1, fr: 2.5, cap: 2.5, cor: 3 } }; },
  measure: (p, s) => ({ show: s.show, six: p.edges[7] }),
  claims: (p) => [['two half parts and five whole ones make six', p.edges[7], 6], ['the metope is square', 1.5, p.y.fr - p.y.arch]],
  draw(p, s) {
    const o = []; const x = (v) => X + v * M; const y = (v) => Y - v * M; const on = (k) => (s.show === k ? { stroke: HI, 'stroke-width': 2 } : {});
    o.push(box(8, y(1), 356, M, STONE), box(8, y(1), 356, M / 7, { ...STONE, 'fill-opacity': 0.16 }), box(8, y(2.5), 356, 1.5 * M, { ...STONE, 'fill-opacity': 0.03 }));
    [-2.5, 0, 2.5].forEach((c) => {
      if (Math.abs(c) > 2.4) { const from = Math.max(8, x(c - 0.5)); const to = Math.min(364, x(c + 0.5)); if (to - from > 2) o.push(box(from, y(2.5), to - from, 1.5 * M, { ...STONE, 'fill-opacity': 0.25 })); return; }
      o.push(box(x(-0.5), y(2.5), M, 1.5 * M, { fill: '#fff', 'stroke-width': 1.4, ...on('triglyph') })); const q = (v) => x(-0.5 + v / 6);
      [[0.5 * 0, 0.5], [1.5, 2.5], [3.5, 4.5], [5.5, 6]].forEach(([a, b]) => o.push(box(q(a), y(2.5 - 1 / 6), q(b) - q(a), (1.5 - 1 / 6) * M, { fill: 'currentColor', 'fill-opacity': 0.4, stroke: 'none' })));
      o.push(box(x(-0.5), y(1) + M / 7, M, 4, STONE)); for (let g = 0; g < 6; g += 1) { const a = q(g + 0.5); o.push(poly([[a - 3, y(1) + M / 7 + 4], [a + 3, y(1) + M / 7 + 4], [a + 5, y(1) + M / 7 + M / 6], [a - 5, y(1) + M / 7 + M / 6]], { fill: s.show === 'guttae' ? HI : 'currentColor', stroke: 'none' })); }
    });
    [-1, 1].forEach((d) => { const cx = x(d * 1.25); o.push(box(cx - 0.75 * M, y(2.5), 1.5 * M, 1.5 * M, { 'stroke-width': 1, ...on('metope') })); }); o.push(box(2, y(3), 368, M / 2, { ...STONE, 'fill-opacity': 0.14, ...on('corona') }));
    if (s.show === 'triglyph') { [0, 0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6].forEach((v) => o.push(seg([x(-0.5 + v / 6), y(1.75)], [x(-0.5 + v / 6), y(1.68)], { stroke: HI }))); o.push(dim([x(-0.5), Y + 12], [x(0.5), Y + 12], ''), small(X, Y + 30, '6 parts = 1 module')); }
    if (s.show === 'metope') o.push(dim([x(0.5), Y + 12], [x(2), Y + 12], ''), small(x(1.25), Y + 30, '1½ modules'), dim([x(1.88), y(1)], [x(1.88), y(2.5)], '1½', [-8, 4]));
    if (s.show === 'guttae') o.push(small(X, Y - 12, 'six guttae, a sixth of a module long')); if (s.show === 'corona') o.push(small(X, y(2.75) + 4, 'half a module high, projecting two thirds')); return o;
  },
  say: (n) => ({ triglyph: 'The breadth is six parts: half a channel, then bar and channel in turn, and half a channel again.', metope: 'The metope is as broad as it is high: one module and a half.', guttae: 'Six drops hang under the band, as broad together as the triglyph above.', corona: 'The corona lies over all, half a module high.' })[n.show],
  table: ['Member', 'Modules'], rows: () => [['Triglyph, breadth', '1'], ['Triglyph, height', '1½'], ['Metope, breadth and height', '1½'], ['Architrave with its band', '1'], ['The band', '1/7'], ['Guttae with their strip', '1/6'], ['Corona', '½']],
  summary: { en: 'Part of a Doric entablature. The triglyph is one module broad and one and a half high. Its breadth is six parts: three bars, two whole channels between them, and half a channel at each edge. The metopes beside it are square. Under the band hang six drops. The corona covers all.', 'es-MX': 'Parte de un entablamento dórico. El triglifo tiene un módulo de ancho y uno y medio de alto. Su anchura son seis partes: tres barras, dos canales enteros entre ellas y medio canal en cada borde. Las metopas de al lado son cuadradas. Bajo la banda cuelgan seis gotas. La corona lo cubre todo.' },
  plates: [['triglyph', {}, 'The triglyph: six parts broad, three bars and their channels.', 'El triglifo: seis partes de ancho, tres barras y sus canales.'], ['metope', { show: 'metope' }, 'The metope is square, a module and a half each way.', 'La metopa es cuadrada, de módulo y medio por lado.']],
});
//== cella
const FIGURE = FIG({
  about: 'The plan of a temple’s body, whose divisions follow from its width.',
  size: [372, 236], title: 'Cella and pronaos',
  sliders: [{ key: 'wide', min: 12, max: 60, at: 30, label: 'Width of the temple', tell: (v) => `${num(v, 0)} feet` }],
  place(s) { const w = s.wide; return { w, long: 2 * w, cella: 1.25 * w, front: 0.75 * w, cols: w > 40 ? 4 : w > 20 ? 2 : 0 }; },
  measure: (p) => ({ ...p }),
  claims: (p) => [['cella and pronaos make the length', p.cella + p.front, p.long], ['the pronaos keeps three parts', p.front / (p.w / 4), 3]],
  draw(p) {
    const k = 70 + p.w * 1.4; const u = k / p.w; const L = 2 * k; const X = 186 - L / 2; const Y = 112 - k / 2; const t = Math.max(4, k * 0.06); const o = []; const xw = X + p.front * u;
    const wall = (x, y, w, h) => box(x, y, w, h, DARK); const g = k * 0.16;
    o.push(box(X, Y, L, k, { ...THIN, fill: 'currentColor', 'fill-opacity': 0.05 }), wall(X, Y, L, t), wall(X, Y + k - t, L, t), wall(X + L - t, Y, t, k), wall(xw - t / 2, Y, t, k / 2 - g), wall(xw - t / 2, Y + k / 2 + g, t, k / 2 - g), box(X - 1, Y - 1, t * 1.3, t + 2, DARK), box(X - 1, Y + k - t - 1, t * 1.3, t + 2, DARK));
    if (p.cols) [1, 2].forEach((i) => { const y = Y + (k * i) / 3; o.push(circle(X + t / 2, y, t * 0.75, { fill: HI, stroke: 'none' })); if (p.cols === 4) o.push(circle(X + (p.front * u) / 2, y, t * 0.6, { fill: HI, 'fill-opacity': 0.55, stroke: 'none' })); });
    if (p.cols) [0, 1, 2].forEach((i) => o.push(seg([X + t / 2, Y + (k * i) / 3 + t], [X + t / 2, Y + (k * (i + 1)) / 3 - t], { 'stroke-width': 1.4 })));
    o.push(small(xw + (p.cella * u) / 2, 116, 'cella'), small(X + (p.front * u) / 2, Y + k / 2 + 4, 'pronaos'), dim([X, 214], [xw, 214], `${num(p.front, 1)}`), dim([xw, 214], [X + L, 214], `${num(p.cella, 1)}`), small(186, 232, 'feet')); return o;
  },
  say: (n) => `${n.cols === 0 ? 'Up to twenty feet no columns are needed.' : n.cols === 2 ? 'Above twenty feet, two columns stand between the antae.' : 'Above forty feet, two more stand inside, and may be more slender.'} The length is ${num(n.long, 0)} feet.`,
  table: ['Part', 'Feet'], rows: (n) => [['Width', num(n.w, 1)], ['Length', num(n.long, 1)], ['Cella', num(n.cella, 2)], ['Pronaos', num(n.front, 2)]],
  summary: { en: 'The plan of a temple without its outer columns. The length is twice the width. The cella takes one and a quarter widths, with the wall of the door; the pronaos in front keeps the other three quarters. When the temple is more than twenty feet wide, two columns stand in the opening. Above forty feet, two more stand behind them.', 'es-MX': 'La planta de un templo sin sus columnas exteriores. El largo es el doble del ancho. La cela toma un ancho y cuarto, con el muro de la puerta; el pronaos, al frente, conserva los otros tres cuartos. Si el templo tiene más de veinte pies de ancho, dos columnas se levantan en la abertura. Con más de cuarenta pies, otras dos se levantan detrás.' },
  plates: [['thirty-feet', {}, 'A temple thirty feet wide: two columns between the antae.', 'Un templo de treinta pies de ancho: dos columnas entre las antas.'], ['fifty-feet', { wide: 50 }, 'Fifty feet wide: two more columns inside.', 'Cincuenta pies de ancho: dos columnas más adentro.']],
});
//== doorway
const FIGURE = FIG({
  about: 'The opening of a temple’s door, found from the height of the ceiling.',
  size: [372, 300], title: 'The doorway of a temple',
  selects: [{ key: 'style', values: ['doric', 'ionic'], names: ['Doric', 'Ionic'], at: 'doric', label: 'Style' }],
  sliders: [{ key: 'high', min: 18, max: 45, at: 28, label: 'From floor to ceiling', tell: (v) => `${num(v, 0)} feet` }],
  place(s) {
    const door = (s.high * 2.5) / 3.5; const low = s.style === 'doric' ? (door * 5.5) / 12 : door / 2.5; const jamb = door / 14; const less = door <= 16 ? 1 / 3 : door <= 25 ? 1 / 4 : door <= 30 ? 1 / 8 : 0; return { high: s.high, door, low, jamb, less, top: low - less * jamb, up: (jamb * 13) / 14 };
  },
  measure: (p, s) => ({ ...p, style: s.style }),
  claims: (p, s) => [['the opening is two and a half parts of three and a half', p.door / p.high, 5 / 7], s.style === 'ionic' ? ['the breadth is one part of two and a half', p.low / p.door, 0.4] : ['the breadth is five and a half twelfths', (p.low / p.door) * 12, 5.5]],
  draw(p, s) {
    const u = 5.6; const X = 150; const Y = 284; const y = (v) => Y - v * u; const o = []; const a = p.low / 2; const b = p.top / 2; const j = p.jamb; const J = p.up; const H = p.door;
    o.push(seg([12, Y], [288, Y], BOLD), seg([12, y(p.high)], [288, y(p.high)], BOLD), poly([[X - a * u, Y], [X + a * u, Y], [X + b * u, y(H)], [X - b * u, y(H)]], { ...WASH, 'fill-opacity': 0.16 }));
    [-1, 1].forEach((d) => o.push(poly([[X + d * a * u, Y], [X + d * (a + j) * u, Y], [X + d * (b + J) * u, y(H + J)], [X + d * b * u, y(H)]], STONE))); o.push(poly([[X - (b + J) * u, y(H + J)], [X + (b + J) * u, y(H + J)], [X + b * u, y(H)], [X - b * u, y(H)]], STONE), box(X - (b + J) * u, y(H + 2 * J), (b + J) * 2 * u, J * u, STONE), box(X - (b + J * 1.7) * u, y(H + 2.7 * J), (b + J * 1.7) * 2 * u, J * 0.7 * u, STONE));
    if (s.style === 'ionic') [-1, 1].forEach((d) => o.push(poly([[X + d * (b + J) * u, y(H + 2 * J)], [X + d * (b + J * 1.66) * u, y(H + 2 * J)], [X + d * (b + J * 1.5) * u, y(H)], [X + d * (b + J) * u, y(H)]], { ...STONE, 'fill-opacity': 0.3 })));
    o.push(seg([X, Y], [X, y(H)], THIN), person(X + (a + j) * u + 26, Y, 5.6 * u), dim([310, Y], [310, y(p.high)], '3½', [8, 4]), dim([24, Y], [24, y(H)], '2½', [8, 4], { stroke: HI })); return o;
  },
  say: (n) => `The opening is ${num(n.door, 1)} feet high and ${num(n.low, 1)} broad${n.less ? `, and narrower at the top by ${n.less > 0.3 ? 'a third' : n.less > 0.2 ? 'a quarter' : 'an eighth'} of the jamb` : ', and its sides are upright'}.`,
  table: ['Measure', 'Feet'], rows: (n) => [['Floor to ceiling', num(n.high, 1)], ['Height of the opening', num(n.door, 2)], ['Breadth at the bottom', num(n.low, 2)], ['Breadth at the top', num(n.top, 2)], ['Breadth of the jamb', num(n.jamb, 2)]],
  summary: { en: 'The height from floor to ceiling is divided into three and a half parts, and the opening of the door takes two and a half. A Doric door is five and a half twelfths of its height in breadth, an Ionic one two fifths. The top is made a little narrower, but less so as doors grow higher, and the highest have upright sides. For the Ionic door he makes the jamb a fourteenth of the height. He gives none for the Doric, and we use the same.', 'es-MX': 'La altura del piso al techo se divide en tres partes y media, y el vano de la puerta toma dos y media. Una puerta dórica tiene de ancho cinco doceavos y medio de su altura; una jónica, dos quintos. Arriba se hace un poco más angosta, pero menos cuanto más alta es la puerta, y las más altas tienen los lados a plomo. En la puerta jónica la jamba es un catorceavo de la altura. Para la dórica no da medida, y usamos la misma.' },
  plates: [['doric', {}, 'A Doric doorway under a ceiling of 28 feet.', 'Una puerta dórica bajo un techo de 28 pies.'], ['ionic', { style: 'ionic' }, 'An Ionic doorway is narrower, and has brackets at the sides.', 'Una puerta jónica es más angosta y tiene ménsulas a los lados.']],
});
//== tuscan-temple
const FIGURE = FIG({
  about: 'The plan of a Tuscan temple with its three cells or with wings.',
  size: [372, 300], title: 'The Tuscan temple',
  selects: [{ key: 'plan', values: ['cells', 'wings'], names: ['three cells', 'one cell and two wings'], at: 'cells', label: 'Plan' }],
  place() { return { long: 6, wide: 5, cut: [0, 1.5, 3.5, 5], high: 5 / 3, thick: 5 / 21 }; },
  measure: (p, s) => ({ ...p, plan: s.plan }),
  claims: (p) => [['three, four and three parts of ten', (p.cut[2] - p.cut[1]) / (p.wide / 10), 4], ['the side cells have three', (p.cut[1] - p.cut[0]) / (p.wide / 10), 3], ['a column is seven thicknesses high', p.high / p.thick, 7]],
  draw(p, s) {
    const u = 42; const X = 186 - 2.5 * u; const Y = 14; const x = (v) => X + v * u; const y = (v) => Y + v * u; const t = 6; const o = [box(X - 8, Y - 6, 5 * u + 16, 6 * u + 12, { ...THIN, fill: 'currentColor', 'fill-opacity': 0.05 })]; const wall = (a, b, c, d) => box(Math.min(a, c) - t / 2, Math.min(b, d) - t / 2, Math.abs(c - a) + t, Math.abs(d - b) + t, DARK);
    o.push(wall(x(0), y(0), x(5), y(0)), wall(x(0), y(0), x(0), y(3)), wall(x(5), y(0), x(5), y(3)), wall(x(1.5), y(0), x(1.5), y(3)), wall(x(3.5), y(0), x(3.5), y(3)));
    const front = (a, b) => { const m = (a + b) / 2; const g = (b - a) * 0.22; o.push(wall(x(a), y(3), x(m - g), y(3)), wall(x(m + g), y(3), x(b), y(3))); }; front(1.5, 3.5); if (s.plan === 'cells') { front(0, 1.5); front(3.5, 5); }
    [4.45, 5.9].forEach((v, r) => p.cut.forEach((c) => o.push(circle(x(c), y(v), (p.thick / 2) * u + 1.5, { fill: HI, stroke: 'none', 'fill-opacity': r ? 1 : 0.6 }))));
    o.push(small(x(0.75), y(1.5), s.plan === 'cells' ? 'cell' : 'wing'), small(x(2.5), y(1.5), 'cell'), small(x(4.25), y(1.5), s.plan === 'cells' ? 'cell' : 'wing'), dim([x(5) + 24, y(0)], [x(5) + 24, y(3)], '3', [8, 4]), dim([x(5) + 24, y(3)], [x(5) + 24, y(6)], '3', [8, 4]), [[0, 1.5, '3'], [1.5, 3.5, '4'], [3.5, 5, '3']].map(([a, b, q]) => dim([x(a), y(6) + 14], [x(b), y(6) + 14], '') + small(x((a + b) / 2), y(6) + 29, q))); return o;
  },
  say: (n) => (n.plan === 'cells' ? 'The ground is six parts long and five broad. The inner half holds three cells, the front half two rows of columns.' : 'With one cell, the two side spaces are open wings.'),
  table: ['Measure', 'In parts of the length, which is 6'], rows: (n) => [['Width', '5'], ['Middle cell', '2'], ['Each side cell', '1½'], ['Height of a column', num(n.high, 2)], ['Thickness of a column', num(n.thick, 2)]],
  summary: { en: 'The plan of a Tuscan temple with its front below. The length is six parts and the width five. The inner half is for the cells: the width is cut into ten, and the middle cell takes four, the others three each. In the front half stand two rows of four columns, in line with the walls. A column is a third of the width high, and seven times its own thickness.', 'es-MX': 'La planta de un templo toscano con el frente abajo. El largo tiene seis partes y el ancho cinco. La mitad interior es para las celdas: el ancho se corta en diez, y la celda central toma cuatro y las otras tres cada una. En la mitad del frente hay dos filas de cuatro columnas, en línea con los muros. La columna mide de alto un tercio del ancho, siete veces su grueso.' },
  plates: [['three-cells', {}, 'The Tuscan temple: three cells behind, two rows of columns in front.', 'El templo toscano: tres celdas atrás y dos filas de columnas al frente.'], ['wings', { plan: 'wings' }, 'The same with one cell and two open wings.', 'El mismo con una celda y dos alas abiertas.']],
});
//== round-temple
const FIGURE = FIG({
  about: 'Two kinds of round temple, from the side and from above.',
  size: [372, 268], title: 'Round temples',
  selects: [{ key: 'kind', values: ['peripteral', 'monopteral'], names: ['peripteral, with a cella', 'monopteral, without'], at: 'peripteral', label: 'Temple' }],
  place(s) {
    if (s.kind === 'monopteral') { const H = 1; return { D: 1, H, t: H / 10, n: 12, steps: 1 / 3 }; }
    // The cella’s outer wall is a fifth of the breadth in from the edge; its inner diameter is the height of a column; its wall as thick as a column.
    const H = (3 / 5) / 1.2; return { D: 1, H, t: H / 10, n: 18, inner: H, outer: 3 / 5, wall: H / 10, steps: 0.08 };
  },
  measure: (p, s) => ({ ...p, kind: s.kind }),
  claims: (p, s) => [['a column is ten thicknesses high', p.H / p.t, 10], s.kind === 'peripteral' ? ['the cella is a fifth in from the edge', (p.D - p.outer) / 2, 1 / 5] : ['columns as high as the stylobate is broad', p.H, p.D], s.kind === 'peripteral' && ['the cella is as wide inside as a column is high', p.outer - 2 * p.wall, p.H]].filter(Boolean),
  draw(p, s) {
    const u = s.kind === 'peripteral' ? 172 : 118; const X = 100; const Y = 236; const o = []; const R = (p.D * u) / 2; const st = p.steps * u; const base = Y - st; const top = base - p.H * u; const c = (p.D / 2 - p.t * 0.8) * u;
    if (s.kind === 'peripteral') o.push(box(X - R - 14, Y - st / 3, 2 * R + 28, st / 3, STONE), box(X - R - 7, Y - (2 * st) / 3, 2 * R + 14, st / 3, STONE), box(X - R, base, 2 * R, st / 3, STONE), box(X - (p.outer * u) / 2, top, p.outer * u, p.H * u, { ...STONE, 'fill-opacity': 0.18 }), box(X - 11, base - p.H * u * 0.66, 22, p.H * u * 0.66, { fill: '#fff', 'stroke-width': 1.2 }));
    else o.push(box(X - R, base, 2 * R, st, STONE), ...[0, 1, 2, 3, 4].map((i) => box(X - 24, Y - (st * (i + 1)) / 5, 48, st / 5, { ...THIN, fill: '#fff' })));
    const w = p.t * u; for (let i = 0; i < p.n; i += 1) { const a = (i + 0.5) * (360 / p.n); const x = X + Math.cos(a * RAD) * c; if (Math.sin(a * RAD) > 0) o.push(shaft(x, base, p.H * u, w, (w * 5) / 6, { fill: '#fff', 'fill-opacity': 1, 'stroke-width': 1 })); }
    const e = (p.t / 2) * u; const ent = e * 2.4; o.push(box(X - R + 2, top - ent, 2 * R - 4, ent, STONE)); const dome = (s.kind === 'peripteral' ? 0.36 : 0.3) * u; o.push(path(`M ${at(X - R - 2)} ${at(top - ent)} Q ${at(X - R * 0.45)} ${at(top - ent - dome * 0.8)} ${at(X)} ${at(top - ent - dome)} Q ${at(X + R * 0.45)} ${at(top - ent - dome * 0.8)} ${at(X + R + 2)} ${at(top - ent)} Z`, STONE), circle(X, top - ent - dome - 5, 5, STONE));
    const Q = [286, 130]; const v = s.kind === 'peripteral' ? 144 : 112; o.push(circle(...Q, v / 2, STONE)); for (let i = 0; i < p.n; i += 1) o.push(circle(...polar(Q, (i + 0.5) * (360 / p.n), v * (p.D / 2 - p.t * 0.8)), v * p.t * 0.5, { fill: HI, stroke: 'none' }));
    if (s.kind === 'peripteral') { const r = (v * (p.outer - p.wall)) / 2; o.push(arc(Q, r, -72, 252, { stroke: 'currentColor', 'stroke-width': v * p.wall, opacity: 0.75 }), small(Q[0], Q[1] + 4, 'cella')); } o.push(small(Q[0], 246, 'from above')); return o;
  },
  say: (n) => (n.kind === 'peripteral' ? 'The wall of the cella stands a fifth of the breadth in from the edge. Inside, the cella is as wide as a column is high.' : 'The columns are as high as the platform is broad, and ten times as high as they are thick.'),
  table: ['Measure', 'As a part of the platform’s breadth'], rows: (n) => (n.kind === 'peripteral' ? [['Height of a column', '1/2'], ['Thickness of a column', '1/20'], ['Cella, outside', '3/5'], ['Cella, inside', '1/2']] : [['Height of a column', '1'], ['Thickness of a column', '1/10'], ['Steps and platform', '1/3']]),
  summary: { en: 'A round temple from the side, and its plan. The peripteral kind has a round cella inside its ring of columns. The wall of the cella is a fifth of the breadth in from the edge, and we take it as thick as a column; then a column is half as high as the platform is broad. The monopteral kind has columns only, as high as the platform is broad, on a raised platform with steps. He does not say how many columns; we draw eighteen and twelve.', 'es-MX': 'Un templo redondo visto de lado, y su planta. El períptero tiene una cela redonda dentro de su anillo de columnas. El muro de la cela está a un quinto de la anchura desde el borde, y lo tomamos tan grueso como una columna; entonces la columna mide de alto la mitad de la anchura de la plataforma. El monóptero sólo tiene columnas, tan altas como ancha es la plataforma, sobre un zócalo con gradas. Él no dice cuántas columnas; dibujamos dieciocho y doce.' },
  plates: [['peripteral', {}, 'A round temple with a cella inside its ring of columns.', 'Un templo redondo con una cela dentro de su anillo de columnas.'], ['monopteral', { kind: 'monopteral' }, 'A round temple of columns only, on a raised platform.', 'Un templo redondo sólo de columnas, sobre un zócalo.']],
});
