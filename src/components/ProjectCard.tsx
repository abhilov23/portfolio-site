'use client';

import { useState } from 'react';
import ProjectModal, { ProjectData } from './ProjectModal';

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <article className="group flex flex-col h-full rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg text-left">
        {/* Media Top Container */}
        <div className="relative w-full bg-black overflow-hidden aspect-16/10 flex flex-col justify-start select-none">
          {project.videoSrc ? (
            <video 
              src={project.videoSrc} 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover"
            />
          ) : project.imageSrc ? (
            <img 
              src={project.imageSrc} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-theme-brand/30 font-pixel">
              No Preview
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-col flex-1 gap-3 p-4 md:p-5">
          <h3 className="font-mondwest text-lg md:text-2xl leading-snug text-theme-text group-hover:text-theme-brand transition-colors duration-200">
            {project.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span 
                key={tag} 
                className="text-[10px] sm:text-[11px] font-pixel tracking-wide px-2 py-1 sm:px-2.5 sm:py-1 rounded-full border border-theme-text/15 bg-theme-text/5 text-theme-text/70 whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Short Description */}
          <p className="font-raleway text-sm text-theme-text/60 leading-relaxed flex-1 line-clamp-3">
            {project.overview}
          </p>

          {/* Footer Buttons */}
          <div className="flex gap-2 pt-1 mt-auto select-none">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold py-2 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/80 transition-colors cursor-pointer"
            >
              Details
            </button>
            <a 
              href={project.liveUrl || project.githubUrl} 
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-pixel font-semibold py-2 rounded-lg border border-theme-text/20 text-theme-text hover:bg-theme-text/8 transition-colors" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Launch Project
              <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3 h-3" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          </div>
        </div>
      </article>

      {/* Detail Modal Popup */}
      <ProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        project={project} 
      />
    </>
  );
}
