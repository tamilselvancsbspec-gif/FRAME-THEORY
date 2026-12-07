import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CinematicLoaderProps {
  onComplete: () => void;
}

export function CinematicLoader({ onComplete }: CinematicLoaderProps) {
  const [frameCount, setFrameCount] = useState(1);
  const [dismissed, setDismissed] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerLockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDismissed(true);
      onComplete();
      return;
    }

    // 24fps cinema frame counter ticks up during intro
    const counter = { val: 1 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onComplete();
        },
      });

      tl.to(counter, {
        val: 24,
        duration: 0.95,
        ease: 'power2.inOut',
        onUpdate: () => setFrameCount(Math.round(counter.val)),
      })
        .from(
          '.loader-reticle',
          {
            scale: 0.86,
            opacity: 0,
            duration: 0.55,
            ease: 'power3.out',
          },
          0
        )
        .from(
          '.loader-title-word',
          {
            y: 22,
            opacity: 0,
            stagger: 0.08,
            duration: 0.55,
            ease: 'power3.out',
          },
          0.12
        )
        .fromTo(
          '.loader-bar-fill',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: 'power2.inOut' },
          0.1
        )
        .to(
          centerLockupRef.current,
          {
            opacity: 0,
            scale: 0.96,
            duration: 0.3,
            ease: 'power2.in',
          },
          1.05
        )
        .to(
          topCurtainRef.current,
          {
            yPercent: -100,
            duration: 0.7,
            ease: 'expo.inOut',
          },
          1.2
        )
        .to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.7,
            ease: 'expo.inOut',
          },
          1.2
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
    >
      {/* Top & Bottom Cinema Shutter Curtains */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#0A0A0A] border-b border-[#B58B58]/25"
      />
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0A0A0A] border-t border-[#B58B58]/25"
      />

      {/* Center Viewfinder Lockup */}
      <div
        ref={centerLockupRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6"
      >
        <div className="loader-reticle relative flex flex-col items-center border border-[#B58B58]/35 bg-[#101010]/90 px-10 py-8 md:px-14 md:py-10">
          {/* Corner Frame Brackets */}
          <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#B58B58]" />
          <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#B58B58]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#B58B58]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#B58B58]" />

          <div className="flex items-center gap-3 overflow-hidden">
            <span className="loader-title-word font-display text-2xl font-bold tracking-[0.2em] text-[#F3F0E9] uppercase md:text-4xl">
              FRAME
            </span>
            <span className="loader-title-word font-display text-2xl font-bold tracking-[0.2em] text-[#B58B58] uppercase md:text-4xl">
              THEORY
            </span>
          </div>

          <p className="loader-title-word mt-2.5 text-xs tracking-[0.24em] text-[#77766F] uppercase">
            Every Frame Has a Story
          </p>

          {/* Film Gate Progress Bar */}
          <div className="mt-6 h-[2px] w-48 overflow-hidden bg-[#F3F0E9]/10">
            <div className="loader-bar-fill h-full w-full origin-left bg-[#B58B58]" />
          </div>

          <div className="mt-3 flex w-48 items-center justify-between text-[11px] text-[#77766F] tabular-nums">
            <span>CHENNAI · IN</span>
            <span>{String(frameCount).padStart(2, '0')} FPS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
