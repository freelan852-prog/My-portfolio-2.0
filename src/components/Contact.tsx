import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

  const directOptions = [
    {
      title: 'WHATSAPP CHAT',
      badge: 'FASTEST REPLY',
      value: profile.phone,
      description: 'Quick discussion about your website idea, scope, and timeline.',
      actionText: 'START WHATSAPP CHAT',
      href: profile.getWhatsAppUrl('Hi Jeet! I would like to discuss a website project with you.'),
      isPrimary: true,
      icon: 'chat',
    },
    {
      title: 'DIRECT PHONE',
      badge: 'INSTANT CALL',
      value: profile.phone,
      description: 'Speak directly with Jeet Dutta regarding upcoming project requirements.',
      actionText: 'CALL DIRECTLY',
      href: profile.telUrl,
      isPrimary: false,
      icon: 'call',
    },
    {
      title: 'EMAIL DISPATCH',
      badge: 'PROPOSALS & RFPS',
      value: profile.email,
      description: 'Send brief documentation, project scopes, or detailed inquiries.',
      actionText: 'SEND AN EMAIL',
      href: `mailto:${profile.email}?subject=Project%20Inquiry%20%E2%80%94%20JeetX%20Studio`,
      isPrimary: false,
      icon: 'mail',
    },
    {
      title: 'STUDIO LOCATION',
      badge: 'REMOTE WORLDWIDE',
      value: 'Kolkata, India',
      description: 'Available for international client partnerships and remote contracts.',
      actionText: 'CONNECT ON LINKEDIN',
      href: 'https://linkedin.com',
      isPrimary: false,
      icon: 'location_on',
    },
  ];

  return (
    <section className="w-full bg-[#0B0B0D] text-white py-24 md:py-32" id="contact">
      <div className="w-full max-w-7xl mx-auto px-content space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Copy & Main Direct Actions */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
                09 / HAVE A PROJECT IN MIND?
              </span>
              <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-white">
                HAVE A BUSINESS IDEA? LET'S BUILD SOMETHING GREAT.
              </h2>
              <p className="font-body-lg text-[#929292] leading-relaxed">
                Have a website project in mind? Tell me a little about your business and what you're looking to achieve. Let's turn your idea into a digital experience.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={profile.getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E94335] hover:bg-[#d03528] text-white font-label-md uppercase font-semibold transition-all shadow-lg shadow-[#E94335]/20"
              >
                CHAT ON WHATSAPP <span>↗</span>
              </a>
              <a
                href={profile.telUrl}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#151518] hover:bg-[#201f21] border border-[#29292D] text-white font-label-md uppercase font-semibold transition-all"
              >
                CALL DIRECTLY <span>↗</span>
              </a>
            </div>

            {/* Direct Channels List */}
            <div className="space-y-4 pt-8 border-t border-[#1C1B1D]">
              <p className="font-label-sm uppercase tracking-widest text-[#929292]">
                DIRECT CHANNELS
              </p>
              <div className="space-y-2">
                <a
                  className="font-title-md text-white hover:text-[#E94335] transition-colors block"
                  href={`mailto:${profile.email}`}
                >
                  {profile.email}
                </a>
                <a
                  className="font-title-md text-white hover:text-[#E94335] transition-colors block"
                  href={profile.telUrl}
                >
                  {profile.phone}
                </a>
                <p className="font-body-sm text-[#929292]">
                  {profile.location}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <a
                  className="font-label-sm text-[#929292] hover:text-white uppercase transition-colors"
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <span className="text-[#201F21]">/</span>
                <a
                  className="font-label-sm text-[#929292] hover:text-white uppercase transition-colors"
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <span className="text-[#201F21]">/</span>
                <a
                  className="font-label-sm text-[#929292] hover:text-white uppercase transition-colors"
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Right: Direct Connect Plates (Replacing Form) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {directOptions.map((opt, i) => (
              <a
                key={i}
                href={opt.href}
                target={opt.href.startsWith('http') ? '_blank' : undefined}
                rel={opt.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`p-6 md:p-8 flex flex-col justify-between transition-all duration-300 border group ${
                  opt.isPrimary
                    ? 'bg-[#151518] hover:bg-[#1C1B1D] border-[#E94335]/50 hover:border-[#E94335]'
                    : 'bg-[#151518] hover:bg-[#1C1B1D] border-[#201F21] hover:border-[#29292D]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="material-symbols-outlined text-2xl text-[#E94335]">
                      {opt.icon}
                    </span>
                    <span
                      className={`font-label-sm px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider ${
                        opt.isPrimary
                          ? 'bg-[#E94335] text-white'
                          : 'bg-[#201F21] text-[#929292]'
                      }`}
                    >
                      {opt.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-space text-xs uppercase tracking-wider text-[#929292] font-semibold">
                      {opt.title}
                    </h3>
                    <p className="font-title-md text-white font-bold tracking-tight mt-1 group-hover:text-[#E94335] transition-colors">
                      {opt.value}
                    </p>
                  </div>

                  <p className="font-body-sm text-[#929292] leading-relaxed">
                    {opt.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#201F21] flex items-center justify-between text-xs font-space font-bold uppercase tracking-wider text-white group-hover:text-[#E94335] transition-colors">
                  <span>{opt.actionText}</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
