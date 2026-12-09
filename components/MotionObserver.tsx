'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { formatNumber } from './CountUp';

const DURATION = 1200;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function setValue(el: HTMLElement, value: number) {
  const decimals = Number(el.dataset.decimals ?? 0);
  el.textContent = `${el.dataset.prefix ?? ''}${formatNumber(value, decimals)}${el.dataset.suffix ?? ''}`;
}

function runCount(el: HTMLElement) {
  const to = Number(el.dataset.countup);
  const from = Number(el.dataset.from ?? 0);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION);
    setValue(el, t === 1 ? to : from + (to - from) * easeOut(t));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const MAX_TILT = 9; // degrees

/**
 * Pointer effects, delegated from the document so server components only need a data attribute:
 * - [data-tilt]: 3D tilt towards the pointer, plus --gx/--gy for a glare highlight
 * - [data-spotlight]: --mx/--my for a glow that follows the pointer
 * Skipped for touch screens and reduced motion.
 */
function usePointerEffects() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    let active: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const reset = (el: HTMLElement) => {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.classList.remove('is-tilting');
    };

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target as Element | null;
      const tilt = target?.closest<HTMLElement>('[data-tilt]') ?? null;
      if (active && active !== tilt) reset(active);
      active = tilt;
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const max = Number(tilt.dataset.tilt) || MAX_TILT;
        tilt.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`);
        tilt.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`);
        tilt.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        tilt.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
        tilt.classList.add('is-tilting');
      }
      document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (e.clientY < r.top - 200 || e.clientY > r.bottom + 200) return;
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/** Scroll reveals, count-ups and pointer effects. All content is fully visible without this. */
export function MotionObserver() {
  const pathname = usePathname();
  usePointerEffects();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-in)'));
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-countup]:not([data-counted])'));

    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'));
      root.classList.add('motion-ready');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.classList.add('is-in');
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );

    // Counters start the moment any part is on screen, so they never sit at 0 at the fold.
    const countIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          countIo.unobserve(entry.target);
          runCount(entry.target as HTMLElement);
        }
      },
      { threshold: 0 },
    );

    reveals.forEach((el) => io.observe(el));
    counters.forEach((el) => {
      el.dataset.counted = '1';
      setValue(el, Number(el.dataset.from ?? 0));
      countIo.observe(el);
    });
    root.classList.add('motion-ready');

    return () => {
      io.disconnect();
      countIo.disconnect();
    };
  }, [pathname]);

  return null;
}
