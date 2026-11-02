import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Philosophy: React.FC = () => {
  const { philosophy } = PORTFOLIO_DATA;

  return (
    <section className="w-full bg-[#F5F2EC] text-[#111113] py-20 md:py-28 border-y border-[#E0DDD6]">
      <div className="w-full max-w-7xl mx-auto px-content">
        {/* Section Tag */}
        <div className="flex items-center gap-2 mb-6">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest">
            {philosophy.tag}
          </span>
        </div>

        {/* Massive Manifesto Heading */}
        <div className="max-w-4xl space-y-6">
          <h2
            id="aeo-philosophy"
            className="font-headline-lg font-bold tracking-tight text-[#111113] uppercase leading-tight"
          >
            {philosophy.heading}
          </h2>
          <p className="font-body-lg text-[#444444] max-w-3xl leading-relaxed">
            {philosophy.description}
          </p>
        </div>

        {/* 4 Numbered Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-6">
          {philosophy.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white/70 backdrop-blur p-8 flex flex-col justify-between hover:bg-white transition-all duration-300 border border-[#E0DDD6] shadow-sm hover:shadow-md group"
            >
              <span className="font-headline-sm font-bold text-[#E94335] group-hover:translate-x-1 transition-transform">
                {pillar.number}
              </span>
              <div className="mt-8 space-y-2">
                <h3 className="font-title-md font-bold text-[#111113] uppercase tracking-wider">
                  {pillar.title}
                </h3>
                <p className="font-body-md text-[#555555] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
