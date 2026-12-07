import { useState, useEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicLoader } from './components/CinematicLoader';
import { StudioCursor } from './components/StudioCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowreelPlayer } from './components/ShowreelPlayer';
import { ScrollytellingStage } from './components/ScrollytellingStage';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { QuickEnquiryModal } from './components/QuickEnquiryModal';
import { Footer } from './components/Footer';
import { PortfolioCategory } from './data/studioData';

gsap.registerPlugin(ScrollTrigger);

const SECTION_SEO: Record<string, { title: string; description: string }> = {
  home: {
    title: 'FRAME THEORY — Event Films & Visual Production | Chennai',
    description:
      'Every Frame Has a Story. Frame Theory is an independent event film and visual production studio in Chennai crafting aftermovies, highlight films, and event coverage.',
  },
  showreel: {
    title: 'Showreel — FRAME THEORY | Event Films & Visual Production',
    description:
      'Watch the Frame Theory studio showreel featuring live concerts, South Indian weddings, corporate summits, fashion runways, and campus festivals in Chennai.',
  },
  about: {
    title: 'About — FRAME THEORY | Chennai Independent Film Studio',
    description:
      'Discover Frame Theory, a Chennai-based independent event film and visual production brand built around cinematic storytelling and authentic human moments.',
  },
  services: {
    title: 'Services — FRAME THEORY | Videography, Aftermovies & Photography',
    description:
      'Event videography, event photography, highlight films, event aftermovies, social media reels, and interviews in Chennai, Tamil Nadu.',
  },
  portfolio: {
    title: 'Portfolio — FRAME THEORY | Selected Event Films & Visuals',
    description:
      'Explore Frame Theory showcase reels across concerts, weddings and celebrations, corporate events, college fests, hackathons, and fashion runways.',
  },
  contact: {
    title: 'Book a Project — FRAME THEORY | Chennai Event Film Studio',
    description:
      'Enquire with Frame Theory in Chennai for event videography, photography, highlight films, and aftermovies via booking form or WhatsApp.',
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedEventType, setPreselectedEventType] = useState<string | null>(null);
  const [navServiceId, setNavServiceId] = useState<string | null>(null);
  const [navCategory, setNavCategory] = useState<PortfolioCategory | null>(null);
  const [quickEnquiryOpen, setQuickEnquiryOpen] = useState(false);

  const marqueeRef = useRef<HTMLDivElement>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);

  const navigateTo = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Update active nav section & SEO metadata dynamically on scroll
  useEffect(() => {
    const sectionIds = ['home', 'showreel', 'about', 'services', 'portfolio', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const navKey = id === 'showreel' ? 'home' : id;
            setActiveSection(navKey);

            const meta = SECTION_SEO[id] || SECTION_SEO.home;
            document.title = meta.title;
            const descTag = document.querySelector('meta[name="description"]');
            if (descTag) {
              descTag.setAttribute('content', meta.description);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  // GSAP continuous page scroll timeline indicator & editorial marquee
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (scrollBarRef.current) {
        gsap.to(scrollBarRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        });
      }

      if (marqueeRef.current) {
        gsap.to('.marquee-track', {
          xPercent: -50,
          repeat: -1,
          duration: 28,
          ease: 'none',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Open Quick Enquiry popup only after >= 12s dwell AND user scroll intent (once per session)
  useEffect(() => {
    if (sessionStorage.getItem('ft_quick_popup_shown') === '1') return;

    let dwellElapsed = false;
    let scrolledPastFold = false;
    let triggered = false;

    const maybeTrigger = () => {
      if (triggered || !dwellElapsed || !scrolledPastFold) return;
      triggered = true;
      sessionStorage.setItem('ft_quick_popup_shown', '1');
      setQuickEnquiryOpen(true);
    };

    const timer = window.setTimeout(() => {
      dwellElapsed = true;
      maybeTrigger();
    }, 12000);

    const onScroll = () => {
      if (window.scrollY > 450) {
        scrolledPastFold = true;
        maybeTrigger();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleBookService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigateTo('contact');
  };

  const handleInquirePortfolio = (category: string) => {
    setPreselectedEventType(category);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen bg-[#101010] text-[#F3F0E9]">
      {/* Cinematic Intro Shutter Loader */}
      <CinematicLoader onComplete={() => ScrollTrigger.refresh()} />

      {/* Custom Cinema Viewfinder Cursor */}
      <StudioCursor />

      {/* Top Scroll Timeline Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none bg-transparent"
      >
        <div
          ref={scrollBarRef}
          className="h-full w-full origin-left scale-x-0 bg-[#B58B58]"
        />
      </div>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        onSelectService={(serviceId) => setNavServiceId(serviceId)}
        onSelectCategory={(cat) => setNavCategory(cat)}
      />

      <main>
        <HeroSection
          onExploreWork={() => navigateTo('portfolio')}
          onBookProject={() => navigateTo('contact')}
          onPlayShowreel={() => navigateTo('showreel')}
        />

        <ShowreelPlayer />

        {/* Premotio-Style Pinned Scroll Choreography */}
        <ScrollytellingStage />

        {/* Subtle Editorial Section Ribbon */}
        <div
          ref={marqueeRef}
          aria-hidden="true"
          className="overflow-hidden border-y border-[#F3F0E9]/10 bg-[#171716] py-3.5"
        >
          <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-[0.22em] text-[#77766F] uppercase">
            <span>Every Frame Has a Story</span>
            <span className="text-[#B58B58]">·</span>
            <span>Chennai, Tamil Nadu</span>
            <span className="text-[#B58B58]">·</span>
            <span>Event Films &amp; Visual Production</span>
            <span className="text-[#B58B58]">·</span>
            <span>We Capture Moments · We Create Visual Stories</span>
            <span className="text-[#B58B58]">·</span>
            <span>Every Frame Has a Story</span>
            <span className="text-[#B58B58]">·</span>
            <span>Chennai, Tamil Nadu</span>
            <span className="text-[#B58B58]">·</span>
            <span>Event Films &amp; Visual Production</span>
            <span className="text-[#B58B58]">·</span>
            <span>We Capture Moments · We Create Visual Stories</span>
            <span className="text-[#B58B58]">·</span>
          </div>
        </div>

        <ServicesSection
          onSelectServiceForBooking={handleBookService}
          selectedServiceId={navServiceId}
        />

        <PortfolioSection
          onInquireProject={handleInquirePortfolio}
          selectedCategoryProp={navCategory}
        />

        <AboutSection />

        <ContactSection
          preselectedService={preselectedService}
          preselectedEventType={preselectedEventType}
          onOpenQuickEnquiry={() => setQuickEnquiryOpen(true)}
        />
      </main>

      <Footer onNavigate={navigateTo} />

      <QuickEnquiryModal
        isOpen={quickEnquiryOpen}
        onClose={() => setQuickEnquiryOpen(false)}
        onOpenFullBooking={() => navigateTo('contact')}
      />
    </div>
  );
}
