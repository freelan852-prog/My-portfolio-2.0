import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="w-full bg-[#0E0E10] border-t border-[#201F21] text-white">
      <div className="w-full max-w-7xl mx-auto px-content py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12 md:pb-16 border-b border-[#201F21]">
          {/* Studio Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-title-md uppercase text-white tracking-tight font-bold">
                  {profile.studio}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#E94335]"></span>
              </div>
              <p className="font-body-md text-[#C9C6C1] max-w-sm">
                Thoughtful Design. Functional Websites.
              </p>
              <p className="font-body-sm text-[#929292] pt-1">
                Independent digital practice directed by {profile.name}, crafting editorial identities and scalable web systems.
              </p>
            </div>

            <div className="pt-2">
              <div className="flex flex-col gap-2">
                <a
                  className="inline-flex items-center gap-2 font-label-md text-white hover:text-[#E94335] transition-colors"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email} <span className="text-[#E94335]">→</span>
                </a>
                <a
                  className="inline-flex items-center gap-2 font-label-md text-white hover:text-[#E94335] transition-colors"
                  href={profile.telUrl}
                >
                  {profile.phone} <span className="text-[#E94335]">→</span>
                </a>
              </div>
            </div>
          </div>

          {/* Index Links Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-label-sm uppercase tracking-widest text-[#929292]">
              01 / INDEX
            </span>
            <ul className="space-y-3">
              {[
                { name: 'Work', id: 'work' },
                { name: 'Services', id: 'services' },
                { name: 'Process', id: 'process' },
                { name: 'About', id: 'about' },
                { name: 'FAQ', id: 'faq' },
                { name: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id} className="leading-none">
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="font-body-md text-[#E4BEB8]/80 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Network Links Column */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <span className="font-label-sm uppercase tracking-widest text-[#929292]">
              02 / NETWORK
            </span>
            <ul className="space-y-3">
              {[
                { name: 'WhatsApp', href: profile.whatsappUrl },
                { name: 'LinkedIn', href: 'https://linkedin.com' },
                { name: 'GitHub', href: 'https://github.com' },
                { name: 'Instagram', href: 'https://instagram.com' },
              ].map((item) => (
                <li key={item.name} className="leading-none">
                  <a
                    className="font-body-md text-[#E4BEB8]/80 hover:text-white transition-colors inline-flex items-center gap-1.5"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.name} <span className="text-xs text-[#929292]">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label-sm text-[#929292]">
          <p>© 2026 JeetX Studio. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Based in India · Working Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};
