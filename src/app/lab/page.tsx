import Link from 'next/link';
import type { Metadata } from 'next';
import HackerTerminal from '@/components/HackerTerminal';
import ScalingPlaybook from '@/components/ScalingPlaybook';
import ScrollReveal from '@/components/ScrollReveal';
import { projects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'The Lab',
  description: 'Interactive terminal sandbox, system design & scaling playbook, and upcoming experiments.',
};

export default function LabPage() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand pt-20 md:pt-28 pb-32 px-6 md:px-12 lg:px-24 bg-grid-cream selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-5xl mx-auto space-y-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-serif italic text-lg opacity-65 hover:opacity-100 transition-opacity"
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

        <ScrollReveal className="space-y-3">
          <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand/80">
            Interactive Experiments &amp; Architecture
          </span>
          <h1 className="font-mondwest text-5xl md:text-7xl tracking-tight text-theme-text">
            The <span className="text-theme-brand">Lab</span>
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-theme-text/70 max-w-2xl">
            Run commands in the terminal sandbox and explore how each shipped application scales from MVP to hyperscale.
          </p>
        </ScrollReveal>

        {/* Experiment 01: Interactive Terminal */}
        <ScrollReveal delay={0.08} className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="font-serif italic text-xl text-theme-brand/60">01</span>
              <h2 className="font-mondwest text-3xl text-theme-text">Interactive Terminal</h2>
            </div>
            <span className="font-pixel text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-emerald-600/30 bg-emerald-600/10 text-emerald-700">
              Online
            </span>
          </div>
          <HackerTerminal />
        </ScrollReveal>

        {/* Experiment 02: System Design & Scaling Playbook */}
        <ScrollReveal delay={0.12} className="space-y-4" >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-baseline gap-3">
                <span className="font-serif italic text-xl text-theme-brand/60">02</span>
                <h2 className="font-mondwest text-3xl sm:text-4xl text-theme-text">
                  System Design &amp; Scaling Playbook
                </h2>
              </div>
              <p className="font-serif italic text-base sm:text-lg text-theme-text/65 pl-0 sm:pl-9">
                Pick any build below to inspect its primary bottleneck, MVP → Growth → Hyperscale roadmap, reliability guards, and observability SLOs.
              </p>
            </div>
            <span className="font-pixel text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-theme-brand/30 bg-theme-brand/8 text-theme-brand">
              {projects.length} Blueprints
            </span>
          </div>
          <ScalingPlaybook />
        </ScrollReveal>

        {/* Experiment 03: Locked Teaser */}
        <ScrollReveal delay={0.15}>
          <div className="flex items-center justify-between p-6 rounded-2xl border border-dashed border-theme-text/20 bg-theme-text/2 opacity-65 select-none">
            <div className="flex items-baseline gap-4">
              <span className="font-serif italic text-xl">03</span>
              <div>
                <h2 className="font-mondwest text-3xl text-theme-text">???</h2>
                <p className="font-serif italic text-sm text-theme-text/70">Locked. Next experiment brewing.</p>
              </div>
            </div>
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="w-5 h-5 text-theme-text/50"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
