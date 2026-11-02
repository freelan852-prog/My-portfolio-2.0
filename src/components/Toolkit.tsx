import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Toolkit: React.FC = () => {
  const { toolkit } = PORTFOLIO_DATA;

  return (
    <section className="w-full bg-[#F5F2EC] text-[#111113] py-24 md:py-32 border-y border-[#E0DDD6]">
      <div className="w-full max-w-7xl mx-auto px-content space-y-16">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
            06 / MY TOOLKIT
          </span>
          <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-[#111113]">
            THE TOOLS BEHIND THE EXPERIENCE.
          </h2>
        </div>

        {/* 4 Categorized Badges Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {toolkit.map((item) => (
            <div
              key={item.category}
              className="bg-white p-8 flex flex-col justify-between shadow-sm border border-[#E0DDD6] hover:shadow-md transition-shadow"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-[#E94335] shrink-0"></span>
                  <h3 className="font-title-md font-bold uppercase tracking-wider text-[#111113]">
                    {item.category}
                  </h3>
                </div>
                <p className="font-body-sm text-[#666666] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-[#F0ECE4] mt-6">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-[#F5F2EC] text-xs font-mono font-medium text-[#111113] border border-[#E4E0D8]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
