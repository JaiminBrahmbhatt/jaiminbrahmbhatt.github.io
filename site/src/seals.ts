/**
 * Guilloche: the fine engraved line work on passports and banknotes.
 * A seal is three layers; a layer is one wavy ring drawn COPIES times, each
 * copy slightly turned and shrunk, so the crossings make the pattern.
 */
export type Layer = {r: number; amp: number; n: number; amp2?: number; m?: number; spread: number; twist: number};
export type Seal = [Layer, Layer, Layer];

const l = (r: number, amp: number, n: number, spread: number, twist: number, amp2 = 0, m = 0): Layer => ({r, amp, n, spread, twist, amp2, m});

export const seals: Record<string, Seal> = {
  hero: [l(0.86, 0.1, 18, 0.2, 1, 0.035, 6), l(0.6, 0.24, 9, 0.42, 1), l(0.27, 0.32, 9, 0.7, 1)],
  governance: [l(0.9, 0.06, 24, 0.22, 1), l(0.56, 0.36, 6, 0.4, 0.5), l(0.24, 0.35, 6, 0.7, 1)],
  directory: [l(0.86, 0.12, 10, 0.1, 1), l(0.62, 0.17, 10, 0.12, -1), l(0.36, 0.28, 10, 0.4, 1)],
  containment: [l(0.96, 0.015, 60, 0.12, 1), l(0.5, 0.3, 5, 0.55, 1), l(0.17, 0.12, 10, 0.8, 1)],
  key: [l(0.74, 0.28, 3, 0.35, 1), l(0.6, 0.3, 6, 0.55, 1), l(0.2, 0.2, 12, 0.8, 1)],
  certificate: [l(0.9, 0.08, 36, 0.12, 1), l(0.66, 0.16, 18, 0.25, 1), l(0.36, 0.3, 9, 0.7, 1)],
  agent: [l(0.74, 0.24, 8, 0.3, 1, 0.08, 16), l(0.44, 0.34, 4, 0.5, 1), l(0.18, 0.2, 8, 0.8, 1)],
  padlock: [l(0.86, 0.13, 4, 0.7, 0.5), l(0.4, 0.2, 4, 0.5, -0.5), l(0.16, 0.05, 4, 0.8, 1)],
  book: [l(0.76, 0.2, 12, 0.5, 1, 0.07, 3), l(0.42, 0.3, 6, 0.6, 1), l(0.16, 0.3, 3, 0.7, 1)],
};

/** A pattern of its own for any name: same name, same seal. */
export function sealFor(name: string): Seal {
  let h = 2166136261;
  for (const ch of name) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const pick = (lo: number, hi: number) => {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    return lo + (h % 1000) / 1000 * (hi - lo);
  };
  const n = Math.round(pick(3, 9));
  const outer = n * Math.round(pick(1, 4));
  const turn = () => (pick(0, 1) > 0.5 ? 1 : -1);
  return [
    l(0.8, Math.min(0.24, 1.6 / outer), outer, pick(0.08, 0.5), turn()),
    l(pick(0.42, 0.58), pick(0.12, 0.42), n, pick(0.2, 0.7), turn()),
    l(pick(0.14, 0.26), pick(0.05, 0.35), n, 0.7, turn()),
  ];
}

export const COPIES = 14;
const TAU = Math.PI * 2;

const radius = (q: Layer, a: number, k: number, spin: number, flat: number) =>
  q.r * (1 - q.spread * k * (1 - flat * 0.8)) *
  (1 + (1 - flat) * (q.amp * Math.cos(q.n * a + q.twist * k * TAU + spin) + (q.amp2 ?? 0) * Math.cos((q.m ?? 0) * a - spin * 1.3)));

type DrawSeal = {x: number; y: number; size: number; from: Seal; to: Seal; mix: number; spin: number; inks: string[]; drawn?: number; flat?: number; copies?: number; points?: number};

/** `mix` blends two seals, `drawn` engraves the lines from 0 to 1, `flat` irons the waves out. */
export function drawSeal(c: CanvasRenderingContext2D, o: DrawSeal) {
  const {copies = COPIES, points = 480, drawn = 1, flat = 0} = o;
  for (let i = 0; i < 3; i++) {
    c.strokeStyle = o.inks[i];
    for (let j = 0; j < copies; j++) {
      const k = j / copies;
      const upto = Math.min(1, Math.max(0, drawn * 1.6 - k * 0.4 - i * 0.1));
      if (upto <= 0) continue;
      c.beginPath();
      const steps = Math.ceil(points * upto);
      for (let p = 0; p <= steps; p++) {
        const a = (p / points) * TAU;
        const r = o.size * ((1 - o.mix) * radius(o.from[i], a, k, o.spin, flat) + o.mix * radius(o.to[i], a, k, o.spin, flat));
        const x = o.x + r * Math.sin(a), y = o.y - r * Math.cos(a);
        p ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
  }
}

/** Braided lines between two seals. `cut` opens a gap from the middle outward. */
export function drawBraid(c: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, width: number, spin: number, cut: number, drawn: number) {
  const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  const half = 0.5 * (1 - cut);
  for (let k = 0; k < 6; k++) {
    for (const [a, b] of cut > 0 ? [[0, half], [1 - half, 1]] : [[0, drawn]]) {
      if (b - a < 0.02) continue;
      c.beginPath();
      for (let p = 0; p <= 40; p++) {
        const t = a + ((b - a) * p) / 40;
        const w = width * Math.sin(t * TAU * 1.5 + (k * TAU) / 6 + spin) * (1 - cut * 0.7);
        const x = x1 + (x2 - x1) * t + nx * w, y = y1 + (y2 - y1) * t + ny * w;
        p ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
  }
}
