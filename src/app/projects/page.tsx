import Link from 'next/link';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import ProjectsDirectory from '@/components/ProjectsDirectory';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Full case studies and architecture breakdowns across AI agents, RAG, full-stack, Web3, and systems engineering.',
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-24 md:pt-28 selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 pb-24">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-mondwest text-5xl md:text-7xl tracking-tight mb-3 text-theme-text">
              Projects
            </h1>
            <p className="font-serif italic text-xl md:text-2xl opacity-70">
              Full case studies, live apps, and system architecture breakdowns.
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 font-serif italic text-lg opacity-65 hover:opacity-100 transition-opacity self-start sm:self-center"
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
            Back Home
          </Link>
        </div>

        <ProjectsDirectory />
      </div>

      <Footer />
    </main>
  );
}
