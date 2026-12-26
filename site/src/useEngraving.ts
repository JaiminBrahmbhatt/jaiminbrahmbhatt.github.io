import {useEffect, useRef} from 'react';

export type Frame = {c: CanvasRenderingContext2D; w: number; h: number; spin: number; drawn: number; dt: number; still: boolean; inks: string[]};

/**
 * Runs a canvas that turns with scrolling and the pointer, and stops drawing
 * once everything has come to rest or left the screen.
 * `draw` returns true while it still has something of its own to finish.
 */
export function useEngraving(draw: (f: Frame) => boolean, deps: unknown[]) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef(draw);
  latest.current = draw;
  const wake = useRef(() => {});

  useEffect(() => {
    const el = canvas.current!, c = el.getContext('2d')!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)'), dark = matchMedia('(prefers-color-scheme: dark)');
    let raf = 0, last = 0, seen = false, spin = 0, speed = 0, drawn = motion.matches ? 1 : 0, y = scrollY, px = NaN;
    let inks: string[] = [];
    const size = () => {
      const ratio = Math.min(2, devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      const s = getComputedStyle(el);
      inks = ['--ink-1', '--ink-2', '--ink-3'].map(v => s.getPropertyValue(v).trim());
      go();
    };
    const tick = (now: number) => {
      const dt = last ? Math.min(0.04, (now - last) / 1000) : 0.016;
      last = now;
      speed *= Math.exp(-2.6 * dt);
      spin += speed * dt;
      if (drawn < 1) drawn = Math.min(1, drawn + dt / 1.7);
      const ratio = el.width / Math.max(1, el.clientWidth);
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      c.clearRect(0, 0, el.clientWidth, el.clientHeight);
      c.lineWidth = 0.9;
      const busy = latest.current({c, w: el.clientWidth, h: el.clientHeight, spin, drawn: 1 - (1 - drawn) ** 2, dt, still: motion.matches, inks});
      raf = seen && (busy || drawn < 1 || Math.abs(speed) > 0.02) ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const go = () => { if (!raf && seen) raf = requestAnimationFrame(tick); };
    const push = (by: number) => {
      if (motion.matches) return;
      speed = Math.max(-5, Math.min(5, speed + by));
      go();
    };
    const onScroll = () => { push((scrollY - y) * 0.012); y = scrollY; };
    const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse' && !Number.isNaN(px)) push((e.clientX - px) * 0.006); px = e.clientX; };
    wake.current = go;
    const ro = new ResizeObserver(size);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); });
    io.observe(el);
    addEventListener('scroll', onScroll, {passive: true});
    addEventListener('pointermove', onMove, {passive: true});
    dark.addEventListener('change', size);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener('scroll', onScroll);
      removeEventListener('pointermove', onMove);
      dark.removeEventListener('change', size);
    };
  }, []);
  useEffect(() => wake.current(), deps);
  return canvas;
}
