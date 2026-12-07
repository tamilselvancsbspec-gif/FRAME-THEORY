import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function StudioCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xRing = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });
    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      gsap.to([ring, dot], { opacity: 1, duration: 0.25, overwrite: 'auto' });
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorTarget) {
        setLabel(cursorTarget.dataset.cursor || '');
      } else {
        setLabel('');
      }
    };

    const onLeave = () => {
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  const hasLabel = label.length > 0;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] hidden lg:block">
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          hasLabel
            ? 'h-16 w-16 border-[#B58B58] bg-[#B58B58] text-[#101010]'
            : 'h-8 w-8 border-[#B58B58]/60 bg-transparent'
        }`}
      >
        {hasLabel && (
          <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#F3F0E9] transition-opacity duration-150 ${
          hasLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
