'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import MermaidDiagram from './MermaidDiagram';
import ScalingSection from './ScalingSection';

export interface ProjectGalleryItem {
  src: string;
  caption: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface ProjectScalingStage {
  stage: string;
  target: string;
  architecture: string;
  changes: string[];
}

export interface ProjectScaling {
  bottleneck: string;
  stages: ProjectScalingStage[];
  reliability: string[];
  observability: string[];
}

export interface ProjectData {
  slug?: string;
  title: string;
  subtitle?: string;
  role?: string;
  /** Local video path e.g. /cosmos/demo.mp4 */
  videoSrc?: string;
  /** YouTube video ID e.g. "dQw4w9WgXcQ" – embedded inline in Overview tab */
  youtubeId?: string;
  /** Primary preview image (landing screenshot or video thumbnail) */
  imageSrc?: string;
  /** Additional screenshots / diagrams shown in Screenshots tab */
  gallery?: ProjectGalleryItem[];
  /** Key metrics/impact cards for recruiters */
  highlights?: ProjectHighlight[];
  /** Architectural trade-offs & decisions */
  tradeoffs?: string[];
  tags: string[];
  overview: string;
  inspiration?: string;
  systemDesign?: {
    description?: string;
    flow?: string[];
    components?: { label: string; description: string }[];
    diagramSrc?: string;
    mermaidDiagram?: string;
    scaling?: ProjectScaling;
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

type Tab = 'overview' | 'system-design' | 'screenshots' | 'inspiration';

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <ProjectModalContent
      key={project.slug || project.title}
      onClose={onClose}
      project={project}
    />,
    document.body
  );
}

function ProjectModalContent({
  onClose,
  project,
}: {
  onClose: () => void;
  project: ProjectData;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [lightboxImage, setLightboxImage] = useState<ProjectGalleryItem | null>(null);
  const [mediaMode, setMediaMode] = useState<'video' | 'image'>(
    project.youtubeId || project.videoSrc ? 'video' : 'image'
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, lightboxImage]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (lightboxImage) {
      setLightboxImage(null);
      return;
    }
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  const gallery = project.gallery ?? [];
  const hasGallery = gallery.length > 0;
  const hasBothVideoAndImage = Boolean(project.youtubeId && project.imageSrc);
  const hasMedia = Boolean(project.youtubeId || project.videoSrc || project.imageSrc);

  const tabs = (
    [
      { id: 'overview' as Tab, label: 'Overview', show: true },
      { id: 'system-design' as Tab, label: 'System Design', show: Boolean(project.systemDesign) },
      {
        id: 'screenshots' as Tab,
        label: `Screenshots (${gallery.length})`,
        show: hasGallery,
      },
      { id: 'inspiration' as Tab, label: 'Inspiration', show: Boolean(project.inspiration) },
    ] satisfies { id: Tab; label: string; show: boolean }[]
  ).filter((t) => t.show);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-6xl h-[90vh] bg-theme-bg border border-theme-brand/25 rounded-3xl overflow-hidden flex flex-col shadow-[0_32px_90px_rgba(0,0,0,0.45)] animate-scale-up text-theme-text"
      >
        {/* HEADER */}
        <div className="shrink-0 px-5 sm:px-8 pt-5 sm:pt-7 pb-4 border-b border-theme-brand/12 bg-theme-bg">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 z-30 w-9 h-9 flex items-center justify-center bg-theme-text/8 hover:bg-rose-500/15 text-theme-text/65 hover:text-rose-600 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer border border-theme-text/10"
            aria-label="Close details"
          >
            <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-4 h-4">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pr-11">
            <div className="min-w-0 space-y-1">
              {project.role && (
                <span className="inline-block font-pixel text-[10px] uppercase tracking-widest text-theme-brand/80 mb-0.5">
                  {project.role}
                </span>
              )}
              <h2 className="font-mondwest text-2xl sm:text-3xl md:text-4xl text-theme-text leading-tight tracking-tight">
                {project.title}
              </h2>
              {project.subtitle && (
                <p className="font-serif italic text-sm md:text-base text-theme-text/65 leading-snug max-w-2xl">
                  {project.subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[11px] sm:text-xs font-pixel px-3.5 py-2 rounded-xl border border-theme-text/20 text-theme-text/80 hover:border-theme-text/40 hover:bg-theme-text/5 transition-all"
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
                className="flex items-center gap-2 text-[11px] sm:text-xs font-pixel px-3.5 py-2 rounded-xl bg-theme-brand text-theme-bg hover:bg-theme-brand/85 transition-all shadow-sm"
              >
                Launch Project
                <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3 h-3 shrink-0">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
              {project.slug && (
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-1.5 text-[11px] sm:text-xs font-pixel px-3.5 py-2 rounded-xl border border-theme-brand/25 bg-theme-brand/6 text-theme-brand hover:bg-theme-brand/15 transition-all"
                >
                  Full Case Study →
                </Link>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-theme-brand/25 bg-theme-brand/8 text-theme-brand"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* TAB BAR */}
        <div className="flex shrink-0 px-5 sm:px-8 border-b border-theme-brand/12 bg-theme-text/3 select-none overflow-x-auto">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`font-pixel text-[11px] tracking-widest uppercase px-4 sm:px-5 py-3 border-b-2 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-theme-brand text-theme-brand bg-theme-bg/60'
                  : 'border-transparent text-theme-text/50 hover:text-theme-text/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* SCROLLABLE BODY */}
        <div className="flex-1 overflow-y-auto scrollbar-minimal bg-theme-bg">
          {/* ─── OVERVIEW ─── */}
          {activeTab === 'overview' && (
            <div className="p-5 sm:p-8 space-y-8">
              {/* Media Stage */}
              {hasMedia && (
                <div className="space-y-3">
                  {hasBothVideoAndImage && (
                    <div className="flex justify-center">
                      <div className="inline-flex rounded-xl border border-theme-brand/20 overflow-hidden font-pixel text-[10px] uppercase tracking-wider">
                        <button
                          type="button"
                          onClick={() => setMediaMode('video')}
                          className={`px-3 py-1.5 cursor-pointer transition-colors ${
                            mediaMode === 'video'
                              ? 'bg-theme-brand text-theme-bg'
                              : 'text-theme-brand hover:bg-theme-brand/10'
                          }`}
                        >
                          Demo Video
                        </button>
                        <button
                          type="button"
                          onClick={() => setMediaMode('image')}
                          className={`px-3 py-1.5 cursor-pointer transition-colors ${
                            mediaMode === 'image'
                              ? 'bg-theme-brand text-theme-bg'
                              : 'text-theme-brand hover:bg-theme-brand/10'
                          }`}
                        >
                          Landing Preview
                        </button>
                      </div>
                    </div>
                  )}

                  <div
                    className="relative rounded-2xl overflow-hidden border border-theme-brand/20 bg-black mx-auto w-full max-w-4xl shadow-md"
                    style={{ aspectRatio: '16/9' }}
                  >
                    {mediaMode === 'video' && project.youtubeId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1`}
                        title={`${project.title} – Demo`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : mediaMode === 'video' && project.videoSrc ? (
                      <video
                        src={project.videoSrc}
                        controls
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : project.imageSrc ? (
                      <Image
                        src={project.imageSrc}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-cover object-top cursor-zoom-in"
                        onClick={() =>
                          setLightboxImage({
                            src: project.imageSrc!,
                            caption: `${project.title} — landing preview`,
                          })
                        }
                      />
                    ) : null}
                  </div>
                </div>
              )}

              {/* Impact & At-a-Glance Specs */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
                  {project.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#2c3e35]/12 bg-white px-4 py-4 flex flex-col items-center justify-center text-center shadow-xs min-h-[88px]"
                    >
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2c3e35]/55 mb-1.5">
                        {item.label}
                      </div>
                      <div className="font-sans text-base sm:text-lg font-bold text-[#4a5d23] leading-tight">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Two-Column Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3 space-y-7">
                  <div className="space-y-2.5">
                    <SectionLabel>About the Build</SectionLabel>
                    <p className="font-raleway text-[15px] leading-relaxed text-theme-text/85">
                      {project.overview}
                    </p>
                  </div>

                  {project.challenges.length > 0 && (
                    <div className="space-y-3">
                      <SectionLabel>Engineering Challenges</SectionLabel>
                      <div className="space-y-3">
                        {project.challenges.map((chal, idx) => (
                          <div
                            key={idx}
                            className="border border-[#2c3e35]/12 bg-white rounded-2xl overflow-hidden font-sans shadow-xs"
                          >
                            <div className="bg-rose-50 border-b border-rose-100 px-4 py-3 flex items-start gap-2.5">
                              <span className="text-rose-700 font-mono text-[11px] font-bold uppercase tracking-wider shrink-0 mt-0.5">
                                Problem
                              </span>
                              <span className="text-[#1f2937] font-semibold text-sm leading-snug">
                                {chal.problem}
                              </span>
                            </div>
                            <div className="px-4 py-3.5 text-[#374151] leading-relaxed text-sm">
                              <span className="text-emerald-700 font-mono text-[11px] font-bold uppercase tracking-wider mr-2">
                                Solution
                              </span>
                              {chal.solution}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-2 space-y-7">
                  <div className="space-y-3">
                    <SectionLabel>Key Features</SectionLabel>
                    <ul className="space-y-2.5">
                      {project.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm font-raleway text-theme-text/80 leading-snug">
                          <span className="text-theme-brand shrink-0 mt-0.5 text-xs">✦</span>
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
                          className="px-2.5 py-1 text-xs font-serif italic border border-theme-text/15 rounded-lg bg-theme-text/4 text-theme-text/85 hover:border-theme-brand/40 hover:bg-theme-brand/6 transition-all"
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

          {/* ─── SYSTEM DESIGN ─── */}
          {activeTab === 'system-design' && project.systemDesign && (
            <div className="p-5 sm:p-8 space-y-8">
              {project.systemDesign.description && (
                <div className="space-y-2.5">
                  <SectionLabel>Architecture Overview</SectionLabel>
                  <p className="font-raleway text-[15px] leading-relaxed text-theme-text/85 max-w-4xl">
                    {project.systemDesign.description}
                  </p>
                </div>
              )}

              {/* Interactive Mermaid System Architecture Diagram */}
              {project.systemDesign.mermaidDiagram && (
                <div className="space-y-2.5">
                  <SectionLabel>System Architecture Diagram</SectionLabel>
                  <MermaidDiagram
                    chart={project.systemDesign.mermaidDiagram}
                    title={`${project.title.split('–')[0].trim()} Architecture`}
                  />
                </div>
              )}

              {/* Image Architecture Diagram (when available in GitHub repo) */}
              {project.systemDesign.diagramSrc && (
                <div className="space-y-2">
                  <SectionLabel>Visual Reference Diagram</SectionLabel>
                  <div className="relative rounded-2xl overflow-hidden border border-theme-brand/20 bg-white p-2 shadow-sm">
                    <Image
                      src={project.systemDesign.diagramSrc}
                      alt={`${project.title} architecture diagram`}
                      width={1200}
                      height={720}
                      className="w-full h-auto max-h-[520px] object-contain mx-auto cursor-zoom-in rounded-xl"
                      onClick={() =>
                        setLightboxImage({
                          src: project.systemDesign!.diagramSrc!,
                          caption: `${project.title} — system architecture diagram`,
                        })
                      }
                    />
                  </div>
                </div>
              )}

              {project.systemDesign.components && project.systemDesign.components.length > 0 && (() => {
                const comps = project.systemDesign.components;
                const gridCols =
                  comps.length === 3 || comps.length === 6
                    ? 'grid-cols-1 md:grid-cols-3'
                    : comps.length === 5
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                    : comps.length === 1
                    ? 'grid-cols-1'
                    : 'grid-cols-1 sm:grid-cols-2';

                return (
                  <div className="space-y-3">
                    <SectionLabel>Components Breakdown</SectionLabel>
                    <div className={`grid ${gridCols} gap-4 items-stretch`}>
                      {comps.map((comp, idx) => {
                        const spanClass =
                          comps.length === 5 && idx === 4
                            ? 'sm:col-span-2 lg:col-span-2'
                            : '';
                        return (
                          <div
                            key={idx}
                            className={`bg-white border border-[#2c3e35]/12 border-t-2 border-t-[#4a5d23]/35 rounded-2xl p-5 flex flex-col gap-2 shadow-xs hover:shadow-md hover:border-[#4a5d23]/40 transition-all h-full ${spanClass}`}
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#4a5d23]/12 text-[#4a5d23] font-mono text-[11px] font-bold shrink-0">
                                0{idx + 1}
                              </span>
                              <h4 className="font-sans text-sm font-bold text-[#1f2937] tracking-tight">
                                {comp.label}
                              </h4>
                            </div>
                            <p className="font-sans text-sm text-[#374151] leading-relaxed">
                              {comp.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {project.systemDesign.scaling && (
                <div className="space-y-4 pt-2">
                  <SectionLabel>How to Scale This System</SectionLabel>
                  <ScalingSection scaling={project.systemDesign.scaling} compact />
                </div>
              )}
            </div>
          )}

          {/* ─── SCREENSHOTS GALLERY ─── */}
          {activeTab === 'screenshots' && hasGallery && (
            <div className="p-5 sm:p-8 space-y-6">
              <SectionLabel>Product &amp; Architecture Gallery</SectionLabel>
              <p className="font-serif italic text-base text-theme-text/65">
                Click any screenshot to inspect it full-size.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {gallery.map((shot) => (
                  <figure
                    key={shot.src}
                    className="rounded-2xl overflow-hidden border border-theme-brand/20 bg-theme-text/3 shadow-sm group"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxImage(shot)}
                      className={`relative block w-full aspect-video overflow-hidden cursor-zoom-in ${
                        shot.src.includes('diagram') ? 'bg-white p-2' : 'bg-black'
                      }`}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.caption}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`transition-transform duration-300 group-hover:scale-105 ${
                          shot.src.includes('diagram') ? 'object-contain p-2' : 'object-cover object-top'
                        }`}
                      />
                    </button>
                    <figcaption className="px-4 py-3 font-raleway text-xs sm:text-sm text-theme-text/80 border-t border-theme-brand/10">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* ─── INSPIRATION & TRADE-OFFS ─── */}
          {activeTab === 'inspiration' && (
            <div className="p-5 sm:p-8 space-y-8 max-w-4xl">
              <div className="space-y-3">
                <SectionLabel>What Sparked This</SectionLabel>
                <p className="font-raleway text-[15px] leading-loose text-theme-text/85 whitespace-pre-line">
                  {project.inspiration}
                </p>
              </div>

              {project.tradeoffs && project.tradeoffs.length > 0 && (
                <div className="space-y-3">
                  <SectionLabel>Key Architectural Trade-Offs</SectionLabel>
                  <ul className="space-y-3">
                    {project.tradeoffs.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-4 rounded-2xl border border-[#2c3e35]/12 bg-white shadow-xs font-sans text-sm md:text-[15px] text-[#374151] leading-relaxed"
                      >
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#4a5d23]/12 text-[#4a5d23] font-mono text-[11px] font-bold shrink-0 mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Preview */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxImage(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close screenshot preview"
          >
            ✕
          </button>
          <div
            className={`relative w-full max-w-6xl h-[82vh] rounded-xl overflow-hidden ${
              lightboxImage.src.includes('diagram') ? 'bg-white p-4' : ''
            }`}
          >
            <Image
              src={lightboxImage.src}
              alt={lightboxImage.caption}
              fill
              sizes="100vw"
              className={
                lightboxImage.src.includes('diagram') ? 'object-contain p-4' : 'object-contain'
              }
            />
          </div>
          <p className="text-white/85 font-serif italic text-base mt-4 text-center max-w-2xl">
            {lightboxImage.caption}
          </p>
        </div>
      )}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-mondwest text-lg md:text-xl text-theme-brand tracking-wide flex items-center gap-2 after:content-[''] after:flex-1 after:h-px after:bg-theme-brand/15">
      {children}
    </h4>
  );
}
