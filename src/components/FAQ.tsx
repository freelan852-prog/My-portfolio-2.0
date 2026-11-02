import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const FAQ: React.FC = () => {
  const { faq } = PORTFOLIO_DATA;
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#F5F2EC] text-[#111113] py-24 md:py-32 border-b border-[#E0DDD6]" id="faq">
      <div className="w-full max-w-4xl mx-auto px-content space-y-12">
        {/* Section Header */}
        <div className="space-y-3">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
            08 / FAQ
          </span>
          <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-[#111113]">
            QUESTIONS BEFORE WE GET STARTED?
          </h2>
        </div>

        {/* Accessible Interactive Accordion with Schema Markup */}
        <div className="space-y-4" id="faq-accordion">
          {faq.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                className="bg-white p-6 md:p-8 transition-colors border border-[#E0DDD6] shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                >
                  <span className="font-title-md font-bold uppercase text-[#111113] group-hover:text-[#E94335] transition-colors pr-4">
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-2xl text-[#111113] transform transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-[#E94335]' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 text-[#555555] font-body-md leading-relaxed border-t border-[#F0ECE4] mt-4 animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
