'use client';

import { useState } from 'react';

interface AccordionProps {
  title: string;
  subtitle: string;
  dateLocation: string;
  techs?: string[];
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export default function Accordion({
  title,
  subtitle,
  dateLocation,
  techs = [],
  children,
  defaultExpanded = false,
}: AccordionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="relative pl-0 md:pl-8 border-l-0 md:border-l-2 border-theme-text/10">
      {/* Timeline Bullet Node */}
      <div className="hidden md:block absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-theme-bg border-2 border-theme-brand"></div>
      
      <button 
        onClick={() => setExpanded(!expanded)} 
        className="w-full text-left mb-2 group cursor-pointer"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
              <span className="font-mondwest text-3xl md:text-5xl text-theme-text tracking-tight">{title}</span>
              <span className="font-serif italic text-xl md:text-2xl text-theme-brand opacity-90">{subtitle}</span>
            </h3>
            <p className="font-mono text-sm tracking-widest uppercase text-theme-text/50">{dateLocation}</p>
          </div>
          <svg 
            stroke="currentColor" 
            fill="none" 
            strokeWidth="2" 
            viewBox="0 0 24 24" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="w-6 h-6 mt-2 text-theme-text/40 shrink-0 transition-transform duration-300"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
            height="1em" 
            width="1em" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="m6 9 6 6 6-6"></path>
          </svg>
        </div>
      </button>
      
      {/* Collapsible Area */}
      <div className={`accordion-content ${expanded ? 'expanded' : ''}`}>
        <div className="accordion-inner">
          <ul className="space-y-4 mb-8">
            {children}
          </ul>
          {techs.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="font-mondwest text-xl text-theme-text/40 mr-2">Tech:</span>
              {techs.map((t, idx) => (
                <span key={idx} className="text-xs font-mono tracking-wider px-2.5 py-1 rounded-full bg-theme-text/5 text-theme-text/60">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
