import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section className="relative w-full bg-[#0B0B0D] text-white overflow-hidden pt-24 pb-16 md:py-24 lg:py-32">
      {/* Subtle Ambient Red Glow */}
      <div className="absolute -top-32 right-1/4 w-[350px] md:w-[520px] h-[350px] md:h-[520px] bg-[#E94335]/12 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-7xl mx-auto px-content relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            {/* Eyebrow Tag */}
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-[#151518] border border-[#201F21] text-[#929292]">
              <span className="w-2 h-2 rounded-full bg-[#E94335] animate-ping"></span>
              <span className="font-label-sm uppercase tracking-widest text-[#FFFFFF]">
                {profile.eyebrow}
              </span>
            </div>

            {/* Hero Editorial Title */}
            <h1
              id="aeo-headline"
              className="font-headline-xl font-bold tracking-tight text-white uppercase leading-none"
            >
              {profile.headline}
            </h1>

            {/* Supporting Text (Indexed for Voice Search & AEO) */}
            <p
              id="aeo-summary"
              className="font-body-lg text-[#929292] max-w-2xl leading-relaxed"
            >
              {profile.subhead}
            </p>

            {/* Action Buttons Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-7 md:px-8 py-3.5 md:py-4 bg-[#E94335] hover:bg-[#d03528] text-white font-label-md uppercase font-semibold transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-[#E94335]/25"
              >
                EXPLORE MY WORK <span>↗</span>
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 md:px-8 py-3.5 md:py-4 bg-[#151518] hover:bg-[#201f21] border border-[#29292D] text-white font-label-md uppercase font-semibold transition-all duration-300 hover:border-white/40"
              >
                LET'S DISCUSS YOUR PROJECT <span>↗</span>
              </a>
            </div>

            {/* Ticker / Status Bar */}
            <div className="pt-6 md:pt-8 flex flex-wrap items-center gap-6 text-[#929292] font-label-sm uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#E94335] text-base">
                  location_on
                </span>
                <span>BASED IN INDIA · WORKING WORLDWIDE</span>
              </div>
              <div className="flex items-center gap-2 bg-[#151518] px-3.5 py-1.5 border border-[#201F21]">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="text-white font-medium">AVAILABLE FOR SELECT PROJECTS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Framing with User Photo */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            {/* Large Background Watermark */}
            <span className="absolute -bottom-10 -right-6 font-headline-xl text-[120px] md:text-[180px] font-bold text-white/[0.04] select-none pointer-events-none leading-none z-0">
              JEETX
            </span>

            {/* Framed Editorial Card */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] bg-[#151518] p-3 shadow-2xl border border-[#201F21] z-10 group">
              <div className="relative w-full h-full overflow-hidden bg-[#0B0B0D]">
                <img
                  src={profile.photo}
                  alt="Jeet Dutta — Web Designer & Developer"
                  className="w-full h-full object-cover object-top filter grayscale contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = profile.fallbackPhoto;
                  }}
                />

                {/* Subtle Vignette Gradient Sheen */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-transparent opacity-80 pointer-events-none"></div>

                {/* Portrait Metadata Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#0B0B0D]/90 backdrop-blur-md border border-[#201F21] flex items-center justify-between">
                  <div>
                    <p className="font-title-md font-semibold text-white uppercase tracking-wider">
                      {profile.name}
                    </p>
                    <p className="font-label-sm text-[#929292] uppercase">
                      {profile.role}
                    </p>
                  </div>
                  <span className="font-label-sm px-2.5 py-1 bg-[#E94335] text-white uppercase font-bold tracking-widest">
                    {profile.year}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
