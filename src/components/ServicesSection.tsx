import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, ServiceItem } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
  selectedServiceId?: string | null;
}

export function ServicesSection({
  onSelectServiceForBooking,
  selectedServiceId,
}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!selectedServiceId) return;
    const match = SERVICES.find((s) => s.id === selectedServiceId);
    if (match) setActiveService(match);
  }, [selectedServiceId]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-row', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="border-t border-[#F3F0E9]/10 bg-[#101010] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Section Header */}
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#B58B58] uppercase">
              Production Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F0E9] md:text-5xl">
              Crafted Strictly for Film and Frame.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#77766F] md:text-base">
              We are a dedicated event film and visual production studio—not an event management
              agency. Our crew integrates cleanly with your planners and stage teams to capture
              every visual story.
            </p>
          </div>
        </div>

        {/* Interactive Asymmetric Service Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Architectural Numbered Index */}
          <div className="divide-y divide-[#F3F0E9]/10 border-y border-[#F3F0E9]/10 lg:col-span-7">
            {SERVICES.map((service) => {
              const isSelected = activeService.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveService(service)}
                  onMouseEnter={() => setActiveService(service)}
                  className={`service-row group flex w-full items-start justify-between gap-4 py-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58] ${
                    isSelected ? 'px-4 bg-[#171716]' : 'px-2 hover:bg-[#171716]/50'
                  }`}
                >
                  <div className="flex items-baseline gap-5 md:gap-8">
                    <span
                      className={`font-display text-sm font-semibold tabular-nums transition-colors ${
                        isSelected ? 'text-[#B58B58]' : 'text-[#77766F]'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <div>
                      <h3
                        className={`font-display text-xl font-semibold tracking-tight transition-colors md:text-2xl ${
                          isSelected
                            ? 'text-[#F3F0E9]'
                            : 'text-[#F3F0E9]/80 group-hover:text-[#F3F0E9]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#77766F]">{service.shortDesc}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#B58B58]'
                        : 'text-[#77766F] group-hover:text-[#F3F0E9]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Service Breakdown Panel */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="border border-[#F3F0E9]/12 bg-[#171716] p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-center justify-between text-xs text-[#B58B58]">
                    <span className="font-medium tracking-wider uppercase">
                      Service {activeService.number}
                    </span>
                    <Film className="h-4 w-4" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#F3F0E9] md:text-3xl">
                    {activeService.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#F3F0E9]/80 md:text-base">
                    {activeService.description}
                  </p>

                  <div className="mt-7 border-t border-[#F3F0E9]/10 pt-6">
                    <p className="text-xs font-medium tracking-wider text-[#77766F] uppercase">
                      Standard Deliverables
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 text-sm text-[#F3F0E9]/90"
                        >
                          <span className="h-1 w-3 bg-[#B58B58]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#F3F0E9]/10 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#77766F]">Typical Turnaround</p>
                      <p className="mt-1 text-sm font-medium text-[#F3F0E9] tabular-nums">
                        {activeService.turnaround}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#77766F]">Best Suited For</p>
                      <p className="mt-1 text-sm font-medium text-[#F3F0E9]">
                        {activeService.idealFor}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(activeService.title)}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#B58B58] px-6 py-3.5 text-sm font-semibold text-[#101010] transition-colors duration-200 hover:bg-[#CCA473] cursor-pointer"
                  >
                    <span>Book {activeService.title}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
