import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProjectBySlug } from '@/data/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const hasMedia = !!(project.youtubeId || project.videoSrc || project.imageSrc);
  const hasSystemDesign = !!(project.systemDesign?.description || project.systemDesign?.components?.length || project.systemDesign?.diagramSrc);

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 pt-24 pb-32">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-serif italic text-lg opacity-60 hover:opacity-100 transition-opacity mb-12"
        >
          <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-12 pb-8 border-b border-theme-brand/10">
          <h1 className="font-mondwest text-5xl md:text-7xl tracking-tight mb-3 text-theme-text">{project.title}</h1>
          {project.subtitle && (
            <p className="font-serif italic text-xl md:text-2xl text-theme-text/50 mb-6">{project.subtitle}</p>
          )}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span key={tag} className="text-[11px] font-pixel tracking-wide px-3 py-1.5 rounded-full border border-theme-brand/30 bg-theme-brand/8 text-theme-brand/80">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-3">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] font-pixel px-4 py-2.5 rounded-xl border-2 border-theme-text/15 text-theme-text/70 hover:border-theme-text/35 hover:text-theme-text transition-all">
              <svg fill="currentColor" viewBox="0 0 16 16" className="w-3.5 h-3.5">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              Source Code
            </a>
            <a href={project.liveUrl || project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[12px] font-pixel px-4 py-2.5 rounded-xl bg-theme-brand text-theme-bg hover:bg-theme-brand/85 transition-all">
              Launch Project
              <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3 h-3">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Overview */}
        <section className="mb-16">
          <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">Overview</h2>
          <p className="font-raleway text-[15px] md:text-base leading-relaxed text-theme-text/80 max-w-4xl">
            {project.overview}
          </p>
        </section>

        {/* Media */}
        {hasMedia && (
          <section className="mb-16">
            <div className="rounded-2xl overflow-hidden border border-theme-brand/15 bg-black max-h-[55vh] mx-auto" style={{ aspectRatio: '16/9' }}>
              {project.youtubeId ? (
                <iframe src={`https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1`} title={`${project.title} – Demo`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full border-0" />
              ) : project.videoSrc ? (
                <video src={project.videoSrc} controls autoPlay loop muted playsInline className="w-full h-full object-cover" />
              ) : project.imageSrc ? (
                <img src={project.imageSrc} alt={project.title} className="w-full h-full object-cover" />
              ) : null}
            </div>
          </section>
        )}

        {/* System Design */}
        {hasSystemDesign && project.systemDesign && (
          <section className="mb-16">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">System Design</h2>
            {project.systemDesign.description && (
              <p className="font-raleway text-[15px] md:text-base leading-relaxed text-theme-text/80 max-w-4xl mb-8">
                {project.systemDesign.description}
              </p>
            )}
            {project.systemDesign.diagramSrc && (
              <div className="rounded-2xl overflow-hidden border border-theme-brand/20 mb-8">
                <img src={project.systemDesign.diagramSrc} alt="System Architecture Diagram" className="w-full object-contain" />
              </div>
            )}
            {project.systemDesign.components && project.systemDesign.components.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.systemDesign.components.map((comp, idx) => (
                  <div key={idx} className="border border-theme-brand/15 bg-theme-brand/4 rounded-xl p-4 space-y-1.5 hover:bg-theme-brand/8 transition-colors">
                    <div className="font-pixel text-[10px] tracking-widest uppercase text-theme-brand/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-theme-brand/50 shrink-0" />
                      {comp.label}
                    </div>
                    <p className="font-raleway text-[13px] text-theme-text/70 leading-snug">{comp.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Features */}
        {project.features.length > 0 && (
          <section className="mb-16">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">Key Features</h2>
            <ul className="space-y-3 max-w-3xl">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] font-raleway text-theme-text/75 leading-snug">
                  <span className="text-theme-brand/60 shrink-0 mt-0.5">✦</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Challenges */}
        {project.challenges.length > 0 && (
          <section className="mb-16">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">Engineering Challenges</h2>
            <div className="space-y-4 max-w-4xl">
              {project.challenges.map((chal, idx) => (
                <div key={idx} className="border border-theme-brand/15 bg-theme-brand/4 rounded-2xl overflow-hidden">
                  <div className="bg-theme-brand/10 border-b border-theme-brand/10 px-5 py-3 flex items-start gap-3">
                    <span className="text-rose-500 font-pixel text-[10px] uppercase tracking-widest shrink-0 mt-0.5">Problem</span>
                    <span className="text-theme-text/85 font-semibold text-[14px] leading-snug">{chal.problem}</span>
                  </div>
                  <div className="px-5 py-4 text-theme-text/75 leading-relaxed text-[14px]">
                    <span className="text-emerald-600 font-pixel text-[10px] uppercase tracking-widest mr-2">Solution</span>
                    {chal.solution}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tech Stack */}
        <section className="mb-16">
          <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="px-3 py-1.5 text-[13px] font-serif italic border border-theme-text/15 rounded-lg bg-theme-text/4 text-theme-text/80 hover:border-theme-brand/40 hover:bg-theme-brand/6 transition-all">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Inspiration */}
        {project.inspiration && (
          <section className="mb-16">
            <h2 className="font-mondwest text-3xl md:text-4xl text-theme-text mb-6 tracking-tight">Inspiration</h2>
            <p className="font-raleway text-[15px] md:text-base leading-loose text-theme-text/80 whitespace-pre-line max-w-4xl">
              {project.inspiration}
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
