import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const WhyWorkWithMe: React.FC = () => {
  const { trustCards, checklist } = PORTFOLIO_DATA;

  return (
    <section className="w-full bg-[#151518] text-white py-24 md:py-32 border-b border-[#201F21]">
      <div className="w-full max-w-7xl mx-auto px-content space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
            07 / THE EXPERIENCE
          </span>
          <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-white">
            GOOD WORK STARTS WITH A GOOD WORKING RELATIONSHIP.
          </h2>
        </div>

        {/* 4 Trust-focused Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustCards.map((card) => (
            <div
              key={card.number}
              className="bg-[#0B0B0D] p-8 flex flex-col justify-between border border-[#201F21] hover:border-[#29292D] transition-colors"
            >
              <span className="font-headline-sm font-bold text-[#E94335]">
                {card.number}
              </span>
              <div className="mt-8 space-y-2">
                <h3 className="font-title-md font-bold uppercase text-white tracking-wider">
                  {card.title}
                </h3>
                <p className="font-body-md text-[#929292] leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Visual Checklist Box */}
        <div className="p-8 md:p-10 bg-[#0B0B0D] border border-[#201F21]">
          <div className="max-w-xl mb-6">
            <h4 className="font-title-md uppercase font-bold text-white tracking-wider">
              WHAT TO EXPECT FROM EVERY PROJECT
            </h4>
            <p className="font-body-sm text-[#929292] mt-1">
              A transparent, predictable collaboration from start to finish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-[#1C1B1D]">
            {checklist.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#E94335] text-xl shrink-0">
                  check_circle
                </span>
                <span className="font-body-md text-white font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
