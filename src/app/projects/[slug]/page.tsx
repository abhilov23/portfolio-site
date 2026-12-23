import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import MermaidDiagram from '@/components/MermaidDiagram';
import ScalingSection from '@/components/ScalingSection';
import { projects, getProjectBySlug } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,
    description: project.subtitle || project.overview,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;

  const hasMedia = !!(project.youtubeId || project.videoSrc || project.imageSrc);
  const hasSystemDesign = !!(
    project.systemDesign?.description ||
    project.systemDesign?.components?.length ||
    project.systemDesign?.diagramSrc ||
    project.systemDesign?.flow?.length
  );

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 pt-24 pb-24">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-serif italic text-lg opacity-65 hover:opacity-100 transition-opacity mb-10"
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-12 pb-8 border-b border-theme-brand/15">
          {project.role && (
            <span className="inline-block font-pixel text-[11px] uppercase tracking-widest text-theme-brand/80 mb-2">
              {project.role}
            </span>
          )}
          <h1 className="font-mondwest text-4xl sm:text-5xl md:text-7xl tracking-tight mb-3 text-theme-text">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="font-serif italic text-xl md:text-2xl text-theme-text/65 mb-6">
              {project.subtitle}
            </p>
          )}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-pixel tracking-wide px-3 py-1.5 rounded-full border border-theme-brand/30 bg-theme-brand/8 text-theme-brand"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[12px] font-pixel px-4 py-2.5 rounded-xl border-2 border-theme-text/15 text-theme-text/80 hover:border-theme-text/35 hover:text-theme-text transition-all"
            >
              <svg fill="currentColor" viewBox="0 0 16 16" className="w-3.5 h-3.5">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Source Code
            </a>
            <a
              href={project.liveUrl || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[12px] font-pixel px-4 py-2.5 rounded-xl bg-theme-brand text-theme-bg hover:bg-theme-brand/85 transition-all"
            >
              Launch Project
              <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3 h-3">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        {/* At-a-Glance Specs Strip */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="mb-14 grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
            {project.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#2c3e35]/12 bg-white px-4 py-5 flex flex-col items-center justify-center text-center shadow-xs min-h-[96px]"
              >
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2c3e35]/55 mb-1.5">
                  {item.label}
                </div>
                <div className="font-sans text-base sm:text-lg font-bold text-[#4a5d23] leading-tight">
                  {item.value}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Media */}
        {hasMedia && (
          <section className="mb-16">
            <div
              className="relative rounded-2xl overflow-hidden border border-theme-brand/20 bg-black max-h-[65vh] mx-auto w-full max-w-4xl shadow-lg"
              style={{ aspectRatio: '16/9' }}
            >
              {project.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1`}
                  title={`${project.title} – Demo`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : project.videoSrc ? (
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
                  className="object-cover object-top"
                  priority
                />
              ) : null}
            </div>
          </section>
        )}

        {/* Overview */}
        <section className="mb-16">
          <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">
            Overview
          </h2>
          <p className="font-raleway text-[15px] md:text-base leading-relaxed text-theme-text/85 max-w-4xl">
            {project.overview}
          </p>
        </section>

        {/* System Design */}
        {hasSystemDesign && project.systemDesign && (
          <section className="mb-16 space-y-8">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text tracking-tight">
              System Design
            </h2>
            {project.systemDesign.description && (
              <p className="font-raleway text-[15px] md:text-base leading-relaxed text-theme-text/85 max-w-4xl">
                {project.systemDesign.description}
              </p>
            )}
            {project.systemDesign.mermaidDiagram && (
              <MermaidDiagram
                chart={project.systemDesign.mermaidDiagram}
                title={`${project.title.split('–')[0].trim()} Architecture`}
              />
            )}
            {project.systemDesign.diagramSrc && (
              <div className="rounded-2xl overflow-hidden border border-theme-brand/20 bg-white p-3 shadow-sm">
                <Image
                  src={project.systemDesign.diagramSrc}
                  alt="System Architecture Diagram"
                  width={1200}
                  height={720}
                  className="w-full h-auto max-h-[560px] object-contain mx-auto"
                />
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
                <div className="space-y-4 pt-2">
                  <h3 className="font-mondwest text-2xl md:text-3xl text-theme-text tracking-tight">
                    Components Breakdown
                  </h3>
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
                            <h4 className="font-sans text-sm sm:text-[15px] font-bold text-[#1f2937] tracking-tight">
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
              <div className="space-y-5 pt-6">
                <h3 className="font-mondwest text-3xl md:text-4xl text-theme-text tracking-tight">
                  How to Scale This System
                </h3>
                <ScalingSection scaling={project.systemDesign.scaling} />
              </div>
            )}
          </section>
        )}

        {/* Screenshots Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="mb-16 space-y-6">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text tracking-tight">
              Screenshots &amp; Previews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((shot) => (
                <figure
                  key={shot.src}
                  className="rounded-2xl overflow-hidden border border-theme-brand/20 bg-theme-text/3 shadow-sm"
                >
                  <div
                    className={`relative w-full aspect-video overflow-hidden ${
                      shot.src.includes('diagram') ? 'bg-white p-2' : 'bg-black'
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={
                        shot.src.includes('diagram') ? 'object-contain p-2' : 'object-cover object-top'
                      }
                    />
                  </div>
                  <figcaption className="px-4 py-3 font-raleway text-sm text-theme-text/80 border-t border-theme-brand/10">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Features */}
        {project.features.length > 0 && (
          <section className="mb-16">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">
              Key Features
            </h2>
            <ul className="space-y-3 max-w-3xl">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] font-raleway text-theme-text/85 leading-snug"
                >
                  <span className="text-theme-brand shrink-0 mt-0.5">✦</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Challenges */}
        {project.challenges.length > 0 && (
          <section className="mb-16">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">
              Engineering Challenges
            </h2>
            <div className="space-y-4 max-w-4xl">
              {project.challenges.map((chal, idx) => (
                <div
                  key={idx}
                  className="border border-[#2c3e35]/12 bg-white rounded-2xl overflow-hidden shadow-xs"
                >
                  <div className="bg-rose-50 border-b border-rose-100 px-5 py-3.5 flex items-start gap-3">
                    <span className="text-rose-700 font-mono text-[11px] font-bold uppercase tracking-wider shrink-0 mt-0.5">
                      Problem
                    </span>
                    <span className="text-[#1f2937] font-sans font-semibold text-sm sm:text-[15px] leading-snug">
                      {chal.problem}
                    </span>
                  </div>
                  <div className="px-5 py-4 font-sans text-[#374151] leading-relaxed text-sm sm:text-[15px]">
                    <span className="text-emerald-700 font-mono text-[11px] font-bold uppercase tracking-wider mr-2">
                      Solution
                    </span>
                    {chal.solution}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Inspiration & Architectural Trade-offs */}
        {(project.inspiration || (project.tradeoffs && project.tradeoffs.length > 0)) && (
          <section className="mb-16 space-y-8 max-w-4xl">
            {project.inspiration && (
              <div>
                <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">
                  Inspiration
                </h2>
                <p className="font-raleway text-[15px] md:text-base leading-loose text-theme-text/85 whitespace-pre-line">
                  {project.inspiration}
                </p>
              </div>
            )}

            {project.tradeoffs && project.tradeoffs.length > 0 && (
              <div>
                <h3 className="font-mondwest text-2xl md:text-3xl text-theme-text mb-4 tracking-tight">
                  Key Architectural Trade-Offs
                </h3>
                <ul className="space-y-3">
                  {project.tradeoffs.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 p-4 rounded-2xl border border-[#2c3e35]/12 bg-white shadow-xs font-sans text-sm sm:text-[15px] text-[#374151] leading-relaxed"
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
          </section>
        )}

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[13px] font-serif italic border border-theme-text/15 rounded-lg bg-theme-text/4 text-theme-text/85 hover:border-theme-brand/40 hover:bg-theme-brand/6 transition-all"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next Project Navigation */}
        <div className="pt-10 border-t border-theme-brand/15 flex flex-col sm:flex-row justify-between gap-4">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group p-4 rounded-2xl border border-theme-text/12 hover:border-theme-brand/35 hover:bg-theme-brand/5 transition-all flex-1"
            >
              <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-text/50 block mb-1">
                ← Previous Build
              </span>
              <span className="font-mondwest text-2xl text-theme-text group-hover:text-theme-brand transition-colors">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div className="flex-1" />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group p-4 rounded-2xl border border-theme-text/12 hover:border-theme-brand/35 hover:bg-theme-brand/5 transition-all flex-1 sm:text-right"
            >
              <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-text/50 block mb-1">
                Next Build →
              </span>
              <span className="font-mondwest text-2xl text-theme-text group-hover:text-theme-brand transition-colors">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <div className="flex-1" />
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
