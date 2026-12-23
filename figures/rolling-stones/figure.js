// Three ways to roll a stone from the quarry to Ephesus, of which the third failed.
// No dependency: the figure's folder is all it needs. Made from its source by the edition's figure kit.
(() => {
  'use strict';

  // ---- Drawing: each function returns a piece of SVG, as text. The live figure and its still plates use the same ones. ----

  const SANS = "Seravek, 'Gill Sans Nova', Ubuntu, Calibri, 'DejaVu Sans', sans-serif";
  const SERIF = "Charter, 'Bitstream Charter', 'Sitka Text', Cambria, 'Iowan Old Style', Georgia, serif";
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const at = (v) => String(Math.round(v * 100) / 100);
  const attrs = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== false).map(([k, v]) => ` ${k}="${esc(typeof v === 'number' ? at(v) : v)}"`).join('');
  const tag = (name, o, inside) => `<${name}${attrs(o)}${inside === undefined ? ' /' : ''}>${inside === undefined ? '' : `${inside}</${name}>`}`;
  const line = (x1, y1, x2, y2, o = {}) => tag('line', { x1, y1, x2, y2, stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const circle = (cx, cy, r, o = {}) => tag('circle', { cx, cy, r, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const path = (d, o = {}) => tag('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.2, ...o });
  const poly = (points, o = {}) => path(`M ${points.map(([x, y]) => `${at(x)} ${at(y)}`).join(' L ')} Z`, o);
  /** `s` is marked-up text already: plain words go through `esc` first. */
  const text = (x, y, s, o = {}) => tag('text', { x, y, 'font-family': SANS, 'font-size': 14, fill: 'currentColor', ...o }, s);
  const QUIET = '#5d6470';

  // ---- Shared by the figures of Vitruvius: points found from a state, measures drawn beside what they measure, and a column of any proportion. ----

  const RAD = Math.PI / 180;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const inner = (a, b) => a[0] * b[0] + a[1] * b[1];
  const outer = (a, b) => a[0] * b[1] - a[1] * b[0];
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const unit = (v) => { const n = Math.hypot(...v); return [v[0] / n, v[1] / n]; };
  /** From `a`, `d` along the direction `deg`: 0 looks right and 90 looks up. */
  const polar = (a, deg, d) => [a[0] + Math.cos(deg * RAD) * d, a[1] - Math.sin(deg * RAD) * d];
  /** Where the line through `a` along `u` meets the line through `c` along `v`. */
  const cross = (a, u, c, v) => add(a, u, outer(sub(c, a), v) / outer(u, v));
  /** The foot of the perpendicular let fall from `q` on the line through `a` along `u`. */
  const foot = (q, a, u) => add(a, u, inner(sub(q, a), u) / inner(u, u));
  const area = (...c) => Math.abs(c.reduce((sum, a, i) => sum + outer(a, c[(i + 1) % c.length]), 0)) / 2;
  const curve = (f, from, to, n = 72) => Array.from({ length: n + 1 }, (_, i) => f(from + ((to - from) * i) / n));
  const trace = (points, o = {}) => path(`M ${points.map(([x, y]) => `${at(x)} ${at(y)}`).join(' L ')}`, { 'stroke-linejoin': 'round', ...o });
  const BOLD = { 'stroke-width': 2.6, 'stroke-linecap': 'round' };
  const THIN = { 'stroke-width': 0.8 };
  const DOTS = { 'stroke-width': 0.9, 'stroke-dasharray': '3 4' };
  const WASH = { fill: 'currentColor', 'fill-opacity': 0.1, stroke: 'none' };
  const spot = (a, r = 2.8) => circle(a[0], a[1], r, { fill: 'currentColor', stroke: 'none' });
  const seg = (a, b, o = {}) => line(a[0], a[1], b[0], b[1], o);
  /** A line with its head at `b`. */
  function arrow(a, b, o = {}) {
    const d = far(a, b);
    if (d < 3) return '';
    const u = unit(sub(b, a));
    const h = Math.min(9, d * 0.6);
    const back = add(b, u, -h);
    const n = [-u[1] * h * 0.42, u[0] * h * 0.42];
    return seg(a, back, { 'stroke-width': 2, ...o }) + poly([b, add(back, n), add(back, n, -1)], { fill: o.stroke ?? 'currentColor', stroke: 'none' });
  }

  const SIDE = { n: [0, -9], s: [0, 20], e: [13, 6], w: [-13, 6], ne: [11, -6], nw: [-11, -6], se: [12, 18], sw: [-12, 18] };
  const num = (v, d = 2) => String(Number(v.toFixed(d)));
  /** A whole number of five figures or more in groups of three: 11,250. */
  const grouped = (v) => { const w = String(Math.round(v)); return w.length > 4 ? w.replace(/\B(?=(\d{3})+$)/g, ',') : w; };
  const deg = (v, d = 1) => `${num(v, d)}°`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const box = (x, y, width, height, o = {}) => tag('rect', { x: at(x), y: at(y), width: at(width), height: at(height), fill: 'none', stroke: 'currentColor', ...o });
  const word = (x, y, q, o = {}) => text(x, y, q, { 'font-size': 13, 'text-anchor': 'middle', ...o });
  const letter = (x, y, q, o = {}) => text(x, y, q, { 'font-family': SERIF, 'font-style': 'italic', 'font-size': 17, 'text-anchor': 'middle', ...o });
  const said1 = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);

  const toward = (a) => [Math.cos(a * RAD), -Math.sin(a * RAD)];
  const course = (d) => Math.atan2(-d[1], d[0]) / RAD;
  const HI = '#c2452d'; const WATER = '#2f7bd0'; const LEAF = '#3d8b4f'; const GOLD = '#b08a00';
  const STONE = { fill: 'currentColor', 'fill-opacity': 0.07, 'stroke-width': 1.3 };
  const DARK = { fill: 'currentColor', 'fill-opacity': 0.75, stroke: 'none' };
  const MARK = { stroke: HI, 'stroke-width': 2.2 };
  const small = (x, y, q, o = {}) => text(x, y, q, { 'font-size': 12, 'text-anchor': 'middle', ...o });
  /** A measure: a thin line from a to b with a stroke at each end, and its words at the side. `off` moves the words from the middle. */
  function dim(a, b, q, off = [0, -6], o = {}) {
    const u = far(a, b) < 1e-6 ? [1, 0] : unit(sub(b, a)); const n = [-u[1] * 4, u[0] * 4]; const m = mix(a, b, 0.5);
    return seg(a, b, { 'stroke-width': 0.9, ...o }) + [a, b].map((c) => seg(add(c, n), add(c, n, -1), { 'stroke-width': 0.9, ...o })).join('') + (q ? small(m[0] + off[0], m[1] + off[1], esc(q), Math.abs(off[0]) > 6 ? { 'text-anchor': off[0] > 0 ? 'start' : 'end' } : {}) : '');
  }
  /** A shaft that stands on `y`: thick below, thinner above. */
  const shaft = (x, y, tall, below, above, o = {}) => poly([[x - below / 2, y], [x + below / 2, y], [x + above / 2, y - tall], [x - above / 2, y - tall]], { ...STONE, ...o });
  /** Fractions as he writes them. */
  const FRACTION = { 0.25: '¼', 0.5: '½', 0.75: '¾', 0.125: '⅛', 0.375: '⅜', 0.625: '⅝', 0.875: '⅞' };
  const whole = (v, d = 2) => { const n = Math.floor(v + 1e-9); const f = FRACTION[Number((v - n).toFixed(4))]; return f ? `${n || ''}${f}` : num(v, d); };
  const feet = (v, d = 2) => `${whole(v, d)} ${Math.abs(v - 1) < 1e-9 ? 'foot' : 'feet'}`;
  const arc = (c, r, from, to, o = {}) => trace(curve((a) => polar(c, a, r), from, to, 40), o);
  /** A small standing figure of a person, `h` high, to show the size of things. */
  const person = (x, y, h, o = {}) => circle(x, y - h * 0.92, h * 0.08, DARK) + path(`M ${at(x)} ${at(y - h * 0.84)} L ${at(x)} ${at(y - h * 0.45)} M ${at(x - h * 0.17)} ${at(y - h * 0.5)} L ${at(x)} ${at(y - h * 0.78)} L ${at(x + h * 0.17)} ${at(y - h * 0.5)} M ${at(x - h * 0.12)} ${at(y)} L ${at(x)} ${at(y - h * 0.45)} L ${at(x + h * 0.12)} ${at(y)}`, { 'stroke-width': 1.6, 'stroke-linecap': 'round', ...o });

  function FIG(spec) {
    const sliders = spec.sliders ?? []; const selects = spec.selects ?? []; const checks = spec.checks ?? []; const steps = spec.steps;
    const list = [...sliders, ...(steps ? [{ key: 'step', min: 0, max: steps.max, step: 1, at: steps.at ?? steps.max }] : [])];
    const [w, h] = spec.size;
    const t = { lang: 'en', title: spec.title, back: 'Back', next: 'Next', again: 'From the start', run: 'Run', stop: 'Stop', count: (k, n) => `${Math.ceil(k)} / ${n}` };
    function draw(s) {
      const p = spec.place(s); const body = [spec.draw(p, s)].flat(4).filter(Boolean); const taken = [];
      const put = typeof spec.put === 'function' ? spec.put(p, s) : spec.put ?? {};
      for (const [name, side] of Object.entries(put)) {
        if (!p[name] || !side) continue;
        const d = SIDE[side] ?? side; const [x, y] = [p[name][0] + d[0], p[name][1] + d[1]];
        if (x < 5 || x > w - 5 || y < 12 || y > h - 1 || taken.some(([a, b]) => Math.abs(a - x) < 11 && Math.abs(b - y) < 13)) continue;
        taken.push([x, y]); spec.seen?.(name, [x, y]);
        const word = spec.as?.[name] ?? name[0];
        body.push(text(x, y, esc(word), { 'font-family': SERIF, 'font-style': 'italic', 'font-size': 17, 'text-anchor': 'middle' }));
      }
      return body.join('');
    }
    const measured = (s) => spec.measure(spec.place(s), s);
    const rowsOf = (n, s) => spec.rows(n, s).map((r) => Object.fromEntries(spec.table.map((q, i) => [q, r[i]])));
    return {
      spec, about: spec.about, size: spec.size, minHeightPx: Math.ceil((448 * h) / w + 56 + 46 * (sliders.length + selects.length + checks.length + (steps ? 1 : 0)) + 8), says: true,
      defaults: Object.fromEntries([...list, ...selects, ...checks].map((c) => [c.key, c.at])),
      parameters: { ...Object.fromEntries(list.map((c) => [c.key, { type: 'number', min: c.min, max: c.max, default: c.at, step: c.step ?? 1 }])), ...Object.fromEntries(selects.map((c) => [c.key, { type: 'enum', values: c.values, default: c.at }])), ...Object.fromEntries(checks.map((c) => [c.key, { type: 'boolean', default: c.at }])) },
      glide: list.map((c) => c.key), glideMs: spec.glideMs ?? 700, text: { en: t }, draw,
      say: (s) => spec.say(measured(s), s), rows: (s) => rowsOf(measured(s), s),
      controls: [
        ...selects.map((c) => ({ type: 'select', key: c.key, label: () => c.label, options: () => c.values.map((v, i) => [v, c.names[i]]), when: c.when, also: c.also })),
        ...sliders.map((c) => ({ type: 'range', key: c.key, min: c.min, max: c.max, step: c.step ?? 1, when: c.when, label: (_, s) => (typeof c.label === 'function' ? c.label(s) : c.label), value: (_, s) => (c.tell ? c.tell(s[c.key], s) : String(s[c.key])) })),
        ...checks.map((c) => ({ type: 'check', key: c.key, label: () => c.label, when: c.when })),
        ...(steps ? [{ type: 'steps', key: 'step', max: steps.max, everyMs: steps.everyMs ?? 1300, words: () => t }] : []),
      ],
      summary: spec.summary, plates: spec.plates.map(([id, params, en, es]) => ({ id, params, label: { en, 'es-MX': es } })),
    };
  }

  const LOADS = {
    shaft: { who: 'Chersiphron', name: 'the shaft of a column', R: 3, half: 14, ours: true },
    architrave: { who: 'Metagenes', name: 'an architrave', R: 6, half: 12 },
    pedestal: { who: 'Paconius', name: 'the pedestal of Apollo', R: 7.5, half: 6, bars: 5.25 },
  };
  const FIGURE = FIG({
    about: 'Three ways to roll a stone from the quarry to Ephesus, of which the third failed.',
    size: [372, 346], title: 'Stones that roll themselves along',
    selects: [{ key: 'load', values: Object.keys(LOADS), names: ['Chersiphron: the shaft itself rolls', 'Metagenes: wheels on the ends of an architrave', 'Paconius: a rope wound round the stone'], at: 'shaft', label: 'Who moves it' }],
    sliders: [{ key: 'gone', min: 0, max: 200, at: 30, label: 'Distance along the road', tell: (v) => feet(v, 0) }],
    place(s) {
      const q = LOADS[s.load]; const U = 6; const G = 312; const x = 104; const turns = s.gone / (2 * Math.PI * q.R); const c = [x, G - q.R * U];
      // The rope of Paconius leaves the top of the coil, farther along the stone at every turn. It is drawn two feet thick, so that the crossing shows.
      const start = -4.2; const along = q.bars ? start + turns * 2 : 0; const extra = q.bars ? (s.gone * q.bars) / q.R : 0;
      return { q, U, G, x, turns, c, along, extra, mark: polar(c, 90 - turns * 360, q.R * U), plan: 104 };
    },
    measure: (p, s) => ({ who: p.q.who, turns: p.turns, gone: s.gone, extra: p.extra, off: p.along, bars: p.q.bars }),
    claims: (p, s) => [['the rim lays itself along the road', p.turns * 2 * Math.PI * p.q.R, s.gone], ...(p.q.bars ? [['the stone just fits inside the bars', Math.hypot(8, 6) / 2, 5], ['rope let out by the coil', p.turns * 2 * Math.PI * p.q.bars, p.extra]] : [])],
    draw(p, s) {
      const o = []; const { U, G, q, x, plan: Y } = p; const L = q.half * U; const R = q.R * U; const stone = { ...STONE, fill: GOLD, 'fill-opacity': 0.35 }; const nose = x + R + 42;
      o.push(small(364, 18, 'from above', { 'text-anchor': 'end' }), small(364, 226, 'from the side', { 'text-anchor': 'end' }), seg([8, G], [364, G], { 'stroke-width': 1.2 }), ...Array.from({ length: 13 }, (_, k) => { const f = (Math.floor(s.gone / 5) - 3 + k) * 5; const xx = x + (f - s.gone) * U; return f < 0 || xx < 10 || xx > 356 ? '' : seg([xx, G], [xx, G + (f % 10 ? 4 : 8)], { 'stroke-width': 1.2 }) + (f % 10 ? '' : small(xx, G + 22, String(f))); }));
      const oxen = (at0, y) => [-9, 9].map((d) => tag('ellipse', { cx: at(at0 + 14), cy: at(y + d), rx: 14, ry: 5.5, ...DARK, 'fill-opacity': 0.45 })).join('') + seg([at0 + 20, y - 15], [at0 + 20, y + 15], { 'stroke-width': 2.6 });
      const ox = (at0) => tag('ellipse', { cx: at(at0 + 15), cy: at(G - 13), rx: 15, ry: 7, ...DARK, 'fill-opacity': 0.45 }) + [5, 10, 21, 26].map((d) => seg([at0 + d, G - 9], [at0 + d, G], { 'stroke-width': 2.2 })).join('') + circle(at0 + 32, G - 19, 5, { ...DARK, 'fill-opacity': 0.45 });
      if (q.bars) {
        const b = q.bars * U; const w = 5; const side0 = p.turns * 360; o.push(box(x - R, Y - L - w, 2 * R, w * 2, stone), box(x - R, Y + L - w, 2 * R, w * 2, stone)); for (let k = 0; k < 28; k += 1) { const a = ((k * 360) / 28 - side0) * RAD; if (Math.sin(a) > 0) o.push(seg([x + b * Math.cos(a), Y - L + w], [x + b * Math.cos(a), Y + L - w], THIN)); }
        const y = Y + p.along * U; for (let k = 0; k < 6; k += 1) { const yy = y + k * 2 * U; if (yy < Y + L - w) o.push(seg([x - b, yy - U], [x + b, yy + (k ? 0 : -U) + 0], { stroke: HI, 'stroke-width': 2 })); }
        const end = [x + R + 62, y]; o.push(seg([x + b, y - (0)], end, { stroke: HI, 'stroke-width': 2.2 }), oxen(end[0], y), circle(x, Y, 3, { fill: 'currentColor', stroke: 'none' }));
        if (Math.abs(p.along) > 0.7) { const k = p.along > 0 ? 1 : -1; const r = R + 22; o.push(trace(curve((a) => polar([x, Y], a, r), k * 14, k * 40, 12), { stroke: LEAF, 'stroke-width': 2.4 }), arrow(polar([x, Y], k * 40, r), polar([x, Y], k * 54, r), { stroke: LEAF, 'stroke-width': 2.4 }), small(...add(polar([x, Y], k * 48, r), [16, 6]), 'it swerves', { 'text-anchor': 'start' })); }
      } else if (s.load === 'shaft') { o.push(box(x - R, Y - L, 2 * R, 2 * L, stone), box(x - R - 9, Y - L - 9, 2 * R + 18, 2 * L + 18, { 'stroke-width': 3 }), spot([x, Y - L - 5], 3), spot([x, Y + L + 5], 3), ...[-1, 1].map((k) => seg([x + R + 9, Y + k * L * 0.6], [nose, Y], { stroke: HI, 'stroke-width': 1.8 })), oxen(nose, Y)); }
      else { const b = 1.6 * U; o.push(box(x - b, Y - L, 2 * b, 2 * L, stone), box(x - R, Y - L - 3, 2 * R, 6, stone), box(x - R, Y + L - 3, 2 * R, 6, stone), box(x - R - 7, Y - L - 12, 2 * R + 14, 2 * L + 24, { 'stroke-width': 3 }), spot([x, Y - L - 7], 3), spot([x, Y + L + 7], 3), ...[-1, 1].map((k) => seg([x + R + 7, Y + k * L * 0.6], [nose, Y], { stroke: HI, 'stroke-width': 1.8 })), oxen(nose, Y)); }
      o.push(circle(...p.c, R, stone)); const t = -p.turns * 360;
      if (q.bars) { const w = [[4, 3], [-4, 3], [-4, -3], [4, -3]].map(([a, b]) => add(p.c, [(a * Math.cos(t * RAD) + b * Math.sin(t * RAD)) * U, (b * Math.cos(t * RAD) - a * Math.sin(t * RAD)) * U])); o.push(poly(w, { ...STONE, 'fill-opacity': 0.3 })); for (let k = 0; k < 28; k += 1) o.push(spot(polar(p.c, t + (k * 360) / 28, q.bars * U), 1)); const up = add(p.c, [0, -q.bars * U]); o.push(circle(...p.c, q.bars * U + 1.6, { stroke: HI, 'stroke-width': 1.5 }), seg(up, [x + R + 46, G - 26], { stroke: HI, 'stroke-width': 2.2 }), ox(x + R + 40)); }
      else { if (s.load === 'architrave') { const w = [[1.6, 1.6], [-1.6, 1.6], [-1.6, -1.6], [1.6, -1.6]].map(([a, b]) => add(p.c, [(a * Math.cos(t * RAD) + b * Math.sin(t * RAD)) * U, (b * Math.cos(t * RAD) - a * Math.sin(t * RAD)) * U])); o.push(poly(w, { ...STONE, 'fill-opacity': 0.3 })); } o.push(seg(p.c, [nose, G - 15], { 'stroke-width': 3 }), spot(p.c, 3.4), ox(nose - 4)); }
      o.push(seg(p.c, p.mark, { ...MARK, 'stroke-width': 1.4 }), circle(...p.mark, 4, { fill: HI, stroke: 'none' })); return o;
    },
    say: (n) => `${feet(n.gone)[0].toUpperCase()}${feet(n.gone).slice(1)} along the road make ${num(n.turns, 2)} turns. ${n.bars ? `The coil lets out ${num(n.extra, 1)} feet of rope${Math.abs(n.off) < 0.7 ? ', and the pull is in the middle.' : ', and the pull is off the middle: it swerves.'}` : 'The oxen pull on both ends alike, and it runs straight.'}`,
    table: ['Who', 'What rolls', 'Across the wheel', 'Turns in eight miles'], rows: () => [['Chersiphron', 'the shaft itself', 'its own thickness', 'not told'], ['Metagenes', 'wheels on the ends', '12 feet', num(40000 / (12 * Math.PI), 0)], ['Paconius', 'wheels and a coil of rope', '15 feet', num(40000 / (15 * Math.PI), 0)]],
    summary: { en: 'A stone on the road, from above and from the side. A column shaft rolls on itself inside a wooden frame that the oxen pull by both ends. An architrave is square, so wheels twelve feet high were built round its ends and it became their axle. Paconius built wheels of fifteen feet round a pedestal and drew by a rope wound about bars between them. The rope uncoils from one side of the stone to the other, so the pull is seldom in the middle and the load swerves. The thickness of the shaft and of the rope and the breadth of the coil are our own.', 'es-MX': 'Una piedra en el camino, desde arriba y de lado. El fuste de una columna rueda sobre sí mismo dentro de un marco de madera del que los bueyes tiran por los dos extremos. Un arquitrabe es cuadrado, así que se construyeron ruedas de doce pies en sus extremos y él fue su eje. Paconio puso ruedas de quince pies en torno a un pedestal y tiró de una cuerda enrollada en barras entre ellas. La cuerda se desenrolla de un lado de la piedra al otro, así que casi nunca tira del centro y la carga se desvía. El grueso del fuste y de la cuerda y el ancho del rollo son nuestros.' },
    plates: [['shaft', {}, 'Chersiphron’s frame: the shaft of the column is its own wheel.', 'El marco de Quersifrón: el fuste de la columna es su propia rueda.'], ['architrave', { load: 'architrave' }, 'Metagenes’ wheels: the architrave is the axle.', 'Las ruedas de Metágenes: el arquitrabe es el eje.'], ['pedestal', { load: 'pedestal', gone: 20 }, 'Paconius’ machine: the rope pulls on one side, and the load swerves.', 'La máquina de Paconio: la cuerda tira de un lado y la carga se desvía.']],
  });

  // ---- The channel. The same shape as `acceptFigureChannel` in the figure kit, in plain JavaScript. ----

  function acceptFigureChannel(scope, handlers) {
    const listener = (event) => {
      const { data, source, ports } = event;
      if (source !== scope.parent || ports.length !== 1) return;
      if (data?.type !== 'nauta-press:figure-channel' || data.protocol !== 1) return;
      scope.removeEventListener('message', listener);
      const port = ports[0];
      const send = (method, params) => port.postMessage({ jsonrpc: '2.0', method, params });
      const channel = {
        resize: (params) => send('host:resize', params),
        stateChanged: (params) => send('figure:stateChanged', params),
        captureReady: (params) => send('figure:captureReady', params),
        navigateRef: (params) => send('host:navigateRef', params),
      };
      port.onmessage = ({ data: message }) => {
        if (message?.jsonrpc !== '2.0') return;
        if (message.method === 'figure:init') handlers.onInit(message.params, channel);
        else if (message.method === 'figure:setState') handlers.onSetState(message.params, channel);
      };
    };
    scope.addEventListener('message', listener);
  }

  // ---- What every figure of these editions shares: controls, steps, motion and the report to the page. ----

  const root = document.documentElement;
  const drawing = document.getElementById('drawing');
  const controls = document.getElementById('controls');
  // What the figure says of its state, in the reader's language. A plate serves every language, so it carries letters and no words.
  const said = document.createElement('p');
  said.id = 'said';
  if (FIGURE.says) drawing.after(said);
  const state = { ...FIGURE.defaults };
  let lang = root.lang in FIGURE.text ? root.lang : Object.keys(FIGURE.text)[0];
  let t = FIGURE.text[lang];
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let capturing = false;
  let channel = null;
  let playing = 0;
  let frame = 0;
  const widgets = [];

  const top = (key) => (FIGURE.max?.[key] ? FIGURE.max[key](state) : Infinity);
  function settle() {
    for (const key of Object.keys(FIGURE.max ?? {})) state[key] = Math.min(state[key], top(key));
  }

  function draw(seen = state, phase = 1) {
    drawing.innerHTML = FIGURE.draw(seen, t, phase, FIGURE.from);
    drawing.setAttribute('aria-label', FIGURE.say(state, t));
    if (FIGURE.says) said.textContent = FIGURE.say(state, t);
  }

  function show() {
    draw();
    for (const w of widgets) w();
    if (FIGURE.fits) fit();
  }

  /** For a figure whose controls come and go: it asks the page for the height that its content takes. */
  function fit() {
    if (!channel) return;
    const [w, h] = FIGURE.size;
    drawing.style.maxHeight = `${Math.round(h * 1.3)}px`;
    const parts = [...drawing.parentElement.children].filter((e) => e !== drawing);
    const tall = Math.ceil(Math.min((drawing.clientWidth * h) / w, h * 1.3) + parts.reduce((sum, e) => sum + e.offsetHeight, 0) + 8);
    if (Math.abs(tall - innerHeight) > 4) channel.resize({ heightPx: tall });
  }

  function report(announce) {
    channel?.stateChanged({
      params: { ...state },
      tableRows: FIGURE.rows(state, t),
      ...(announce ? { liveAnnouncement: FIGURE.say(state, t) } : {}),
    });
  }

  /** Moves to a new state: at once, or drawing what lies between when the reader has not asked for stillness. */
  function go(changes, announce = true) {
    const before = { ...state };
    Object.assign(state, changes);
    settle();
    cancelAnimationFrame(frame);
    const glide = (FIGURE.glide ?? []).filter((k) => typeof state[k] === 'number' && before[k] !== state[k]);
    if (still || capturing || glide.length === 0) show();
    else {
      for (const w of widgets) w();
      const start = performance.now();
      const long = FIGURE.glideMs ?? 700;
      const tick = (now) => {
        // The first frame can carry a time from just before the start: a motion never goes back beyond where it began.
        const p = Math.min(1, Math.max(0, now - start) / long);
        const e = 1 - (1 - p) ** 3;
        const seen = { ...state };
        for (const k of glide) seen[k] = before[k] + (state[k] - before[k]) * e;
        draw(p < 1 ? seen : state, p);
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    report(announce);
  }

  function stop() {
    clearInterval(playing);
    playing = 0;
  }

  const el = (name, props = {}, ...inside) => {
    const e = Object.assign(document.createElement(name), props);
    e.append(...inside);
    return e;
  };

  const MAKE = {
    range(c) {
      const words = el('span');
      const input = el('input', { type: 'range', min: String(c.min), step: String(c.step ?? 1) });
      input.oninput = () => { stop(); cancelAnimationFrame(frame); state[c.key] = Number(input.value); settle(); show(); report(false); };
      input.onchange = () => report(true);
      widgets.push(() => {
        input.max = String(Math.min(c.max ?? Infinity, top(c.key)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t, state);
        input.setAttribute('aria-valuetext', c.value ? c.value(t, state) : String(state[c.key]));
      });
      return el('label', { className: 'range' }, words, input);
    },
    select(c) {
      const words = el('span');
      const input = el('select');
      input.onchange = () => { stop(); go({ [c.key]: input.value, ...(typeof c.also === 'function' ? c.also(input.value) : c.also ?? {}) }); };
      widgets.push(() => {
        const list = c.options(t);
        if (input.options.length !== list.length || input.options[0].textContent !== list[0][1]) input.replaceChildren(...list.map(([value, label]) => el('option', { value }, label)));
        input.value = String(state[c.key]);
        words.textContent = c.label(t);
      });
      return el('label', {}, words, input);
    },
    check(c) {
      const words = el('span');
      const input = el('input', { type: 'checkbox' });
      input.onchange = () => { stop(); go({ [c.key]: input.checked }); };
      widgets.push(() => { input.checked = state[c.key]; words.textContent = c.label(t); });
      return el('label', {}, input, words);
    },
    steps(c) {
      const back = el('button', { type: 'button' });
      const next = el('button', { type: 'button' });
      const run = el('button', { type: 'button' });
      const count = el('span', { className: 'count' });
      const last = () => Math.min(c.max ?? Infinity, top(c.key));
      back.onclick = () => { stop(); if (state[c.key] > 0) go({ [c.key]: Math.ceil(state[c.key]) - 1 }); };
      next.onclick = () => { stop(); go({ [c.key]: state[c.key] >= last() ? 0 : Math.floor(state[c.key]) + 1 }); };
      run.onclick = () => {
        if (playing) { stop(); show(); report(true); return; }
        const forward = () => {
          if (state[c.key] >= last()) { stop(); show(); report(true); return; }
          go({ [c.key]: Math.floor(state[c.key]) + 1 }, false);
        };
        if (state[c.key] >= last()) go({ [c.key]: 0 }, false);
        playing = setInterval(forward, c.everyMs ?? 1100);
        forward();
      };
      widgets.push(() => {
        back.textContent = c.words(t).back;
        next.textContent = state[c.key] >= last() ? c.words(t).again : c.words(t).next;
        run.textContent = playing ? c.words(t).stop : c.words(t).run;
        back.setAttribute('aria-disabled', String(state[c.key] <= 0));
        run.hidden = still;
        count.textContent = c.words(t).count(state[c.key], last());
      });
      return el('div', { className: 'steps' }, back, next, run, count);
    },
    list(c) {
      const box = el('ol', { className: 'list' });
      widgets.push(() => {
        const items = c.items(t, state);
        while (box.children.length > items.length) box.lastChild.remove();
        items.forEach((item, i) => {
          if (!box.children[i]) {
            const b = el('button', { type: 'button' });
            b.onclick = () => { stop(); const to = c.to(state, i); if (to) go(to); };
            box.append(el('li', {}, b));
          }
          const b = box.children[i].firstChild;
          b.textContent = item.words;
          b.setAttribute('aria-pressed', String(item.taken));
        });
      });
      return box;
    },
    note(c) {
      const words = el('p', { className: 'note' });
      widgets.push(() => { words.textContent = c.when && !c.when(state) ? '' : c.text(t, state); });
      return words;
    },
    act(c) {
      const b = el('button', { type: 'button' });
      b.onclick = () => { stop(); const to = c.to(state); if (to) go(to); };
      widgets.push(() => { b.textContent = c.label(t, state); b.setAttribute('aria-disabled', String(!c.to(state))); });
      return b;
    },
    goto(c) {
      const b = el('button', { type: 'button' });
      b.onclick = () => { const to = c.to(state); if (to) channel?.navigateRef({ targetNodeId: to }); };
      widgets.push(() => { b.hidden = !channel || !c.to(state); b.textContent = c.label(t, state); });
      return b;
    },
  };

  function write() {
    document.title = t.title;
    root.lang = lang;
  }

  controls.append(...FIGURE.controls.map((c) => {
    const made = MAKE[c.type](c);
    if (c.when) widgets.push(() => { made.hidden = !c.when(state); });
    return made;
  }));
  FIGURE.wire?.({ drawing, state, go, stop, show, report: () => report(true), still: () => still });
  write();
  show();

  acceptFigureChannel(window, {
    onInit(params, opened) {
      channel = opened;
      if (params.locale in FIGURE.text) lang = params.locale;
      t = FIGURE.text[lang];
      capturing = params.mode === 'capture';
      still = still || params.reducedMotion === true;
      root.dataset.theme = params.theme;
      Object.assign(state, params.initialParams);
      settle();
      write();
      show();
      if (FIGURE.fits) { fit(); addEventListener('resize', fit); }
      else channel.resize({ heightPx: document.querySelector('main').scrollHeight });
      report(false);
    },
    onSetState(params) {
      stop();
      go(params.params, !capturing);
      if (capturing && params.stepId) channel.captureReady({ plateId: params.stepId, svgMarkup: new XMLSerializer().serializeToString(drawing) });
    },
  });

})();
