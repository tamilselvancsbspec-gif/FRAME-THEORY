import { STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F3F0E9]/10 bg-[#0A0A0A] py-14 text-sm text-[#77766F]">
      <div className="mx-auto max-w-[1360px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-xl font-bold tracking-[0.12em] text-[#F3F0E9] uppercase"
            >
              {STUDIO_INFO.name}
            </a>
            <p className="mt-2 text-sm text-[#B58B58]">{STUDIO_INFO.tagline}</p>
            <p className="mt-1 text-xs text-[#77766F]">
              Event Films &amp; Visual Production · {STUDIO_INFO.city}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-xs font-medium text-[#F3F0E9]/75">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="transition-colors hover:text-[#B58B58]"
            >
              Home
            </a>
            <a
              href="#showreel"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('showreel');
              }}
              className="transition-colors hover:text-[#B58B58]"
            >
              Showreel
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="transition-colors hover:text-[#B58B58]"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="transition-colors hover:text-[#B58B58]"
            >
              Services
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('portfolio');
              }}
              className="transition-colors hover:text-[#B58B58]"
            >
              Portfolio
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="transition-colors hover:text-[#B58B58]"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#F3F0E9]/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p>© {currentYear} FRAME THEORY. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F0E9]"
            >
              WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#F3F0E9]"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
