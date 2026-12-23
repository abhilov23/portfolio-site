'use client';

import { useState } from 'react';
import {
  CONTACT_EMAIL,
  RESUME_REQUEST_MAILTO,
  RESUME_URL,
  SOCIAL_LINKS,
} from '@/data/socials';

export default function HeroQuickActions() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
      <a
        href={SOCIAL_LINKS.github}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3.5 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/25 backdrop-blur-md text-white/90 hover:text-white font-pixel text-[10px] uppercase tracking-wider transition-all"
      >
        GitHub ↗
      </a>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3.5 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/25 backdrop-blur-md text-white/90 hover:text-white font-pixel text-[10px] uppercase tracking-wider transition-all"
      >
        LinkedIn ↗
      </a>
      <a
        href={RESUME_URL ?? RESUME_REQUEST_MAILTO}
        target={RESUME_URL ? '_blank' : undefined}
        rel={RESUME_URL ? 'noopener noreferrer' : undefined}
        className="px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-emerald-300 border border-white/30 text-[#18221c] font-pixel text-[10px] uppercase tracking-wider transition-all shadow-sm"
      >
        {RESUME_URL ? 'Resume PDF ↓' : 'Request Resume'}
      </a>
      <button
        type="button"
        onClick={() => void handleCopyEmail()}
        className="px-3.5 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/25 backdrop-blur-md text-white/90 hover:text-emerald-300 font-pixel text-[10px] uppercase tracking-wider transition-all cursor-pointer"
      >
        {copied ? '✓ Email Copied' : 'Copy Email'}
      </button>
      <button
        type="button"
        onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
        className="px-3.5 py-1.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/25 backdrop-blur-md text-white/80 hover:text-white font-mono text-[11px] transition-all cursor-pointer inline-flex items-center gap-1.5"
      >
        <span>Quick Jump</span>
        <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/15 border border-white/20">
          Ctrl+K
        </kbd>
      </button>
    </div>
  );
}
