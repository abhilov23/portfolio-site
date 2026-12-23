'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { projects, type ProjectCategory } from '@/data/projects';
import ProjectModal, { type ProjectData } from '@/components/ProjectModal';

const FILTER_TABS: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: `All Builds (${projects.length})` },
  { id: 'ai-agents', label: 'AI & Agents' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'web3', label: 'Web3 & Blockchain' },
  { id: 'systems', label: 'Systems & Infra' },
];

export default function ProjectsDirectory() {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat = activeCategory === 'all' || project.category === activeCategory;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.overview.toLowerCase().includes(q) ||
        project.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-theme-brand/15">
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl border font-pixel text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-theme-brand text-theme-bg border-theme-brand shadow-sm'
                  : 'border-theme-brand/20 text-theme-brand/75 hover:border-theme-brand hover:text-theme-brand bg-theme-text/2'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by tech or title..."
            className="w-full pl-9 pr-3 py-2 font-mono text-xs rounded-xl bg-theme-text/4 border border-theme-brand/20 text-theme-text placeholder:text-theme-text/45 focus:outline-none focus:border-theme-brand transition-colors"
            aria-label="Filter projects"
          />
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-theme-text/45 pointer-events-none"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed border-theme-brand/25 font-serif italic text-lg text-theme-text/60">
          No builds match &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => {
            const badgeText = project.youtubeId
              ? 'Demo Video'
              : project.gallery && project.gallery.length > 1
              ? `${project.gallery.length} Screenshots`
              : project.systemDesign?.diagramSrc
              ? 'Architecture Diagram'
              : project.imageSrc
              ? 'Live Snapshot'
              : 'Blueprint + Scaling';

            return (
              <article
                key={project.slug}
                className="group flex flex-col rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative w-full bg-black overflow-hidden aspect-video block"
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
                    <div className="w-full h-full bg-[#18221c] bg-grid-cream flex flex-col justify-between p-5 text-[#f5f3eb]">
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
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 group-hover:bg-red-600 transition-colors text-white font-pixel text-[9px] uppercase tracking-wider">
                      <svg fill="white" viewBox="0 0 24 24" className="w-3 h-3">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Watch
                    </span>
                  )}
                </Link>

                <div className="flex flex-col flex-1 gap-3 p-5">
                  <Link href={`/projects/${project.slug}`}>
                    <h2 className="font-mondwest text-2xl leading-snug text-theme-text group-hover:text-theme-brand transition-colors">
                      {project.title}
                    </h2>
                  </Link>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-theme-text/15 bg-theme-text/5 text-theme-text/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="font-raleway text-sm text-theme-text/75 leading-relaxed flex-1 line-clamp-3">
                    {project.overview}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-2 mt-auto">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="px-3.5 py-2 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/85 transition-colors font-pixel text-[11px] cursor-pointer"
                    >
                      Quick View
                    </button>
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg border border-theme-text/20 text-theme-text hover:bg-theme-text/8 transition-colors font-pixel text-[11px]"
                    >
                      Launch Project ↗
                    </a>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="ml-auto font-pixel text-xs tracking-wider text-theme-brand hover:translate-x-1 transition-transform"
                    >
                      Case Study →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedProject && (
        <ProjectModal
          isOpen={true}
          onClose={() => setSelectedProject(null)}
          project={selectedProject}
        />
      )}
    </div>
  );
}
