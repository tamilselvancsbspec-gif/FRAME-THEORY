import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, PORTFOLIO_CATEGORIES, PortfolioCategory } from '../data/studioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onSelectService?: (serviceId: string) => void;
  onSelectCategory?: (category: PortfolioCategory) => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  onSelectService,
  onSelectCategory,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'portfolio' | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP entrance animation for navbar items
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !headerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.nav-gsap-item', {
        y: -14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    onNavigate(id);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setOpenDropdown(null)}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101010]/95 backdrop-blur-md border-b border-[#F3F0E9]/10 py-3'
          : 'bg-gradient-to-b from-[#101010]/85 via-[#101010]/40 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 md:px-10">
        {/* Zone 1: Square Framed Studio Emblem + Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="nav-gsap-item group flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B58B58]"
        >
          <span className="flex h-11 w-11 items-center justify-center border border-[#B58B58]/50 bg-[#101010] transition-colors duration-200 group-hover:border-[#B58B58]">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                d="M5 11V7H10M26 7H31V11M5 25V29H10M26 29H31V25"
                stroke="#B58B58"
                strokeWidth="1.75"
                strokeLinecap="square"
              />
              <circle cx="18" cy="18" r="6" stroke="#F3F0E9" strokeWidth="1.5" />
              <circle cx="18" cy="18" r="2.2" fill="#B58B58" />
            </svg>
          </span>
          <span className="font-display text-base font-bold tracking-[0.14em] text-[#F3F0E9] uppercase md:text-lg">
            FRAME THEORY
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links with Interactive Dropdowns */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-[0.12em] text-[#F3F0E9]/85 uppercase"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`nav-gsap-item relative py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#B58B58] ${
              activeSection === 'home' ? 'text-[#B58B58]' : ''
            }`}
          >
            Home
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className={`nav-gsap-item relative py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#B58B58] ${
              activeSection === 'about' ? 'text-[#B58B58]' : ''
            }`}
          >
            About
          </a>

          {/* Services Dropdown */}
          <div
            className="nav-gsap-item relative"
            onMouseEnter={() => setOpenDropdown('services')}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('services')}
              aria-expanded={openDropdown === 'services'}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 uppercase transition-colors hover:text-[#B58B58] cursor-pointer ${
                activeSection === 'services' ? 'text-[#B58B58]' : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180 text-[#B58B58]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full mt-2 w-72 border border-[#F3F0E9]/15 bg-[#171716] p-2 shadow-2xl"
                >
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        onSelectService?.(service.id);
                        onNavigate('services');
                      }}
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-medium normal-case tracking-normal text-[#F3F0E9]/85 transition-colors hover:bg-[#1E1E1C] hover:text-[#B58B58] cursor-pointer"
                    >
                      <span>{service.title}</span>
                      <span className="text-[11px] text-[#77766F] tabular-nums">
                        {service.number}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Portfolio / Gallery Dropdown */}
          <div
            className="nav-gsap-item relative"
            onMouseEnter={() => setOpenDropdown('portfolio')}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('portfolio')}
              aria-expanded={openDropdown === 'portfolio'}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 uppercase transition-colors hover:text-[#B58B58] cursor-pointer ${
                activeSection === 'portfolio' ? 'text-[#B58B58]' : ''
              }`}
            >
              <span>Portfolio</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'portfolio' ? 'rotate-180 text-[#B58B58]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'portfolio' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full mt-2 w-64 border border-[#F3F0E9]/15 bg-[#171716] p-2 shadow-2xl"
                >
                  {PORTFOLIO_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        onSelectCategory?.(category);
                        onNavigate('portfolio');
                      }}
                      className="block w-full px-3.5 py-2.5 text-left text-xs font-medium normal-case tracking-normal text-[#F3F0E9]/85 transition-colors hover:bg-[#1E1E1C] hover:text-[#B58B58] cursor-pointer"
                    >
                      {category}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`nav-gsap-item relative py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[#B58B58] ${
              activeSection === 'contact' ? 'text-[#B58B58]' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="nav-gsap-item flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center bg-[#B58B58] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#101010] uppercase transition-colors duration-200 hover:bg-[#CCA473] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3F0E9]"
          >
            Book a Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F3F0E9]/20 bg-[#101010]/70 text-[#F3F0E9] lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B58B58]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-[#F3F0E9]/10 bg-[#101010]/98 px-5 py-6 backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'showreel', label: 'Featured Showreel' },
                { id: 'about', label: 'About' },
                { id: 'services', label: 'Services' },
                { id: 'portfolio', label: 'Portfolio' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`py-2 text-base font-medium transition-colors ${
                    activeSection === item.id ? 'text-[#B58B58]' : 'text-[#F3F0E9]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="mt-2 w-full bg-[#B58B58] px-5 py-3 text-center text-sm font-semibold tracking-wide text-[#101010] uppercase transition-colors hover:bg-[#CCA473] cursor-pointer"
              >
                Book a Project
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
