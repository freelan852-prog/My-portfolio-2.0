import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Services: React.FC = () => {
  const { services, profile } = PORTFOLIO_DATA;

  return (
    <section className="w-full bg-[#F5F2EC] text-[#111113] py-24 md:py-32 border-y border-[#E0DDD6]" id="services">
      <div className="w-full max-w-7xl mx-auto px-content space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block">
            03 / WHAT I DO
          </span>
          <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-[#111113]">
            DESIGNED AROUND YOUR BUSINESS NEEDS.
          </h2>
          <p className="font-body-lg text-[#555555] leading-relaxed">
            From a first website to a complete digital refresh, I help turn business requirements into functional online experiences.
          </p>
        </div>

        {/* 4 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 md:p-10 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl border border-[#E0DDD6] group"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-[#E0DDD6]">
                  <span className="font-headline-sm font-bold text-[#E94335]">
                    {service.number}
                  </span>
                  <span className="material-symbols-outlined text-[#111113] text-2xl group-hover:text-[#E94335] transition-colors">
                    {service.icon}
                  </span>
                </div>

                <h3 className="font-headline-sm font-bold uppercase text-[#111113]">
                  {service.title}
                </h3>

                <p className="font-body-md text-[#555555] leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2.5 pt-4 text-sm text-[#444444]">
                  {service.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#E94335] shrink-0"></span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-[#F0ECE4]">
                <a
                  href={profile.getWhatsAppUrl(`Hi Jeet! I'd like to inquire about your ${service.title} service.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-md text-[#111113] hover:text-[#E94335] uppercase font-bold inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform"
                >
                  INQUIRE ON WHATSAPP <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
