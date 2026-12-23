// Why the organ needs water: it keeps the wind steady while the pump takes breath.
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

  const FIGURE = FIG({
    about: 'Why the organ needs water: it keeps the wind steady while the pump takes breath.',
    size: [372, 372], title: 'The water organ', glideMs: 1500,
    sliders: [{ key: 'turn', min: 0, max: 100, at: 6, label: 'Work the pump', tell: (v) => `${num(v / 50, 2)} strokes` }],
    checks: [{ key: 'cock', at: true, label: 'Open the cock of the channel' }, { key: 'press', at: true, label: 'Press the key' }],
    place(s) {
      const a = s.turn * 7.2 * RAD; const lift = 20; const floor = 246 - lift * Math.sin(a); const push = Math.cos(a) > 0.02; const suck = Math.cos(a) < -0.02; const plays = s.cock && s.press;
      // The air under the funnel presses its water down and the water outside it stands higher by as much.
      const air = 14 + 7 * Math.sin(a) + (plays ? 0 : 5); const C = 236; return { a, floor, push, suck, plays, C, in: 296 + air * 0.55, out: 296 - air * 0.55 * 0.9, base: 340, air };
    },
    measure: (p, s) => ({ push: p.push, suck: p.suck, plays: p.plays, cock: s.cock, press: s.press }),
    claims: (p) => [['the water inside stands lower than outside', Number(p.in > p.out), 1], ['the funnel never empties to its lip', Number(p.in < 326), 1]],
    draw(p, s) {
      const o = []; const { C } = p; const water = { fill: WATER, 'fill-opacity': 0.45, stroke: 'none' }; const wind = { fill: LEAF, 'fill-opacity': 0.22, stroke: 'none' }; const X = 66; const half = 34;
      o.push(box(8, p.base, 356, 12, { ...STONE, 'fill-opacity': 0.3 }));
      // the altar with its water, and the funnel under the windchest
      o.push(box(C - 78, p.out, 156, p.base - 4 - p.out, water)); const wide = (y) => 14 + ((y - 236) / (330 - 236)) * 44; o.push(poly([[C - wide(p.in), p.in], [C + wide(p.in), p.in], [C + 14, 236], [C + 8, 214], [C - 8, 214], [C - 14, 236]], { fill: '#fff', stroke: 'none' }), poly([[C - wide(p.in), p.in], [C + wide(p.in), p.in], [C + 14, 236], [C + 8, 214], [C - 8, 214], [C - 14, 236]], wind)); o.push(trace([[C - 58, 330], [C - 14, 236], [C - 8, 214]], { 'stroke-width': 3 }), trace([[C + 58, 330], [C + 14, 236], [C + 8, 214]], { 'stroke-width': 3 }), box(C - 60, 330, 12, 10, DARK), box(C + 48, 330, 12, 10, DARK), trace([[C - 80, 262], [C - 80, p.base], [C + 80, p.base], [C + 80, 262]], { 'stroke-width': 4 }));
      // windchest, channel, slider, pipe
      o.push(box(C - 78, 186, 156, 28, wind), box(C - 78, 186, 156, 28, { 'stroke-width': 2 })); const lively = s.cock ? wind : {}; o.push(box(C - 78, 146, 156, 24, lively), box(C - 78, 146, 156, 24, { 'stroke-width': 1.6 }), box(C - 6, 168, 12, 20, s.cock ? wind : { fill: 'none', stroke: 'none' }), seg([C - 6, 170], [C - 6, 186], THIN), seg([C + 6, 170], [C + 6, 186], THIN), circle(C, 178, 7, { fill: '#fff', 'stroke-width': 1.4 }), seg(polar([C, 178], s.cock ? 90 : 0, 7), polar([C, 178], s.cock ? 270 : 180, 7), { stroke: HI, 'stroke-width': 3 }), seg([C + 7, 178], [C + 30, 178], { stroke: HI, 'stroke-width': 2.4 }));
      const slide = s.press ? 0 : 22; const P = C + 34; o.push(box(C - 60 + slide, 134, 118, 9, { fill: GOLD, 'fill-opacity': 0.7, 'stroke-width': 1 }), box(P - 5 + slide, 134, 10, 9, { fill: '#fff', stroke: 'none' }), box(P - 9, 40, 18, 88, p.plays ? { ...wind, 'fill-opacity': 0.4 } : { fill: 'none', stroke: 'none' }), trace([[P - 9, 40], [P - 9, 122], [P - 5, 132], [P + 5, 132], [P + 9, 122], [P + 9, 40]], { 'stroke-width': 2 }), seg([P - 9, 112], [P + 2, 116], { 'stroke-width': 2 })); if (p.plays) [0, 1, 2].forEach((k) => o.push(arc([P, 34], 10 + k * 8, 40, 140, { stroke: LEAF, 'stroke-width': 1.8 })));
      const K = [C - 104, 138]; o.push(seg([C - 60 + slide, 138], [K[0] + 12 + slide * 0.5, 138], { 'stroke-width': 1.6 }), seg([K[0] + 12 + slide * 0.5, 138], [K[0] + 12, 118], { 'stroke-width': 1.6 }), box(K[0] - 24, s.press ? 118 : 110, 40, 8, { fill: 'currentColor', 'fill-opacity': s.press ? 0.75 : 0.25, 'stroke-width': 1.2 }));
      // the pump: a cylinder open below, with a movable bottom
      const T = 190; o.push(box(X - half, T, half * 2, p.floor - T, wind), trace([[X - half, 282], [X - half, T], [X - 8, T]], { stroke: GOLD, 'stroke-width': 6 }), trace([[X + 8, T], [X + half, T], [X + half, 282]], { stroke: GOLD, 'stroke-width': 6 }), box(X - half + 3, p.floor, half * 2 - 6, 12, { fill: 'currentColor', 'fill-opacity': 0.7, stroke: 'none' })); const pivot = [X + 24, 292]; const left = [X, p.floor + 46]; const hand = add(pivot, sub(pivot, left), 1.3); o.push(seg([X, p.floor + 12], left, { 'stroke-width': 4 }), seg(left, hand, { 'stroke-width': 4, 'stroke-linecap': 'round' }), poly([pivot, [pivot[0] - 7, 340], [pivot[0] + 7, 340]], { ...STONE, 'fill-opacity': 0.35 }), spot(pivot, 3.4), spot(left, 2.6));
      const drop = p.suck ? 13 : 3; o.push(seg([X, T - 26], [X, T + drop], { 'stroke-width': 1.2, 'stroke-dasharray': '2 2' }), trace(curve((t) => [X - 24 + 48 * t, T - 26 + 22 * (t - 0.5) ** 2 * 4 - 8], 0, 1, 14), { 'stroke-width': 3.4 }), seg([X - 12, T + drop], [X + 12, T + drop], { stroke: HI, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      o.push(trace([[X + half, 214], [130, 214], [130, 226], [C - 11, 226]], { stroke: GOLD, 'stroke-width': 11, 'stroke-opacity': 0.65 }), trace([[X + half - 3, 214], [130, 214], [130, 226], [C - 9, 226]], { stroke: LEAF, 'stroke-width': 5, 'stroke-opacity': 0.5 })); const lid = [112, 208]; o.push(seg(lid, polar(lid, p.push ? 0 : 270, 12), { stroke: HI, 'stroke-width': 3.6 })); if (p.push) o.push(arrow([140, 239], [168, 239], { stroke: LEAF }));
      o.push(small(C, 204, 'windchest'), small(C - 34, 162, 'channel'), small(X, T - 42, 'dolphin'), small(K[0] - 4, 102, 'key'), small(P + 16, 76, 'pipe', { 'text-anchor': 'start' }), small(C + 34, 182, 'cock', { 'text-anchor': 'start' }), small(C + 86, 296, 'altar', { 'text-anchor': 'start' }), small(C, 262, 'wind'), small(C + 88, 143, 'slider', { 'text-anchor': 'start' })); return o;
    },
    say: (n) => `${n.push ? 'The pump drives air under the funnel, and the water outside climbs.' : n.suck ? 'The pump takes breath, and the weight of the water drives the wind on.' : 'The pump turns back.'} ${n.plays ? 'The pipe sounds.' : n.cock ? 'The slider is shut: the pipe is silent.' : 'The cock is shut: the channel has no wind.'}`,
    table: ['The pump', 'Dolphin’s valve', 'Valve of the pipe', 'The water in the altar'], rows: () => [['pushes', 'shut', 'open', 'is pressed out from under the funnel'], ['takes breath', 'open', 'shut', 'presses back and keeps the wind up']],
    summary: { en: 'The organ cut open, with one of its pumps, one channel and one pipe. A lever raises the bottom of the pump and drives air through a pipe under a funnel that stands in water. The air presses the water down inside the funnel, so it stands higher outside, and its weight keeps the wind steady while the pump takes breath. From the funnel the wind goes up into the windchest, through a cock into the channel, and, when a key draws the slider so that its hole lies under the pipe, into the pipe. Valves are red. He gives few measures, and this drawing is our own reading of his words.', 'es-MX': 'El órgano abierto, con una de sus bombas, un canal y un tubo. Una palanca levanta el fondo de la bomba y empuja aire por un conducto hasta debajo de un embudo que está en el agua. El aire hace bajar el agua dentro del embudo, así que afuera sube, y su peso mantiene parejo el viento mientras la bomba toma aire. Del embudo el viento sube a la caja, pasa por una llave al canal y, cuando una tecla mueve la regla y su agujero queda bajo el tubo, entra en él. Las válvulas son rojas. Él da pocas medidas, y este dibujo es nuestra lectura de sus palabras.' },
    plates: [['sounding', {}, 'The pump pushes, the key is down, and the pipe sounds.', 'La bomba empuja, la tecla está abajo y el tubo suena.'], ['silent', { press: false, turn: 30 }, 'The pump takes breath, the slider is shut, and the water holds the wind.', 'La bomba toma aire, la regla está cerrada y el agua sostiene el viento.']],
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
