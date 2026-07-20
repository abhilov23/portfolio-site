import Link from 'next/link';
import { projects } from '@/data/projects';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-32 selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="mb-16 flex items-center justify-between">
          <div>
            <h1 className="font-mondwest text-5xl md:text-7xl tracking-tight mb-4">Projects</h1>
            <p className="font-serif italic text-xl md:text-2xl opacity-60">
              Full case studies and architecture breakdowns.
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 font-serif italic text-lg opacity-60 hover:opacity-100 transition-opacity"
          >
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back Home
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg"
            >
              {project.videoSrc && (
                <div className="w-full bg-black overflow-hidden aspect-16/10">
                  <video src={project.videoSrc} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex flex-col flex-1 gap-3 p-5">
                <h2 className="font-mondwest text-2xl leading-snug text-theme-text group-hover:text-theme-brand transition-colors">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[11px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-theme-text/15 bg-theme-text/5 text-theme-text/70">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="font-raleway text-sm text-theme-text/60 leading-relaxed flex-1 line-clamp-3">
                  {project.overview}
                </p>
                <span className="font-pixel text-xs tracking-widest text-theme-brand mt-auto pt-2 group-hover:translate-x-1 transition-transform">
                  Read Case Study →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
