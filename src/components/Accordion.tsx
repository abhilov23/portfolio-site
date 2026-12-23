'use client';

import { useState } from 'react';

interface AccordionProps {
  title: string;
  subtitle: string;
  subtitleHref?: string;
  dateLocation: string;
  summary?: string;
  techs?: string[];
  reflection?: {
    title: string;
    body: string;
  };
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export default function Accordion({
  title,
  subtitle,
  subtitleHref,
  dateLocation,
  summary,
  techs = [],
  reflection,
  children,
  defaultExpanded = false,
}: AccordionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="relative pl-0 md:pl-8 border-l-0 md:border-l-2 border-theme-text/15">
      {/* Timeline Bullet Node */}
      <div className="hidden md:block absolute -left-[9px] top-2.5 w-4 h-4 rounded-full bg-theme-bg border-2 border-theme-brand" />

      {/* Header Row — sibling link avoids invalid nested <a> inside <button> */}
      <div className="flex items-start justify-between gap-4 mb-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="text-left font-mondwest text-3xl md:text-5xl text-theme-text tracking-tight hover:text-theme-brand transition-colors cursor-pointer"
              aria-expanded={expanded}
            >
              {title}
            </button>
            {subtitleHref ? (
              <a
                href={subtitleHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif italic text-xl md:text-2xl text-theme-brand hover:underline underline-offset-4 decoration-theme-brand/50 transition-colors"
              >
                {subtitle} ↗
              </a>
            ) : (
              <span className="font-serif italic text-xl md:text-2xl text-theme-brand opacity-90">
                {subtitle}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-left font-mono text-xs sm:text-sm tracking-widest uppercase text-theme-text/55 hover:text-theme-text/80 transition-colors cursor-pointer"
          >
            {dateLocation}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-label={expanded ? `Collapse ${title}` : `Expand ${title}`}
          aria-expanded={expanded}
          className="mt-2 p-1 rounded-lg hover:bg-theme-brand/10 text-theme-text/50 hover:text-theme-brand transition-colors cursor-pointer shrink-0"
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-6 h-6 transition-transform duration-300"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Collapsible Area */}
      <div className={`accordion-content ${expanded ? 'expanded' : ''}`}>
        <div className="accordion-inner">
          {summary && (
            <p className="font-serif italic text-base md:text-xl text-theme-text/75 leading-relaxed mb-5 mt-2 max-w-3xl">
              {summary}
            </p>
          )}

          <ul className="space-y-3.5 mb-6">{children}</ul>

          {techs.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-2 mb-4">
              <span className="font-mondwest text-lg text-theme-text/45 mr-1">Focus &amp; Stack:</span>
              {techs.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono tracking-wider px-2.5 py-1 rounded-full bg-theme-text/6 text-theme-text/70 border border-theme-text/10"
                >
                  {t}
                </span>
              ))}
            </div>
          )}

          {reflection && (
            <div className="mt-6 rounded-2xl border border-theme-brand/20 bg-theme-brand/4 px-5 py-4 max-w-3xl">
              <p className="font-pixel text-[10px] uppercase tracking-widest text-theme-brand mb-1.5">
                {reflection.title}
              </p>
              <p className="font-serif italic text-base md:text-lg text-theme-text/80 leading-relaxed">
                &ldquo;{reflection.body}&rdquo;
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
