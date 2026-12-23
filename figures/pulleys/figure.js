// Three hoisting machines, told apart by the sheaves their rope runs round.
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

  const MACHINES = {
    trispast: { up: [20, 10], down: [15], parts: 3, stands: 'two timbers', names: 'three' },
    pentaspast: { up: [30, 20, 10], down: [25, 15], parts: 5, stands: 'two timbers', names: 'five' },
    polyspast: { up: [37, 27, 16], down: [32, 21, 10], parts: 6, stands: 'a single timber', names: 'six', ropes: 3 },
  };
  const FIGURE = FIG({
    about: 'Three hoisting machines, told apart by the sheaves their rope runs round.',
    size: [372, 344], title: 'Machines for hoisting',
    selects: [{ key: 'machine', values: Object.keys(MACHINES), names: ['Trispast: three sheaves', 'Pentaspast: five sheaves', 'Polyspast: three ropes at once'], at: 'trispast', label: 'Machine' }],
    sliders: [{ key: 'rise', min: 0, max: 10, step: 0.5, at: 4, label: 'The load has risen', tell: (v) => feet(v) }],
    place(s) {
      const m = MACHINES[s.machine]; const F = 9; const X = 214; const one = s.machine === 'polyspast';
      const top = m.up.map((r, i) => ({ c: [X, 56 + i * 20], r })); const last = top[top.length - 1].c[1];
      const lie = 262 - s.rise * F; const low = m.down.map((r, j) => ({ c: [X, lie - j * 20], r })); const hold = low[low.length - 1].c[1] - 17;
      // The parts of the rope between the blocks: from the last sheave back to the end that is made fast.
      const parts = [];
      if (one) { const o = low.length; let from = [X, last + 14]; for (let k = o - 1; k >= 0; k -= 1) { const d = low[k]; const u = top[k]; parts.push([from, [X - d.r, d.c[1]]], [[X + d.r, d.c[1]], [X + u.r, u.c[1]]]); from = [X - u.r, u.c[1]]; } parts.push(['out', from]); }
      else { let from = [X + top[0].r, top[0].c[1]]; for (let k = 0; k < low.length; k += 1) { const d = low[k]; const u = top[k + 1]; parts.push([from, [X + d.r, d.c[1]]], [[X - d.r, d.c[1]], [X - u.r, u.c[1]]]); from = [X + u.r, u.c[1]]; } parts.push([from, [X, hold]]); }
      return { m, one, F, X, top, low, last, lie, hold, parts: parts.filter((q) => q[0] !== 'out'), out: [X - top[0].r, top[0].c[1]] };
    },
    measure: (p, s) => ({ parts: p.m.parts, rise: s.rise, rope: p.m.parts * s.rise, three: p.one }),
    claims(p, s) {
      const long = p.parts.reduce((n, [a, b]) => n + Math.abs(a[1] - b[1]), 0); const zero = FIGURE.spec.place({ ...s, rise: 0 }).parts.reduce((n, [a, b]) => n + Math.abs(a[1] - b[1]), 0);
      return [['as many parts of rope as he names sheaves', p.parts.length, p.m.parts], ['the rope hauled in', (zero - long) / p.F, p.m.parts * s.rise], ['sheaves in the two blocks', p.top.length + p.low.length, p.one ? 6 : p.m.parts]];
    },
    draw(p, s) {
      const o = []; const G = 318; const { X } = p; const head = [X - (p.one ? 4 : 6), 34]; const footAt = p.one ? [150, G] : [112, G];
      o.push(seg([10, G], [362, G], THIN));
      const u = unit(sub(footAt, head)); const n = [-u[1] * 6, u[0] * 6];
      o.push(poly([add(head, n), add(head, n, -1), add(footAt, n, -1), add(footAt, n)], { ...STONE, 'fill-opacity': 0.16 }), seg(head, [18, G], { 'stroke-width': 1.2 }), poly([[12, G - 8], [22, G - 12], [20, G + 14]], DARK));
      if (p.one) o.push(seg(head, [352, G], { 'stroke-width': 1.2, 'stroke-dasharray': '7 3' }), poly([[348, G - 12], [358, G - 8], [350, G + 14]], DARK));
      const rope = { stroke: HI, 'stroke-width': 2 };
      const block = (list, above, below) => box(X - 5, list[0] - above, 10, list[list.length - 1] - list[0] + above + below, { fill: 'currentColor', 'fill-opacity': 0.5, 'stroke-width': 1 });
      o.push(seg(head, [X, p.top[0].c[1] - 12], { 'stroke-width': 3 }), block(p.top.map((q) => q.c[1]), 12, 14)); const low = [...p.low].reverse().map((q) => q.c[1]); o.push(block(low, 18, 14));
      [...p.top, ...p.low].forEach(({ c, r }) => o.push(circle(...c, r, { ...STONE, 'fill-opacity': 0.13 }), spot(c, 2.2)));
      p.parts.forEach(([a, b]) => o.push(seg(a, b, rope))); p.top.forEach(({ c, r }) => o.push(arc(c, r, 0, 180, rope))); p.low.forEach(({ c, r }) => o.push(arc(c, r, 180, 360, rope)));
      const end = p.one ? [X, p.last + 14] : [X, p.hold]; o.push(spot(end, 3.6));
      if (p.one) { const art = [174, G - 12]; o.push(circle(...art, 8, { ...STONE, 'fill-opacity': 0.13 }), seg(p.out, [art[0] + 8, art[1]], rope), arc(art, 8, 180, 360, rope), seg([art[0] - 8, art[1]], [44, G - 40], rope)); [60, 88, 116].forEach((x) => o.push(person(x, G, 58))); o.push(small(88, G - 66, 'three rows of men')); }
      else { const w = mix(footAt, head, 0.16); o.push(seg(p.out, add(w, [7, 0]), rope), circle(...w, 9, { ...STONE, 'fill-opacity': 0.5, stroke: 'currentColor' })); const turn = 40 + s.rise * p.m.parts * 9; [0, 90].forEach((a) => o.push(seg(polar(w, a + turn, 30), polar(w, a + turn + 180, 30), { 'stroke-width': 3, 'stroke-linecap': 'round' }))); o.push(small(w[0] - 32, w[1] + 26, 'windlass', { 'text-anchor': 'end' })); }
      const load = p.low[0].c[1] + 14; o.push(seg([X, load], [X - 11, load + 12], { 'stroke-width': 2.4 }), seg([X, load], [X + 11, load + 12], { 'stroke-width': 2.4 }), box(X - 26, load + 12, 52, 30, { ...STONE, fill: GOLD, 'fill-opacity': 0.35 }));
      if (s.rise > 0.4) o.push(dim([X + 62, 318], [X + 62, 318 - s.rise * p.F], feet(s.rise), [8, 4]));
      o.push(small(X + 46, p.top[0].c[1] + 4, 'upper block', { 'text-anchor': 'start' }), small(X + 46 - (p.one ? 7 : 0), p.one ? p.low[0].c[1] + 34 : p.low[p.low.length - 1].c[1] - 2, 'lower block', { 'text-anchor': 'start' })); return o;
    },
    say: (n) => `${n.three ? 'Each of its three ropes carries the load in six parts' : `The rope carries the load in ${{ 3: 'three', 5: 'five' }[n.parts]} parts`}. ${n.rise ? `To raise it ${feet(n.rise)}, ${feet(n.rope)} of ${n.three ? 'each rope' : 'rope'} are hauled in.` : 'It still stands on the ground.'}`,
    table: ['Machine', 'Sheaves above', 'Sheaves below', 'Parts that carry the load'], rows: () => [['Trispast', '2', '1', '3'], ['Pentaspast', '3', '2', '5'], ['Polyspast', '3 times 3', '3 times 3', '3 times 6']],
    summary: { en: 'A crane seen from the side, with one rope drawn in red. The rope runs up and down between a block at the top and a block that hangs on the load. With three sheaves the load hangs on three parts of the rope, with five on five; so each part carries that share of the weight, and that many feet of rope come in for every foot the load rises. The polyspast stands on one timber and has three such ropes side by side, each with six parts, pulled by three rows of men through a third block at the foot. The sizes of the sheaves are our own.', 'es-MX': 'Una grúa vista de lado, con una cuerda dibujada en rojo. La cuerda sube y baja entre un aparejo de arriba y otro que cuelga con la carga. Con tres poleas la carga cuelga de tres tramos de cuerda; con cinco, de cinco. Cada tramo lleva esa parte del peso, y por cada pie que sube la carga entran otros tantos pies de cuerda. El polispasto se apoya en un solo madero y tiene tres cuerdas iguales, cada una con seis tramos, de las que tiran tres filas de hombres por un tercer aparejo al pie. Los tamaños de las poleas son nuestros.' },
    plates: [['trispast', {}, 'The trispast: the load hangs on three parts of one rope.', 'El trispasto: la carga cuelga de tres tramos de una cuerda.'], ['pentaspast', { machine: 'pentaspast' }, 'The pentaspast: three sheaves above and two below.', 'El pentaspasto: tres poleas arriba y dos abajo.'], ['polyspast', { machine: 'polyspast' }, 'The polyspast: one timber, three ropes, and three rows of men.', 'El polispasto: un madero, tres cuerdas y tres filas de hombres.']],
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
