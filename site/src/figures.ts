/**
 * Every drawing is made of the same N strokes, so any drawing can turn into
 * any other by moving strokes rather than swapping pictures.
 * Coordinates sit in a 400 x 400 box.
 */
export const N = 88;
export type Tone = 'ink' | 'light' | 'dim';
/** x1, y1, control x, control y, x2, y2, width */
export type Stroke = {v: number[]; tone: Tone};
type Pt = [number, number];
type Shape = {at: (t: number) => Pt; len: number; n?: number; w: number; tone: Tone};
type Opt = {n?: number; w?: number; tone?: Tone};

const W = 5;
const make = (at: (t: number) => Pt, o: Opt = {}): Shape => {
  let len = 0;
  for (let i = 0; i < 24; i++) {
    const [a, b] = at(i / 24), [c, d] = at((i + 1) / 24);
    len += Math.hypot(c - a, d - b);
  }
  return {at, len, n: o.n, w: o.w ?? W, tone: o.tone ?? 'ink'};
};
const line = (a: number, b: number, c: number, d: number, o?: Opt) => make(t => [a + (c - a) * t, b + (d - b) * t], o);
const dot = (x: number, y: number, w = 11, o: Opt = {}) => line(x, y, x + 0.1, y, {n: 1, ...o, w});
const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number, o?: Opt) =>
  make(t => {
    const a = ((from + (to - from) * t) * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  }, o);
const circle = (cx: number, cy: number, r: number, o?: Opt) => arc(cx, cy, r, r, -90, 270, o);
const curve = (p: number[], o?: Opt) =>
  make(t => {
    const u = 1 - t, k = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [k[0] * p[0] + k[1] * p[2] + k[2] * p[4] + k[3] * p[6], k[0] * p[1] + k[1] * p[3] + k[2] * p[5] + k[3] * p[7]];
  }, o);
const box = (x: number, y: number, w: number, h: number, r = 8, o?: Opt): Shape[] => [
  line(x + r, y, x + w - r, y, o), arc(x + w - r, y + r, r, r, -90, 0, {...o, n: 1}),
  line(x + w, y + r, x + w, y + h - r, o), arc(x + w - r, y + h - r, r, r, 0, 90, {...o, n: 1}),
  line(x + w - r, y + h, x + r, y + h, o), arc(x + r, y + h - r, r, r, 90, 180, {...o, n: 1}),
  line(x, y + h - r, x, y + r, o), arc(x + r, y + r, r, r, 180, 270, {...o, n: 1}),
];
const person = (x: number, y: number, s = 1, o?: Opt): Shape[] => [
  circle(x, y - 17 * s, 15 * s, {n: 6, ...o}),
  arc(x, y + 34 * s, 30 * s, 27 * s, 180, 360, {n: 5, ...o}),
];

/** Cuts shapes into exactly N strokes, sharing them out by length. */
function strokes(shapes: Shape[]): Stroke[] {
  const fixed = shapes.reduce((s, x) => s + (x.n ?? 0), 0);
  const free = shapes.filter(x => !x.n);
  const count = new Map(shapes.map(s => [s, s.n ?? 1]));
  for (let left = N - fixed - free.length; left > 0 && free.length; left--) {
    const next = free.reduce((a, b) => (a.len / count.get(a)! >= b.len / count.get(b)! ? a : b));
    count.set(next, count.get(next)! + 1);
  }
  const out: Stroke[] = [];
  for (const s of shapes) {
    const n = count.get(s)!;
    for (let i = 0; i < n; i++) {
      const a = s.at(i / n), m = s.at((i + 0.5) / n), b = s.at((i + 1) / n);
      out.push({v: [...a, 2 * m[0] - (a[0] + b[0]) / 2, 2 * m[1] - (a[1] + b[1]) / 2, ...b, s.w], tone: s.tone});
    }
  }
  while (out.length < N) out.push(out[out.length % shapes.length]);
  if (out.length > N) throw new Error(`Drawing needs ${out.length} strokes, limit is ${N}`);
  return out;
}

/** A person and the four things their identity opens. `cut` links are severed, in order. */
export function identity(cut: number): Stroke[] {
  const parts: {o: Pt; a: Pt; b: Pt; draw: (x: number, y: number, o: Opt) => Shape[]}[] = [
    {o: [-9, -7], a: [155, 158], b: [118, 122], draw: (x, y, o) => [...box(30 + x, 44 + y, 96, 72, 9, {...o, n: 1}), line(32 + x, 64 + y, 124 + x, 64 + y, {...o, n: 1}), dot(44 + x, 54 + y, 6, o)]},
    {o: [9, -7], a: [245, 158], b: [278, 126], draw: (x, y, o) => [...box(280 + x, 34 + y, 78, 88, 9, {...o, n: 1}), line(296 + x, 56 + y, 342 + x, 56 + y, {...o, n: 1}), line(296 + x, 74 + y, 326 + x, 74 + y, {...o, n: 1}), circle(338 + x, 100 + y, 10, {...o, n: 4})]},
    {o: [-9, 7], a: [155, 246], b: [112, 288], draw: (x, y, o) => [...box(48 + x, 268 + y, 60, 94, 11, {...o, n: 1}), line(70 + x, 348 + y, 86 + x, 348 + y, {...o, n: 1})]},
    {o: [9, 7], a: [245, 246], b: [284, 284], draw: (x, y, o) => [0, 1, 2, 3].map(i => circle(302 + x + (i % 2) * 42, 302 + y + (i >> 1) * 42, 15, {...o, n: 4}))},
  ];
  const s: Shape[] = [...person(200, 194, 1.05), circle(200, 202, 62, {n: 14, tone: cut === 4 ? 'light' : 'ink', w: cut === 4 ? 9 : W})];
  parts.forEach((p, i) => {
    const off = i < cut, [ax, ay] = p.a, [bx, by] = p.b;
    const mx = (ax + bx) / 2, my = (ay + by) / 2, k = off ? 0.12 : 0.5;
    s.push(line(ax, ay, ax + (bx - ax) * k, ay + (by - ay) * k, {n: 1}));
    s.push(line(bx + (off ? p.o[0] : 0), by + (off ? p.o[1] : 0), bx + (ax - bx) * k + (off ? p.o[0] * 0.6 : 0), by + (ay - by) * k + (off ? p.o[1] * 0.6 : 0), {n: 1, tone: off ? 'dim' : 'ink'}));
    // The snip: hidden on the link until it is cut, then a stroke across it.
    const q = off ? 11 : 0, l = Math.hypot(bx - ax, by - ay);
    s.push(line(mx - ((by - ay) / l) * q, my + ((bx - ax) / l) * q, mx + ((by - ay) / l) * q, my - ((bx - ax) / l) * q, {n: 1, tone: off ? 'light' : 'ink', w: off ? 7 : W}));
    s.push(...p.draw(off ? p.o[0] : 0, off ? p.o[1] : 0, {tone: off ? 'dim' : 'ink'}));
  });
  return strokes(s);
}

const spokes = [45, 135, 225, 315].flatMap(a => {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
  const at = (r: number, w = 0): Pt => [200 + c * r - s * w, 205 + s * r + c * w];
  return [line(...at(92), ...at(106)), line(...at(142), ...at(172)), line(...at(124, -13), ...at(124, 13), {tone: 'light', w: 8}), circle(...at(186), 14)];
});

const drawings: Record<string, Shape[]> = {
  // A page of writing: where the first drawing starts from.
  page: [[120, 60], [290, 100], [270, 130], [285, 160], [240, 190], [290, 230], [262, 260], [288, 290], [210, 320]].map(([x, y]) => line(90, y, x + 20, y)),
  governance: [
    ...box(150, 48, 100, 88, 16), line(176, 92, 194, 110, {tone: 'light', w: 9}), line(194, 110, 226, 74, {tone: 'light', w: 9}),
    line(200, 136, 200, 208), line(84, 208, 316, 208), line(84, 208, 84, 262), line(200, 208, 200, 262), line(316, 208, 316, 262),
    circle(84, 298, 36), ...box(166, 264, 68, 68, 10), circle(316, 298, 36), dot(84, 298), dot(200, 298), dot(316, 298),
  ],
  directory: [
    arc(200, 200, 148, 148, 200, 340), arc(200, 200, 148, 148, 20, 160),
    line(339, 150, 344, 112), line(339, 150, 302, 142), line(61, 250, 56, 288), line(61, 250, 98, 258),
    ...[148, 200, 252].flatMap((y, i) => [circle(136, y, 13), line(168, y, i === 1 ? 236 : 266, y, {tone: i === 1 ? 'light' : 'ink', w: i === 1 ? 9 : W})]),
  ],
  containment: [...person(200, 196, 1.2), circle(200, 205, 76, {tone: 'light', w: 9}), ...spokes],
  key: [
    circle(122, 200, 66), circle(122, 200, 24, {tone: 'light', w: 9}), line(188, 188, 344, 188), line(188, 212, 262, 212), line(344, 188, 344, 212),
    line(262, 212, 262, 246), line(262, 246, 286, 246), line(286, 246, 286, 212), line(286, 212, 312, 212), line(312, 212, 312, 236), line(312, 236, 334, 236), line(334, 236, 344, 212),
  ],
  certificate: [
    line(292, 208, 292, 62), line(292, 62, 90, 62), line(90, 62, 90, 312), line(90, 312, 222, 312),
    line(122, 108, 258, 108), line(122, 142, 236, 142), line(122, 176, 252, 176), line(122, 210, 188, 210),
    circle(274, 262, 42), line(256, 262, 270, 277, {tone: 'light', w: 9}), line(270, 277, 294, 247, {tone: 'light', w: 9}),
    line(250, 300, 240, 352), line(240, 352, 274, 334), line(274, 334, 308, 352), line(308, 352, 298, 300),
  ],
  agent: [
    ...box(126, 138, 148, 124, 30), line(200, 138, 200, 104), circle(200, 92, 11),
    line(172, 184, 172, 204, {w: 10, n: 1}), line(228, 184, 228, 204, {w: 10, n: 1}), arc(200, 220, 22, 14, 20, 160),
    ...Array.from({length: 12}, (_, i) => arc(200, 200, 158, 158, i * 30 + 4, i * 30 + 21, {tone: 'light', w: 8})),
  ],
  padlock: [
    ...box(104, 176, 192, 156, 26), line(142, 176, 142, 130), arc(200, 130, 58, 66, 180, 360), line(258, 130, 258, 176),
    circle(200, 240, 18, {tone: 'light', w: 9}), line(200, 259, 200, 290, {tone: 'light', w: 9}),
  ],
  book: [
    curve([200, 122, 168, 92, 106, 90, 56, 104]), line(56, 104, 56, 292), curve([56, 292, 106, 278, 168, 282, 200, 312]),
    curve([200, 122, 232, 92, 294, 90, 344, 104]), line(344, 104, 344, 292), curve([344, 292, 294, 278, 232, 282, 200, 312]), line(200, 122, 200, 312),
    curve([84, 144, 116, 136, 146, 140, 172, 152]), curve([84, 184, 116, 176, 146, 180, 172, 192]), curve([84, 224, 116, 216, 146, 220, 172, 232]),
    curve([228, 152, 254, 140, 284, 136, 316, 144], {tone: 'light', w: 9}), curve([228, 192, 254, 180, 284, 176, 316, 184]), curve([228, 232, 254, 220, 270, 218, 286, 218]),
  ],
};

export const figures: Record<string, Stroke[]> = Object.fromEntries(Object.entries(drawings).map(([k, s]) => [k, strokes(s)]));
