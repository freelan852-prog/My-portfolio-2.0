import React, { useState } from 'react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

export const SelectedWork: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filterOptions = [
    { label: 'ALL WORK', value: 'all' },
    { label: 'NEXT.JS', value: 'Next.js' },
    { label: 'REACT', value: 'React' },
  ];

  const filteredProjects = PORTFOLIO_DATA.projects.filter((project) => {
    if (filter === 'all') return true;
    return project.technologies.some((tech) =>
      tech.toLowerCase().includes(filter.toLowerCase())
    );
  });

  return (
    <section className="w-full bg-[#0B0B0D] text-white py-24 md:py-32" id="work">
      <div className="w-full max-w-7xl mx-auto px-content space-y-12 md:space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#201F21]">
          <div>
            <span className="font-label-md font-bold text-[#E94335] uppercase tracking-widest block mb-2">
              02 / SELECTED WORK
            </span>
            <h2 className="font-headline-lg font-bold tracking-tight uppercase leading-tight text-white">
              SELECTED DIGITAL EXPERIENCES.
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-4 max-w-md">
            <p className="font-body-md text-[#929292]">
              A collection of website concepts and digital experiences built with attention to design, functionality and business needs.
            </p>

            {/* Quick Tech Filters */}
            <div className="flex items-center gap-2">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFilter(opt.value)}
                  className={`px-3 py-1 text-xs font-mono font-medium transition-colors ${
                    filter === opt.value
                      ? 'bg-[#E94335] text-white'
                      : 'bg-[#151518] text-[#929292] hover:text-white border border-[#201F21]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Project Grid: Asymmetric Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured;
            return (
              <div
                key={project.id}
                className={`group bg-[#151518] p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:bg-[#1a1a1f] border border-[#201F21] ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                {isFeatured ? (
                  /* Featured Card: Split 2-col on large displays */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    {/* Visual with Browser Bar */}
                    <div
                      className="lg:col-span-7 aspect-[16/10] bg-[#0E0E10] overflow-hidden relative border border-[#201F21] cursor-pointer"
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="h-8 bg-[#201F21] px-4 flex items-center gap-1.5 z-10 relative">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                        <span className="ml-4 font-mono text-xs text-[#929292] truncate">
                          {project.domain}
                        </span>
                      </div>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-transparent to-transparent opacity-40 pointer-events-none"></div>
                    </div>

                    {/* Metadata & Actions */}
                    <div className="lg:col-span-5 space-y-6 flex flex-col justify-between h-full">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-label-sm text-[#E94335] uppercase tracking-wider font-semibold">
                            {project.category}
                          </span>
                          <span className="font-label-sm text-emerald-400 uppercase font-semibold">
                            {project.status}
                          </span>
                        </div>
                        <h3
                          onClick={() => setSelectedProject(project)}
                          className="font-headline-sm font-bold uppercase text-white group-hover:text-[#E94335] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>
                        <p className="font-body-md text-[#929292] leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="pt-4 flex flex-col gap-4">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-[#201F21] text-xs text-[#929292] font-mono border border-[#29292D]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-4 pt-2">
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-label-md text-white hover:text-[#E94335] uppercase transition-colors inline-flex items-center gap-1.5 font-semibold px-5 py-2.5 bg-[#201F21] hover:bg-[#2a2a2c] border border-[#29292D]"
                          >
                            VISIT LIVE <span>↗</span>
                          </a>
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="font-label-md text-[#929292] hover:text-white uppercase transition-colors inline-flex items-center gap-1.5 font-semibold px-4 py-2.5 border border-[#29292D] hover:border-white/40"
                          >
                            VIEW DETAILS
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard Card */
                  <>
                    <div className="space-y-6">
                      <div
                        className="w-full aspect-[16/10] bg-[#0E0E10] overflow-hidden relative border border-[#201F21] cursor-pointer"
                        onClick={() => setSelectedProject(project)}
                      >
                        <div className="h-8 bg-[#201F21] px-4 flex items-center gap-1.5 z-10 relative">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                          <span className="ml-4 font-mono text-xs text-[#929292] truncate">
                            {project.domain}
                          </span>
                        </div>
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-transparent to-transparent opacity-60 pointer-events-none"></div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-label-sm text-[#E94335] uppercase tracking-wider font-semibold">
                            {project.category}
                          </span>
                          <span className="font-label-sm text-emerald-400 uppercase font-semibold">
                            {project.status}
                          </span>
                        </div>
                        <h3
                          onClick={() => setSelectedProject(project)}
                          className="font-headline-sm font-bold uppercase text-white group-hover:text-[#E94335] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </h3>
                        <p className="font-body-md text-[#929292] leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#201F21]">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#201F21] text-xs text-[#929292] font-mono border border-[#29292D]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-label-md text-white hover:text-[#E94335] uppercase transition-colors inline-flex items-center gap-1.5 font-semibold px-4 py-2 bg-[#201F21] hover:bg-[#2a2a2c] border border-[#29292D]"
                        >
                          VISIT LIVE <span>↗</span>
                        </a>
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="font-label-md text-[#929292] hover:text-white uppercase transition-colors px-3 py-2 text-xs border border-[#29292D]"
                        >
                          INFO
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
