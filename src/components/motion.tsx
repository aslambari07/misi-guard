'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

type MotionStyle = CSSProperties & { '--motion-delay'?: string; '--tilt-x'?: string; '--tilt-y'?: string; '--pointer-x'?: string; '--pointer-y'?: string };

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  return reduced;
}

export function MotionReveal({ children, className = '', delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'article' }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  const Tag = as;
  return <Tag ref={ref as never} className={`motion-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()} data-motion-reveal data-motion-ready="true" data-motion-state={reduced ? 'reduced' : 'active'} style={{ '--motion-delay': `${delay}ms` } as MotionStyle}>{children}</Tag>;
}

export function TiltSurface({ children, className = '', intensity = 5 }: { children: ReactNode; className?: string; intensity?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const reset = () => {
    if (frame.current) cancelAnimationFrame(frame.current);
    const element = ref.current;
    if (element) {
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
      element.style.setProperty('--pointer-x', '50%');
      element.style.setProperty('--pointer-y', '50%');
    }
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch') return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      element.style.setProperty('--tilt-x', `${(0.5 - y) * intensity}deg`);
      element.style.setProperty('--tilt-y', `${(x - 0.5) * intensity}deg`);
      element.style.setProperty('--pointer-x', `${x * 100}%`);
      element.style.setProperty('--pointer-y', `${y * 100}%`);
    });
  };

  useEffect(() => () => { if (frame.current) cancelAnimationFrame(frame.current); }, []);

  return <div ref={ref} className={`motion-tilt motion-depth-card ${className}`.trim()} data-motion-tilt data-motion-state={reduced ? 'reduced' : 'active'} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}

export function DepthCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <MotionReveal className={`motion-depth-card ${className}`.trim()}>{children}</MotionReveal>;
}

export function AmbientBackground({ className = '' }: { className?: string }) {
  const reduced = useReducedMotion();
  return <div className={`ambient-background ${className}`.trim()} data-motion-ambient data-motion-state={reduced ? 'reduced' : 'active'} aria-hidden="true"><span /><span /><span /></div>;
}

export function AnimatedMetric({ value, className = '' }: { value: number; className?: string }) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const duration = 650;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, value]);

  return <span className={className} data-motion-metric data-motion-state={reduced ? 'reduced' : 'active'}>{display}</span>;
}
