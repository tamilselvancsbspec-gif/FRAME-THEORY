import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StoryPhase {
  step: string;
  title: string;
  headline: string;
  copy: string;
  spec: string;
  image: string;
  alt: string;
}

const STORY_PHASES: StoryPhase[] = [
  {
    step: '01',
    title: 'Capture',
    headline: 'Agile Cinema Rigs Inside Live Crowds.',
    copy: 'We step into concerts, mandapams, stages, and hackathons with compact full-frame and anamorphic setups—moving silently so every reaction stays authentic.',
    spec: '4K RAW · Gimbal & Prime Lenses',
    image: '/src/assets/images/hero_cinema_production_1796619080778.jpg',
    alt: 'Cinematographer operating a gimbal cinema rig in Chennai',
  },
  {
    step: '02',
    title: 'Rhythm',
    headline: 'Edited to Crowd Energy and Sound.',
    copy: 'Every cut is built from live board audio, applause swells, and spoken emotion—transforming raw event timelines into tight, magnetic visual pacing.',
    spec: '24fps Narrative · Soundboard Sync',
    image: '/src/assets/images/portfolio_concert_stage_1796619081555.jpg',
    alt: 'Live music stage with warm tungsten lighting beams',
  },
  {
    step: '03',
    title: 'Grade',
    headline: 'Sculpted Shadows & Warm Bronze Tone.',
    copy: 'In-house color grading preserves rich deep blacks and natural skin tones under harsh stage LEDs or warm evening oil lamps.',
    spec: '10-Bit Color · Custom Film LUTs',
    image: '/src/assets/images/portfolio_fashion_runway_1796619081974.jpg',
    alt: 'Monochrome editorial runway frame with warm rim lighting',
  },
  {
    step: '04',
    title: 'Release',
    headline: 'Rapid Reels & Timeless Master Films.',
    copy: 'From overnight 9:16 social drops while buzz is peaking to polished 4K aftermovies and highlight films built to outlast the season.',
    spec: '24–48h Reels · 4K Master Cut',
    image: '/src/assets/images/portfolio_hackathon_campus_1796619082724.jpg',
    alt: 'University creators collaborating during a night hackathon',
  },
];

export function ScrollytellingStage() {
  const containerRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameBoxRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !pinRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        // Premotio-style pinned scroll stage with frame clip-path expansion & phase sync
        ScrollTrigger.create({
          trigger: pinRef.current,
          start: 'top top',
          end: '+=240%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = Math.min(
              STORY_PHASES.length - 1,
              Math.floor(p * STORY_PHASES.length)
            );
            setActiveIndex(nextIdx);
          },
        });

        if (frameBoxRef.current) {
          gsap.fromTo(
            frameBoxRef.current,
            { clipPath: 'inset(10% 8% 10% 8%)', scale: 0.94 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: pinRef.current,
                start: 'top 60%',
                end: 'top top',
                scrub: 0.8,
              },
            }
          );
        }
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const currentPhase = STORY_PHASES[activeIndex];

  return (
    <section
      ref={containerRef}
      aria-label="Production Workflow Scrollytelling"
      className="border-t border-[#F3F0E9]/10 bg-[#101010]"
    >
      {/* Desktop Pinned Premotio-Style Scrollytelling Stage */}
      <div
        ref={pinRef}
        className="mx-auto hidden min-h-[100svh] max-w-[1360px] flex-col justify-center px-10 py-16 lg:flex"
      >
        <div className="mb-8 flex items-end justify-between border-b border-[#F3F0E9]/10 pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#B58B58] uppercase">
              Studio Motion Process
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#F3F0E9]">
              How Every Frame Comes Alive.
            </h2>
          </div>

          <div className="flex items-center gap-6">
            {STORY_PHASES.map((phase, idx) => (
              <button
                key={phase.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left transition-colors cursor-pointer ${
                  idx === activeIndex ? 'text-[#B58B58]' : 'text-[#77766F] hover:text-[#F3F0E9]'
                }`}
              >
                <span className="block text-[11px] tabular-nums">{phase.step}</span>
                <span className="font-display text-sm font-semibold">{phase.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 items-center gap-10">
          {/* Left Narrative Column */}
          <div className="col-span-5 space-y-6">
            <div className="text-xs font-medium tracking-[0.18em] text-[#B58B58] uppercase tabular-nums">
              Phase {currentPhase.step} · {currentPhase.title}
            </div>

            <h3 className="font-display text-4xl font-bold leading-tight text-[#F3F0E9] transition-all duration-300">
              {currentPhase.headline}
            </h3>

            <p className="text-base leading-relaxed text-[#F3F0E9]/80">
              {currentPhase.copy}
            </p>

            <div className="border-t border-[#F3F0E9]/10 pt-5 text-xs text-[#77766F]">
              {currentPhase.spec}
            </div>
          </div>

          {/* Right Animated Cinema Viewport */}
          <div className="col-span-7">
            <div
              ref={frameBoxRef}
              className="relative aspect-[16/10] w-full overflow-hidden border border-[#F3F0E9]/15 bg-[#0A0A0A] will-change-transform"
            >
              {STORY_PHASES.map((phase, idx) => (
                <img
                  key={phase.step}
                  src={phase.image}
                  alt={phase.alt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent" />
              <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-[#F3F0E9]/85">
                <span className="font-display font-semibold">{currentPhase.title}</span>
                <span className="tabular-nums text-[#B58B58]">
                  {currentPhase.step} / 04
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Clean Stacked Flow */}
      <div className="mx-auto max-w-[1360px] px-5 py-16 lg:hidden">
        <p className="text-xs font-medium tracking-[0.2em] text-[#B58B58] uppercase">
          Studio Motion Process
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F0E9]">
          How Every Frame Comes Alive.
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {STORY_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="overflow-hidden border border-[#F3F0E9]/10 bg-[#171716]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                <img
                  src={phase.image}
                  alt={phase.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-[#B58B58] tabular-nums">
                  {phase.step} · {phase.title}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#F3F0E9]">
                  {phase.headline}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#77766F]">{phase.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
