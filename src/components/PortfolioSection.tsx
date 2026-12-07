import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Film } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioSectionProps {
  onInquireProject: (category: string) => void;
  selectedCategoryProp?: PortfolioCategory | null;
}

export function PortfolioSection({
  onInquireProject,
  selectedCategoryProp,
}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (selectedCategoryProp) {
      setSelectedCategory(selectedCategoryProp);
    }
  }, [selectedCategoryProp]);

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory);

  // GSAP inner-image scroll parallax for animatic depth
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.portfolio-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.08 },
          {
            yPercent: 6,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Premotio-style scroll velocity skew
      const proxy = { skew: 0 };
      const skewSetter = gsap.quickSetter('.portfolio-velocity-card', 'skewY', 'deg');
      const clamp = gsap.utils.clamp(-2.4, 2.4);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const skew = clamp(self.getVelocity() / -350);
          if (Math.abs(skew) > Math.abs(proxy.skew)) {
            proxy.skew = skew;
            gsap.to(proxy, {
              skew: 0,
              duration: 0.75,
              ease: 'power3.out',
              overwrite: true,
              onUpdate: () => skewSetter(proxy.skew),
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="border-t border-[#F3F0E9]/10 bg-[#101010] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#B58B58] uppercase">
              Selected Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F0E9] md:text-5xl">
              Stories Framed Across Every Stage.
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#77766F] md:text-sm">
            Curated studio showcase reels representing each event discipline we film.
            Replaceable sample entries are marked until new client releases are published.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio event categories"
          className="mb-10 flex flex-wrap gap-2 border-b border-[#F3F0E9]/10 pb-6"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58] ${
                  isActive
                    ? 'bg-[#B58B58] text-[#101010]'
                    : 'border border-[#F3F0E9]/12 bg-[#171716] text-[#F3F0E9]/75 hover:border-[#F3F0E9]/35 hover:text-[#F3F0E9]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Bento Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const colSpanClass =
                selectedCategory === 'All' && project.aspect === 'wide'
                  ? 'lg:col-span-7'
                  : selectedCategory === 'All'
                  ? idx === 1 || idx === 4
                    ? 'lg:col-span-5'
                    : 'lg:col-span-6'
                  : 'lg:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onMouseMove={(e) => {
                    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
                    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
                    gsap.to(e.currentTarget, {
                      rotateX: rx,
                      rotateY: ry,
                      transformPerspective: 900,
                      duration: 0.35,
                      ease: 'power2.out',
                    });
                  }}
                  onMouseLeave={(e) => {
                    gsap.to(e.currentTarget, {
                      rotateX: 0,
                      rotateY: 0,
                      duration: 0.5,
                      ease: 'power3.out',
                    });
                  }}
                  className={`portfolio-velocity-card group relative overflow-hidden border border-[#F3F0E9]/10 bg-[#171716] will-change-transform ${colSpanClass}`}
                >
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => setActiveProject(project)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0A] lg:aspect-[16/11]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="portfolio-parallax-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/30 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />
                    </div>

                    <div className="p-5 md:p-6">
                      {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#B58B58]">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="text-[#77766F]">
                          ·
                        </span>
                        <span className="text-[#77766F]">{project.format}</span>
                        <span aria-hidden="true" className="text-[#77766F]">
                          ·
                        </span>
                        <span className="text-[#77766F]">Demo Showcase</span>
                      </div>

                      <div className="mt-2.5 flex items-end justify-between gap-4">
                        <h3 className="font-display text-xl font-bold text-[#F3F0E9] transition-colors group-hover:text-[#B58B58] md:text-2xl">
                          {project.title}
                        </h3>
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#F3F0E9]/15 text-[#F3F0E9]/80 transition-colors group-hover:border-[#B58B58] group-hover:bg-[#B58B58] group-hover:text-[#101010]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#F3F0E9]/70">
                        {project.summary}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/95 p-4 backdrop-blur-md md:p-8"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto border border-[#F3F0E9]/15 bg-[#171716]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#F3F0E9]/10 px-5 py-4 md:px-8">
                <div className="flex items-center gap-2 text-xs text-[#B58B58]">
                  <Film className="h-4 w-4" aria-hidden="true" />
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true" className="text-[#77766F]">
                    ·
                  </span>
                  <span className="text-[#77766F]">{activeProject.location}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project viewer"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F3F0E9]/15 text-[#F3F0E9] transition-colors hover:border-[#B58B58] hover:text-[#B58B58] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Frame Preview */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#101010]">
                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#171716] to-transparent" />
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-12 md:p-8">
                <div className="md:col-span-7">
                  <p className="text-xs text-[#77766F]">
                    Demo Showcase Entry · Replaceable Studio Portfolio Slot
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F3F0E9] md:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#F3F0E9]/85 md:text-base">
                    {activeProject.summary}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#77766F]">
                    {activeProject.productionNotes}
                  </p>
                </div>

                <div className="flex flex-col justify-between border-t border-[#F3F0E9]/10 pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-[#77766F]">Camera & Delivery Format</p>
                      <p className="mt-1 text-sm font-medium text-[#F3F0E9] tabular-nums">
                        {activeProject.format} · {activeProject.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#77766F]">Production Scope</p>
                      <p className="mt-1 text-sm text-[#F3F0E9]/90">
                        {activeProject.servicesUsed.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const cat = activeProject.category;
                      setActiveProject(null);
                      onInquireProject(cat);
                    }}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#B58B58] px-5 py-3.5 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#CCA473] cursor-pointer"
                  >
                    <span>Book Similar Coverage</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
