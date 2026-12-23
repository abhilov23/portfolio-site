'use client';

import Link from 'next/link';
import { useState } from 'react';
import { projects } from '@/data/projects';
import MermaidDiagram from './MermaidDiagram';

export default function ScalingPlaybook() {
  const scalableProjects = projects.filter((p) => Boolean(p.systemDesign?.scaling));
  const [selectedSlug, setSelectedSlug] = useState<string>(scalableProjects[0]?.slug || '');
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const activeProject =
    scalableProjects.find((p) => p.slug === selectedSlug) ?? scalableProjects[0];
  const scaling = activeProject?.systemDesign?.scaling;

  if (!activeProject || !scaling) return null;

  const activeStage = scaling.stages[Math.min(activeStageIdx, scaling.stages.length - 1)];

  return (
    <div className="rounded-3xl border border-theme-brand/25 bg-theme-bg shadow-sm overflow-hidden">
      {/* Top App Selector */}
      <div className="p-4 sm:p-5 border-b border-theme-brand/15 bg-theme-text/3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand">
            Select Application Blueprint
          </span>
          <div className="flex items-center gap-3 text-xs font-serif italic">
            <Link
              href={`/projects/${activeProject.slug}`}
              className="text-theme-brand hover:underline underline-offset-4"
            >
              Open Full Case Study →
            </Link>
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-theme-text/65 hover:text-theme-brand hover:underline underline-offset-4"
            >
              Source ↗
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {scalableProjects.map((project) => {
            const shortName = project.title.split('–')[0].trim();
            const isSelected = project.slug === activeProject.slug;
            return (
              <button
                type="button"
                key={project.slug}
                onClick={() => {
                  setSelectedSlug(project.slug);
                  setActiveStageIdx(0);
                }}
                className={`px-3 py-1.5 rounded-xl border font-pixel text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-theme-brand text-theme-bg border-theme-brand shadow-xs'
                    : 'border-theme-brand/20 bg-theme-bg text-theme-text/75 hover:border-theme-brand/45 hover:text-theme-brand'
                }`}
              >
                {shortName}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-7">
        {/* Title & Bottleneck */}
        <div className="space-y-3">
          <div>
            <h3 className="font-mondwest text-3xl sm:text-4xl text-theme-text leading-tight">
              {activeProject.title}
            </h3>
            <p className="font-serif italic text-base sm:text-lg text-theme-text/65 mt-1">
              {activeProject.systemDesign?.description}
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 px-5 py-4 font-sans text-sm sm:text-[15px] text-[#1f2937] shadow-xs">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-800 mb-1">
              Primary Bottleneck
            </p>
            <p className="font-medium leading-relaxed">{scaling.bottleneck}</p>
          </div>
        </div>

        {/* Interactive Multi-Tier Mermaid Architecture Diagram */}
        {activeProject.systemDesign?.mermaidDiagram && (
          <div className="space-y-2.5">
            <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-text/60 block">
              Architecture Blueprint (Click Diagram to Zoom)
            </span>
            <MermaidDiagram
              key={activeProject.slug}
              chart={activeProject.systemDesign.mermaidDiagram}
              title={`${activeProject.title.split('–')[0].trim()} System Design`}
            />
          </div>
        )}

        {/* Interactive Scaling Stage Switcher */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand">
              Evolution by Traffic Tier
            </span>
            <div className="inline-flex rounded-xl border border-theme-brand/25 overflow-hidden self-start">
              {scaling.stages.map((stage, idx) => (
                <button
                  type="button"
                  key={stage.stage}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`px-3.5 py-1.5 font-pixel text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                    idx === activeStageIdx
                      ? 'bg-theme-brand text-theme-bg'
                      : 'text-theme-brand hover:bg-theme-brand/10'
                  }`}
                >
                  {stage.stage}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#2c3e35]/12 border-t-4 border-t-[#4a5d23] p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2c3e35]/10 pb-3">
              <div>
                <h4 className="font-sans text-lg sm:text-xl font-bold text-[#1f2937]">
                  {activeStage.stage} Stage
                </h4>
                <p className="font-sans text-sm font-semibold text-[#4a5d23] mt-0.5">
                  {activeStage.architecture}
                </p>
              </div>
              <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#f5f3eb] border border-[#2c3e35]/15 text-[#2c3e35]">
                {activeStage.target}
              </span>
            </div>

            <ul className="space-y-3">
              {activeStage.changes.map((change, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 font-sans text-sm sm:text-[15px] text-[#374151] leading-relaxed"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#4a5d23]/12 text-[#4a5d23] font-mono text-[11px] font-bold shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Reliability & Observability Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-[#2c3e35]/12 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 pb-2.5 border-b border-[#2c3e35]/10">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                ✓
              </span>
              <h4 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#2c3e35]">
                Reliability &amp; Backpressure
              </h4>
            </div>
            <ul className="space-y-2.5">
              {scaling.reliability.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 font-sans text-sm text-[#374151] leading-relaxed"
                >
                  <span className="text-emerald-600 font-bold shrink-0 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-[#2c3e35]/12 p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 pb-2.5 border-b border-[#2c3e35]/10">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#4a5d23]/10 text-[#4a5d23] font-bold text-xs border border-[#4a5d23]/20">
                ◎
              </span>
              <h4 className="font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#2c3e35]">
                Metrics &amp; Observability SLOs
              </h4>
            </div>
            <ul className="space-y-2.5">
              {scaling.observability.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 font-sans text-sm text-[#374151] leading-relaxed"
                >
                  <span className="text-[#4a5d23] font-bold shrink-0 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
