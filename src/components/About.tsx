import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section className="w-full bg-[#0B0B0D] text-white py-24 md:py-32" id="about">
      <div className="w-full max-w-7xl mx-auto px-content space-y-16">
        {/* Section Header */}
        <div className="space-y-2">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
            05 / BEHIND THE STUDIO
          </span>
          <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-white">
            A LITTLE ABOUT THE PERSON BEHIND THE PIXELS.
          </h2>
        </div>

        {/* Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Portrait with User's Photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] bg-[#151518] p-3 shadow-2xl border border-[#201F21] group">
              <div className="relative w-full h-full overflow-hidden bg-[#0B0B0D]">
                <img
                  src={profile.photo}
                  alt="Jeet Dutta — Independent Studio"
                  className="w-full h-full object-cover object-top filter contrast-110 transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = profile.fallbackPhoto;
                  }}
                />

                {/* Portrait Overlay Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#0B0B0D]/90 backdrop-blur-md border border-[#201F21]">
                  <p className="font-label-sm text-[#929292] uppercase tracking-wider">
                    FOUNDER &amp; DEVELOPER
                  </p>
                  <p className="font-title-md font-bold text-white uppercase mt-0.5">
                    {profile.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story Copy & Credo Banner */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6 text-[#929292] font-body-lg leading-relaxed">
              <p className="text-white font-medium text-xl">
                {profile.aboutStory[0]}
              </p>
              <p>
                {profile.aboutStory[1]}
              </p>
              <p>
                {profile.aboutStory[2]}
              </p>
            </div>

            {/* Bold Credo Box */}
            <div className="p-8 bg-[#151518] border border-[#201F21] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#E94335]"></div>
              <p className="font-title-md uppercase font-bold text-white tracking-wider leading-relaxed">
                {profile.credo}
              </p>
              <p className="font-body-sm text-[#929292] mt-2">
                {profile.credoSub}
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-2 flex items-center gap-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#111113] font-label-md uppercase font-bold hover:bg-[#E94335] hover:text-white transition-all duration-300 shadow-lg"
              >
                START A CONVERSATION <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
