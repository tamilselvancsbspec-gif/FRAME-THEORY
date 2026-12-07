import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STUDIO_INFO } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'Story Before Gear',
    copy: 'Every lens choice, camera movement, and sound mic placement starts with narrative intent—capturing human emotion and atmosphere rather than mechanical checklists.',
  },
  {
    number: '02',
    title: 'Unobtrusive Presence',
    copy: 'Live moments dissolve when a crew disrupts the room. Our operators work light, agile, and observant so speakers, artists, and families remain completely natural.',
  },
  {
    number: '03',
    title: 'Cinema-Grade Post',
    copy: 'All editing, sound design, and film-inspired color grading are crafted in-house in Chennai, ensuring consistent pacing from 30-second reels to full aftermovies.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-animate', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.about-parallax-img',
        { yPercent: -7, scale: 1.1 },
        {
          yPercent: 7,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-parallax-wrap',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-[#F3F0E9]/10 bg-[#171716] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial Studio Story */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="about-animate text-xs font-medium tracking-[0.18em] text-[#B58B58] uppercase">
                About Frame Theory
              </p>
              <h2 className="about-animate mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#F3F0E9] md:text-5xl">
                An Independent Chennai Film Studio Built Around Live Moments.
              </h2>
              <p className="about-animate mt-6 text-base leading-relaxed text-[#F3F0E9]/85">
                Born in {STUDIO_INFO.city}, FRAME THEORY is an independent event film and visual
                production collective driven by cinema craft. We believe an unscripted stage cue,
                a quiet backstage breath, or a thunderous crowd roar carries as much narrative
                weight as a scripted feature film.
              </p>
              <p className="about-animate mt-4 text-sm leading-relaxed text-[#77766F] md:text-base">
                From packed university cultural festivals and overnight hackathons to heritage
                weddings, corporate summits, and runway shows, our crew brings deliberate
                framing, rich shadow-and-light balance, and modern sound-first editing to every
                commission.
              </p>
            </div>

            <div className="about-animate mt-10 border-t border-[#F3F0E9]/10 pt-6">
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-2xl font-bold text-[#F3F0E9]">Chennai</p>
                  <p className="mt-1 text-xs text-[#77766F]">Home Base & Edit Suite</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F3F0E9]">4K Cinema</p>
                  <p className="mt-1 text-xs text-[#77766F]">Anamorphic & Full-Frame</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F3F0E9]">Pan-India</p>
                  <p className="mt-1 text-xs text-[#77766F]">Travel-Ready Production</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Frame + Studio Pillars */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="about-animate about-parallax-wrap relative aspect-[16/10] w-full overflow-hidden border border-[#F3F0E9]/10 bg-[#101010]">
              <img
                src="/src/assets/images/portfolio_wedding_celebration_1796619081895.jpg"
                alt="Editorial storytelling still from a South Indian celebration in Chennai"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="about-parallax-img h-full w-full object-cover will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F3F0E9]/85">
                <span>Natural Light & Ambient Cinema</span>
                <span className="text-[#B58B58]">Chennai, India</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {STUDIO_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="about-animate border border-[#F3F0E9]/10 bg-[#101010] p-5"
                >
                  <span className="font-display text-xs font-semibold text-[#B58B58] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-[#F3F0E9]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#77766F]">{pillar.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
