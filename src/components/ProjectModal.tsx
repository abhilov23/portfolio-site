'use client';

import { useEffect, useRef, useState } from 'react';

export interface ProjectData {
  title: string;
  subtitle?: string;
  /** Local video path e.g. /cosmos/demo.mp4 */
  videoSrc?: string;
  /** YouTube video ID e.g. "dQw4w9WgXcQ" – embedded inline in Overview tab */
  youtubeId?: string;
  imageSrc?: string;
  tags: string[];
  overview: string;
  inspiration?: string;
  systemDesign?: {
    description?: string;
    components?: { label: string; description: string }[];
    diagramSrc?: string;
  };
  features: string[];
  challenges: {
    problem: string;
    solution: string;
  }[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData;
}

type Tab = 'overview' | 'system-design' | 'inspiration';

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  useEffect(() => {
    if (isOpen) setActiveTab('overview');
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const tabs = (
    [
      { id: 'overview'      as Tab, label: 'Overview',      show: true },
      { id: 'system-design' as Tab, label: 'System Design', show: !!(project.systemDesign) },
      { id: 'inspiration'   as Tab, label: 'Inspiration',   show: !!(project.inspiration) },
    ] satisfies { id: Tab; label: string; show: boolean }[]
  ).filter(t => t.show);

  const hasMedia = !!(project.youtubeId || project.videoSrc || project.imageSrc);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/25 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
    >
      <style jsx global>{`
        @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleUp { from { transform: scale(0.95) translateY(12px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }
        .animate-fade-in  { animation: fadeIn  0.2s ease-out forwards; }
        .animate-scale-up { animation: scaleUp 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .modal-scroll::-webkit-scrollbar { width: 4px; }
        .modal-scroll::-webkit-scrollbar-track { background: transparent; }
        .modal-scroll::-webkit-scrollbar-thumb { background: rgba(128,128,128,0.2); border-radius: 99px; }
      `}</style>

      <div
        ref={modalRef}
        className="relative w-full max-w-7xl h-[92vh] bg-theme-bg border border-theme-brand/25 rounded-3xl overflow-hidden flex flex-col shadow-[0_32px_80px_rgba(0,0,0,0.35)] animate-scale-up text-theme-text"
      >

        {/* ══════════════════════════════════════
            HEADER — title, subtitle, tags, CTAs
        ══════════════════════════════════════ */}
        <div className="shrink-0 px-8 pt-8 pb-5 border-b border-theme-brand/10 select-none">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-30 w-9 h-9 flex items-center justify-center bg-theme-text/8 hover:bg-rose-500/15 text-theme-text/50 hover:text-rose-500 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer border border-theme-text/10"
            aria-label="Close details"
          >
            <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-4 h-4">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Title row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pr-10">
            <div className="min-w-0">
              <h2 className="font-mondwest text-3xl md:text-[2.6rem] text-theme-text leading-tight tracking-tight">
                {project.title}
              </h2>
              {project.subtitle && (
                <p className="font-serif italic text-sm md:text-base text-theme-text/50 mt-1">{project.subtitle}</p>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2.5 shrink-0 mt-1">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[12px] font-pixel px-4 py-2.5 rounded-xl border-2 border-theme-text/15 text-theme-text/70 hover:border-theme-text/35 hover:text-theme-text transition-all active:scale-95 cursor-pointer"
              >
                <svg fill="currentColor" viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                Source Code
              </a>
              <a
                href={project.liveUrl || project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[12px] font-pixel px-4 py-2.5 rounded-xl bg-theme-brand text-theme-bg hover:bg-theme-brand/85 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                Launch Project
                <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3 h-3 shrink-0">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-theme-brand/30 bg-theme-brand/8 text-theme-brand/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════
            TAB BAR
        ══════════════════════════════════════ */}
        {tabs.length > 1 && (
          <div className="flex shrink-0 px-8 border-b border-theme-brand/10 bg-theme-text/2 select-none">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`font-pixel text-[11px] tracking-widest uppercase px-5 py-3 border-b-2 transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-theme-brand text-theme-brand'
                    : 'border-transparent text-theme-text/40 hover:text-theme-text/65'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════
            SCROLLABLE CONTENT
        ══════════════════════════════════════ */}
        <div className="flex-1 overflow-y-auto modal-scroll">

          {/* ─── OVERVIEW TAB ─── */}
          {activeTab === 'overview' && (
            <div className="p-8 space-y-8">

              {/* Inline media — video or image, embedded naturally in the flow */}
              {hasMedia && (
                <div className="rounded-2xl overflow-hidden border border-theme-brand/15 bg-black select-none max-h-[55vh] mx-auto" style={{ aspectRatio: '16/9' }}>
                  {project.youtubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1`}
                      title={`${project.title} – Demo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : project.videoSrc ? (
                    <video src={project.videoSrc} controls autoPlay loop muted playsInline className="w-full h-full object-cover" />
                  ) : project.imageSrc ? (
                    <img src={project.imageSrc} alt={project.title} className="w-full h-full object-cover" />
                  ) : null}
                </div>
              )}

              {/* Two-column layout on wide screens: overview left, features right */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

                {/* Left — About */}
                <div className="lg:col-span-3 space-y-7">
                  <div className="space-y-2.5">
                    <SectionLabel>About</SectionLabel>
                    <p className="font-raleway text-[15px] leading-relaxed text-theme-text/80">
                      {project.overview}
                    </p>
                  </div>

                  {/* Engineering Challenges */}
                  {project.challenges && project.challenges.length > 0 && (
                    <div className="space-y-3">
                      <SectionLabel>Engineering Challenges</SectionLabel>
                      <div className="space-y-2.5">
                        {project.challenges.map((chal, idx) => (
                          <div
                            key={idx}
                            className="border border-theme-brand/15 bg-theme-brand/4 rounded-2xl overflow-hidden text-sm font-raleway"
                          >
                            <div className="bg-theme-brand/10 border-b border-theme-brand/10 px-4 py-2.5 flex items-start gap-2.5">
                              <span className="text-rose-500 font-pixel text-[9px] uppercase tracking-widest shrink-0 mt-0.5">Problem</span>
                              <span className="text-theme-text/85 font-semibold text-[13px] leading-snug">{chal.problem}</span>
                            </div>
                            <div className="px-4 py-3 text-theme-text/75 leading-relaxed text-[13px]">
                              <span className="text-emerald-600 font-pixel text-[9px] uppercase tracking-widest mr-2">Solution</span>
                              {chal.solution}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right — Features + Tech Stack */}
                <div className="lg:col-span-2 space-y-7">
                  <div className="space-y-3">
                    <SectionLabel>Key Features</SectionLabel>
                    <ul className="space-y-2">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-[13px] font-raleway text-theme-text/75 leading-snug">
                          <span className="text-theme-brand/60 shrink-0 mt-0.5 text-xs">✦</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <SectionLabel>Tech Stack</SectionLabel>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-[12px] font-serif italic border border-theme-text/15 rounded-lg bg-theme-text/4 text-theme-text/80 hover:border-theme-brand/40 hover:bg-theme-brand/6 transition-all cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── SYSTEM DESIGN TAB ─── */}
          {activeTab === 'system-design' && project.systemDesign && (
            <div className="p-8 space-y-8">
              {project.systemDesign.description && (
                <div className="space-y-2.5">
                  <SectionLabel>Architecture Overview</SectionLabel>
                  <p className="font-raleway text-[15px] leading-relaxed text-theme-text/80">
                    {project.systemDesign.description}
                  </p>
                </div>
              )}

              {project.systemDesign.diagramSrc && (
                <div className="rounded-2xl overflow-hidden border border-theme-brand/20">
                  <img src={project.systemDesign.diagramSrc} alt="System Architecture Diagram" className="w-full object-contain" />
                </div>
              )}

              {project.systemDesign.components && project.systemDesign.components.length > 0 && (
                <div className="space-y-3">
                  <SectionLabel>Components Breakdown</SectionLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {project.systemDesign.components.map((comp, idx) => (
                      <div
                        key={idx}
                        className="border border-theme-brand/15 bg-theme-brand/4 rounded-xl p-4 space-y-1.5 hover:bg-theme-brand/8 transition-colors"
                      >
                        <div className="font-pixel text-[10px] tracking-widest uppercase text-theme-brand/80 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-theme-brand/50 shrink-0" />
                          {comp.label}
                        </div>
                        <p className="font-raleway text-[13px] text-theme-text/70 leading-snug">{comp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!project.systemDesign.description && !project.systemDesign.components?.length && !project.systemDesign.diagramSrc && (
                <div className="flex flex-col items-center justify-center py-20 text-theme-text/25 font-pixel text-xs tracking-widest">
                  [ SYSTEM DESIGN DETAILS COMING SOON ]
                </div>
              )}
            </div>
          )}

          {/* ─── INSPIRATION TAB ─── */}
          {activeTab === 'inspiration' && (
            <div className="p-8 space-y-6">
              <SectionLabel>What Sparked This</SectionLabel>
              <p className="font-raleway text-[15px] leading-loose text-theme-text/80 whitespace-pre-line max-w-3xl">
                {project.inspiration}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Small helper for consistent section headings ── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-mondwest text-base md:text-lg text-theme-brand tracking-wide flex items-center gap-2 after:content-[''] after:flex-1 after:h-px after:bg-theme-brand/15">
      {children}
    </h4>
  );
}
