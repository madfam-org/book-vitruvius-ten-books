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
