import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Play, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroSlide {
  id: string;
  type: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  category: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-video-lead',
    type: 'video',
    src: '/videos/frame-theory-hero.mp4',
    poster: '/src/assets/images/hero_cinema_production_1796619080778.jpg',
    alt: 'Frame Theory opening showreel video across Chennai events and productions',
    category: '2026 Motion Reel',
    caption: 'Opening Motion Reel · Event Films & Visual Production',
  },
  {
    id: 'slide-1',
    type: 'image',
    src: '/src/assets/images/hero_cinema_production_1796619080778.jpg',
    alt: 'Frame Theory cinematographer filming a live evening event in Chennai on a gimbal cinema rig',
    category: 'Event Films & Visual Production',
    caption: 'Live Gimbal & Cinema Rig Coverage · Chennai',
  },
  {
    id: 'slide-2',
    type: 'image',
    src: '/src/assets/images/portfolio_wedding_celebration_1796619081895.jpg',
    alt: 'South Indian wedding celebration lit by warm brass oil lamps in Chennai',
    category: 'Weddings & Celebrations',
    caption: 'Intimate Heritage & Celebration Storytelling',
  },
  {
    id: 'slide-3',
    type: 'image',
    src: '/src/assets/images/portfolio_concert_stage_1796619081555.jpg',
    alt: 'Live music concert stage bathed in warm bronze volumetric light beams',
    category: 'Concerts & Aftermovies',
    caption: 'Multi-Camera Arena & Live Stage Films',
  },
  {
    id: 'slide-4',
    type: 'image',
    src: '/src/assets/images/portfolio_fashion_runway_1796619081974.jpg',
    alt: 'Urban fashion runway film still with crisp architectural rim lighting',
    category: 'Fashion Events',
    caption: 'Runway Motion & Editorial Lookbooks',
  },
  {
    id: 'slide-5',
    type: 'image',
    src: '/src/assets/images/portfolio_corporate_summit_1796619082695.jpg',
    alt: 'Corporate leadership summit keynote speaker framed in dark minimalist auditorium',
    category: 'Corporate Events',
    caption: 'Keynotes, Summits & Executive Interviews',
  },
  {
    id: 'slide-6',
    type: 'image',
    src: '/src/assets/images/portfolio_hackathon_campus_1796619082724.jpg',
    alt: 'Late-night university hackathon and tech symposium documentary still',
    category: 'College Fests & Hackathons',
    caption: '24-Hour Symposiums & Campus Cultural Reels',
  },
];

interface HeroSectionProps {
  onExploreWork: () => void;
  onBookProject: () => void;
  onPlayShowreel: () => void;
}

export function HeroSection({
  onExploreWork,
  onBookProject,
  onPlayShowreel,
}: HeroSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [interactionTick, setInteractionTick] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const parallaxBgRef = useRef<HTMLDivElement>(null);
  const parallaxFrameRef = useRef<HTMLDivElement>(null);
  const parallaxTextRef = useRef<HTMLDivElement>(null);
  const slideLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const prevIndexRef = useRef<number>(0);

  const goToSlide = useCallback((nextIdx: number, dir: 1 | -1) => {
    const normalized = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    setDirection(dir);
    setCurrentIndex((prev) => {
      prevIndexRef.current = prev;
      return normalized;
    });
    setInteractionTick((t) => t + 1);
  }, []);

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1, 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1, -1);
  }, [currentIndex, goToSlide]);

  // Page Top Parallax (GSAP ScrollTrigger multi-layer depth)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-copy-animate', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        delay: 1.25,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (parallaxBgRef.current) {
        gsap.to(parallaxBgRef.current, {
          yPercent: 22,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (parallaxFrameRef.current) {
        gsap.to(parallaxFrameRef.current, {
          yPercent: 10,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (parallaxTextRef.current) {
        gsap.to(parallaxTextRef.current, {
          y: -64,
          opacity: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // GSAP Slide Transition & keep opening video playing when active
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const incomingEl = slideLayerRefs.current[currentIndex];
    const outgoingIdx = prevIndexRef.current;
    const outgoingEl = outgoingIdx !== currentIndex ? slideLayerRefs.current[outgoingIdx] : null;

    if (HERO_SLIDES[currentIndex]?.type === 'video' && heroVideoRef.current) {
      heroVideoRef.current.play().catch(() => {});
    }

    if (!incomingEl) return;

    if (prefersReduced) {
      slideLayerRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, { opacity: idx === currentIndex ? 1 : 0, zIndex: idx === currentIndex ? 10 : 0 });
      });
      return;
    }

    gsap.killTweensOf(incomingEl);
    if (outgoingEl) gsap.killTweensOf(outgoingEl);

    slideLayerRefs.current.forEach((el, idx) => {
      if (!el || idx === currentIndex || idx === outgoingIdx) return;
      gsap.set(el, { opacity: 0, zIndex: 0 });
    });

    if (outgoingEl) {
      gsap.set(outgoingEl, { zIndex: 5 });
      gsap.to(outgoingEl, {
        opacity: 0,
        xPercent: direction * -4,
        duration: 0.85,
        ease: 'power2.inOut',
      });
    }

    gsap.set(incomingEl, { zIndex: 10 });
    gsap.fromTo(
      incomingEl,
      {
        opacity: 0,
        xPercent: direction * 5,
        scale: HERO_SLIDES[currentIndex]?.type === 'video' ? 1.02 : 1.09,
      },
      {
        opacity: 1,
        xPercent: 0,
        scale: 1,
        duration: 1.15,
        ease: 'power3.out',
      }
    );
  }, [currentIndex, direction]);

  // Auto-advance (gives opening video slide 9s, photo slides 5s)
  useEffect(() => {
    const delayMs = HERO_SLIDES[currentIndex]?.type === 'video' ? 9000 : 5000;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setCurrentIndex((prev) => {
        prevIndexRef.current = prev;
        return (prev + 1) % HERO_SLIDES.length;
      });
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [currentIndex, interactionTick]);

  // Keyboard arrow navigation when focused inside hero
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (window.scrollY > window.innerHeight * 0.6) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  const activeSlide = HERO_SLIDES[currentIndex];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#101010] pt-24 pb-24"
    >
      {/* Page Top Parallax Background: Opening Video Slide + Photo Slides */}
      <div ref={parallaxBgRef} className="absolute inset-0 z-0 will-change-transform">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            ref={(el) => {
              slideLayerRefs.current[idx] = el;
            }}
            aria-hidden={idx !== currentIndex}
            style={{ opacity: idx === 0 ? 1 : 0, zIndex: idx === 0 ? 10 : 0 }}
            className="absolute inset-0 will-change-transform"
          >
            {slide.type === 'video' ? (
              <video
                ref={heroVideoRef}
                src={slide.src}
                poster={slide.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={slide.alt}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <img
                src={slide.src}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            )}
          </div>
        ))}

        {/* Measured cinema scrims for >=4.5:1 legibility across all frames */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-[#101010]/55" />
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#101010] via-[#101010]/30 to-[#101010]/70" />
      </div>

      {/* Midground Parallax Viewfinder Framing */}
      <div
        ref={parallaxFrameRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-24 bottom-20 z-20 hidden border border-[#F3F0E9]/12 lg:block will-change-transform"
      >
        <span className="absolute -top-px -left-px h-5 w-5 border-t-2 border-l-2 border-[#B58B58]/70" />
        <span className="absolute -top-px -right-px h-5 w-5 border-t-2 border-r-2 border-[#B58B58]/70" />
        <span className="absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-[#B58B58]/70" />
        <span className="absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-[#B58B58]/70" />
      </div>

      {/* Left & Right PREV / NEXT Edge Slider Controls */}
      <button
        type="button"
        data-cursor="PREV"
        onClick={handlePrev}
        aria-label="Previous hero slide"
        className="group absolute left-3 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2.5 px-4 py-4 text-xs font-semibold tracking-[0.18em] text-[#F3F0E9]/90 uppercase transition-colors hover:text-[#B58B58] md:left-8 md:inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58]"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden="true"
        />
        <span>Prev</span>
      </button>

      <button
        type="button"
        data-cursor="NEXT"
        onClick={handleNext}
        aria-label="Next hero slide"
        className="group absolute right-3 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-2.5 px-4 py-4 text-xs font-semibold tracking-[0.18em] text-[#F3F0E9]/90 uppercase transition-colors hover:text-[#B58B58] md:right-8 md:inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58]"
      >
        <span>Next</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </button>

      {/* Foreground Parallax Centered Hero Content */}
      <div
        ref={parallaxTextRef}
        className="relative z-30 mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center md:px-10 will-change-transform"
      >
        <p className="hero-copy-animate mb-4 text-xs font-medium tracking-[0.22em] text-[#B58B58] uppercase md:text-sm">
          {STUDIO_INFO.name} · {activeSlide.category}
        </p>

        <h1 className="hero-copy-animate font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-tight text-[#F3F0E9]">
          Every Frame Has a Story.
        </h1>

        <p className="hero-copy-animate mt-4 max-w-2xl text-base leading-relaxed text-[#F3F0E9]/90 md:text-xl">
          We capture moments. We create visual stories.
        </p>

        {/* Studio Contact & Location */}
        <div className="hero-copy-animate mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#F3F0E9]/85 md:text-sm">
          <a
            href={`tel:${STUDIO_INFO.phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-[#B58B58] tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#B58B58]" aria-hidden="true" />
            <span>{STUDIO_INFO.phoneDisplay}</span>
          </a>
          <span aria-hidden="true" className="text-[#F3F0E9]/30">
            ·
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#B58B58]" aria-hidden="true" />
            <span>{STUDIO_INFO.city}</span>
          </span>
        </div>

        {/* Action Buttons */}
        <div className="hero-copy-animate mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            type="button"
            onClick={onExploreWork}
            className="inline-flex items-center justify-center bg-[#B58B58] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#101010] uppercase transition-colors duration-200 hover:bg-[#CCA473] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F0E9]"
          >
            Explore Our Work
          </MagneticButton>

          <MagneticButton
            type="button"
            onClick={onBookProject}
            className="inline-flex items-center justify-center border border-[#F3F0E9]/45 bg-[#101010]/45 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F3F0E9] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#B58B58] hover:text-[#B58B58] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B58B58]"
          >
            Book a Project
          </MagneticButton>

          <button
            type="button"
            onClick={onPlayShowreel}
            className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F3F0E9]/85 uppercase transition-colors hover:text-[#B58B58] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current text-[#B58B58]" aria-hidden="true" />
            <span>Watch Showreel</span>
          </button>
        </div>

        {/* Mobile Prev / Next Controls */}
        <div className="hero-copy-animate mt-7 flex items-center gap-6 md:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-widest text-[#F3F0E9]/90 uppercase cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Prev</span>
          </button>
          <span className="text-xs text-[#77766F] tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold tracking-widest text-[#F3F0E9]/90 uppercase cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Slide Indicator Strip */}
      <div className="absolute bottom-14 left-0 right-0 z-30 mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-5 md:bottom-16 md:px-10">
        <p className="hidden text-xs text-[#F3F0E9]/75 md:block">
          {String(currentIndex + 1).padStart(2, '0')} · {activeSlide.caption}
        </p>

        <div className="mx-auto flex items-center gap-2 md:mx-0" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`View slide ${idx + 1}: ${slide.category}`}
                onClick={() => goToSlide(idx, idx >= currentIndex ? 1 : -1)}
                className="group py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58]"
              >
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    isActive
                      ? 'w-10 bg-[#B58B58]'
                      : 'w-5 bg-[#F3F0E9]/30 group-hover:bg-[#F3F0E9]/65'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
