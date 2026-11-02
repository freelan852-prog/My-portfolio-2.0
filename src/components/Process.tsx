import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Process: React.FC = () => {
  const { process } = PORTFOLIO_DATA;

  return (
    <section className="w-full bg-[#151518] text-white py-24 md:py-32 border-b border-[#201F21]" id="process">
      <div className="w-full max-w-7xl mx-auto px-content space-y-16">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
            04 / HOW I WORK
          </span>
          <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-white">
            FROM FIRST IDEA TO LIVE WEBSITE.
          </h2>
        </div>

        {/* Connected Vertical Timeline */}
        <div className="relative pl-6 md:pl-10 space-y-8 md:space-y-12 before:absolute before:left-3 md:before:left-5 before:top-4 before:bottom-4 before:w-[2px] before:bg-[#201F21]">
          {process.map((stage) => (
            <div key={stage.number} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[30px] md:-left-[38px] top-2 w-4 h-4 rounded-full bg-[#0B0B0D] border-2 border-[#353437] group-hover:border-[#E94335] group-hover:bg-[#E94335] transition-all duration-300"></div>

              {/* Stage Card */}
              <div className="bg-[#0B0B0D] p-6 md:p-8 ml-4 border border-[#201F21] group-hover:border-[#29292D] transition-all duration-300">
                <span className="font-label-sm text-[#E94335] uppercase font-mono tracking-widest block mb-1">
                  {stage.number}
                </span>
                <h3 className="font-headline-sm font-bold uppercase text-white mt-1 mb-2 group-hover:text-white transition-colors">
                  {stage.title}
                </h3>
                <p className="font-body-md text-[#929292] max-w-2xl leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
