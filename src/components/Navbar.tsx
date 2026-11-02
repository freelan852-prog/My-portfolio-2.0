import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onNavigate?: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('work');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['work', 'services', 'process', 'about', 'faq', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'WORK', href: '#work', id: 'work' },
    { label: 'SERVICES', href: '#services', id: 'services' },
    { label: 'PROCESS', href: '#process', id: 'process' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E0E10]/95 backdrop-blur-xl border-b border-[#201F21] shadow-2xl py-1'
          : 'bg-[#0E0E10]/80 backdrop-blur-md border-b border-[#201F21]/70 py-2'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-content flex items-center justify-between h-16 md:h-20">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group"
          >
            <span className="font-space font-bold text-lg md:text-xl tracking-tight uppercase text-white transition-colors group-hover:text-[#E94335]">
              JEETX
            </span>
            <span className="font-space text-[10px] md:text-xs uppercase tracking-widest px-2 py-0.5 bg-[#201F21] border border-[#353437] text-[#C9C6C1] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E94335] animate-pulse"></span>
              STUDIO
            </span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-space tracking-wider uppercase font-semibold">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`transition-colors py-1 relative ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-[#E4BEB8]/80 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#E94335]"></span>
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA & Profile Avatar */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href={PORTFOLIO_DATA.profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center font-space text-xs uppercase px-4 md:px-5 py-2.5 bg-[#E94335] text-white font-bold tracking-wider transition-all duration-200 hover:bg-[#d03528] active:scale-95 shadow-md shadow-[#E94335]/20"
          >
            LET'S TALK ↗
          </a>

          {/* User Profile Avatar */}
          <a
            href="#about"
            title="Jeet Dutta — Founder & Developer"
            className="w-9 h-9 rounded-full ring-2 ring-[#E94335]/40 overflow-hidden bg-[#201F21] flex items-center justify-center transition-transform hover:scale-110"
          >
            <img
              src="/profile-photo.jpeg"
              alt="Jeet Dutta"
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                // fallback to local asset if needed
                (e.target as HTMLImageElement).src = '/assets/aistudio/MY_photo_f5bb9dbc.jpeg';
              }}
            />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 text-white hover:text-[#E94335] transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0E0E10] border-b border-[#201F21] px-content py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-3 font-space uppercase text-sm tracking-wider font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`py-2 px-3 border-l-2 transition-colors ${
                  activeSection === link.id
                    ? 'border-[#E94335] text-white bg-[#151518]'
                    : 'border-transparent text-[#929292] hover:text-white hover:bg-[#151518]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-[#201F21] flex flex-col gap-3">
            <a
              href={PORTFOLIO_DATA.profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 bg-[#E94335] text-white font-space text-xs font-bold uppercase tracking-wider"
            >
              LET'S TALK ON WHATSAPP ↗
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.profile.email}`}
              className="w-full text-center py-3 bg-[#151518] text-[#929292] hover:text-white font-space text-xs font-bold uppercase tracking-wider"
            >
              {PORTFOLIO_DATA.profile.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
