import {useEffect, useRef, type ReactNode} from 'react';
import {N, type Stroke} from './figures';

const K = 130, DAMP = 17, STAGGER = 5, BOIL = 130;

/** A slow, continuous bend applied to the whole sheet, so joined strokes stay joined. */
function pathOf(v: ArrayLike<number>, o: number, seed: number) {
  let d = '';
  for (let i = 0; i < 6; i += 2) {
    const x = v[o + i], y = v[o + i + 1];
    const px = x + 1.7 * Math.sin(y * 0.043 + seed) + 0.8 * Math.sin(x * 0.11 + seed * 2.3);
    const py = y + 1.7 * Math.sin(x * 0.039 + seed * 1.7) + 0.8 * Math.sin(y * 0.12 + seed);
    d += (i === 0 ? 'M' : i === 2 ? 'Q' : ' ') + px.toFixed(1) + ' ' + py.toFixed(1);
  }
  return d;
}

/** Draws `strokes`, and springs each one to its new place when they change. */
export function Marks({strokes, from, label, children}: {strokes: Stroke[]; from?: Stroke[]; label: string; children?: ReactNode}) {
  const group = useRef<SVGGElement>(null);
  const sim = useRef<{x: Float32Array; v: Float32Array; raf: number; first: boolean} | null>(null);

  useEffect(() => {
    const paths = group.current!.children;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = (from ?? strokes).flatMap(s => s.v);
    const s = (sim.current ??= {x: Float32Array.from(start), v: new Float32Array(N * 7), raf: 0, first: true});
    const goal = strokes.flatMap(q => q.v);
    const paint = (seed: number) => {
      for (let i = 0; i < N; i++) {
        paths[i].setAttribute('d', pathOf(s.x, i * 7, seed));
        paths[i].setAttribute('stroke-width', s.x[i * 7 + 6].toFixed(1));
      }
    };
    strokes.forEach((q, i) => paths[i].setAttribute('class', q.tone));
    if (still) {
      s.x.set(goal);
      paint(1);
      return;
    }
    const wait = s.first && from ? 350 : 0;
    s.first = false;
    const t0 = performance.now();
    let last = t0;
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      let moving = now - t0 < wait + N * STAGGER;
      for (let i = 0; i < N; i++) {
        if (now - t0 < wait + i * STAGGER) continue;
        for (let j = i * 7; j < i * 7 + 7; j++) {
          const gap = goal[j] - s.x[j];
          s.v[j] += (gap * K - s.v[j] * DAMP) * dt;
          s.x[j] += s.v[j] * dt;
          if (Math.abs(gap) > 0.15 || Math.abs(s.v[j]) > 1) moving = true;
        }
      }
      paint(moving ? 1 + (Math.floor((now - t0) / BOIL) % 4) * 0.9 : 1);
      if (moving) s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.raf);
  }, [strokes, from]);

  // The server draws the finished picture; the effect above takes over in the browser.
  const initial = useRef(strokes).current;
  return (
    <svg className="marks" viewBox="0 0 400 400" role="img" aria-label={label}>
      <g ref={group}>
        {initial.map((s, i) => <path key={i} className={s.tone} strokeWidth={s.v[6]} d={pathOf(s.v, 0, 1)} />)}
      </g>
      {children}
    </svg>
  );
}
