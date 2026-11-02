import React from 'react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#151518] border border-[#29292D] shadow-2xl text-white max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Browser Mock Header */}
        <div className="sticky top-0 z-20 h-12 bg-[#201F21] px-5 flex items-center justify-between border-b border-[#29292D]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
            <span className="ml-4 font-mono text-xs text-[#929292] truncate max-w-xs md:max-w-md">
              {project.domain}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#929292] hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Main Visual */}
          <div className="w-full aspect-[16/9] bg-[#0E0E10] overflow-hidden border border-[#201F21]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Heading & Meta */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#201F21]">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-label-sm text-[#E94335] uppercase font-bold tracking-wider">
                  {project.category}
                </span>
                <span className="text-[#929292] text-xs font-mono">•</span>
                <span className="font-label-sm text-emerald-400 uppercase font-semibold">
                  {project.status}
                </span>
              </div>
              <h2 className="font-headline-sm uppercase text-white mt-1">
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E94335] hover:bg-[#d03528] text-white font-label-md uppercase font-bold transition-all shadow-md"
              >
                VISIT LIVE SITE <span>↗</span>
              </a>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-3">
            <h3 className="font-title-md uppercase text-white tracking-wider">
              PROJECT OVERVIEW
            </h3>
            <p className="font-body-md text-[#929292] leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Engineering Highlights */}
          <div className="space-y-3">
            <h3 className="font-title-md uppercase text-white tracking-wider">
              ENGINEERING &amp; CONVERSION HIGHLIGHTS
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {project.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#C9C6C1] bg-[#0B0B0D] p-3 border border-[#201F21]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E94335] mt-1.5 shrink-0"></span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies Used */}
          <div className="space-y-3 pt-2">
            <h3 className="font-label-sm uppercase text-[#929292] tracking-wider">
              TECHNOLOGY STACK
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-[#201F21] text-xs text-[#EAEAEA] font-mono border border-[#29292D]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
