'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProjectModal, { type ProjectData } from './ProjectModal';

interface ProjectCardProps {
  project: ProjectData;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const badgeText = project.youtubeId
    ? project.gallery && project.gallery.length > 0
      ? 'Video + Preview'
      : 'Demo Video'
    : project.gallery && project.gallery.length > 1
    ? `${project.gallery.length} Screenshots`
    : project.systemDesign?.diagramSrc
    ? 'Architecture Diagram'
    : project.videoSrc
    ? 'Interactive Preview'
    : 'Blueprint + Scaling';

  return (
    <>
      <article className="group flex flex-col h-full rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg text-left">
        {/* Media Top Container */}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          aria-label={`Open details for ${project.title}`}
          className="relative w-full bg-black overflow-hidden aspect-video flex flex-col justify-start select-none cursor-pointer text-left"
        >
          {project.imageSrc ? (
            <Image
              src={project.imageSrc}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : project.videoSrc ? (
            <video
              src={project.videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#18221c] bg-grid-cream flex flex-col justify-between p-5 text-[#f5f3eb] relative">
              <div className="flex items-center justify-between pt-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300/80">
                  {project.role || 'Engineering Build'}
                </span>
                <span className="font-mono text-[10px] text-white/40">
                  Mermaid Blueprint
                </span>
              </div>
              <div className="space-y-2">
                <div className="font-mondwest text-2xl leading-tight text-white">
                  {project.title.split('–')[0].trim()}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-400/12 border border-emerald-400/25 text-emerald-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none" />

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-xs text-white font-pixel text-[9px] uppercase tracking-widest border border-white/15">
            {badgeText}
          </span>

          {project.youtubeId && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 group-hover:bg-red-600 transition-colors text-white font-pixel text-[9px] uppercase tracking-wider shadow-md">
              <svg fill="white" viewBox="0 0 24 24" className="w-3 h-3">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch
            </span>
          )}
        </button>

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
                className="text-[10px] sm:text-[11px] font-pixel tracking-wide px-2 py-1 sm:px-2.5 sm:py-1 rounded-full border border-theme-text/15 bg-theme-text/5 text-theme-text/75 whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Short Description */}
          <p className="font-raleway text-sm text-theme-text/75 leading-relaxed flex-1 line-clamp-3">
            {project.overview}
          </p>

          {/* Footer Buttons */}
          <div className="flex gap-2 pt-1 mt-auto select-none">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold py-2.5 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/85 transition-colors cursor-pointer"
            >
              Details
            </button>
            <a
              href={project.liveUrl || project.githubUrl}
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-pixel font-semibold py-2.5 rounded-lg border border-theme-text/20 text-theme-text hover:bg-theme-text/8 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch Project
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
                className="w-3 h-3"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>
      </article>

      {/* Detail Modal Popup (rendered in document.body portal) */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={project}
      />
    </>
  );
}
