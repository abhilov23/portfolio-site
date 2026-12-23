'use client';

import { useState, useEffect } from 'react';
import {
  CONTACT_EMAIL,
  HIRE_MAILTO,
  RESUME_REQUEST_MAILTO,
  RESUME_URL,
  SITE_OWNER,
  SOCIAL_LINKS,
} from '@/data/socials';

export default function Footer() {
  const [localTime, setLocalTime] = useState('');
  const [copied, setCopied] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const hasVisited = localStorage.getItem('portfolio-visited');
    const mode = hasVisited ? 'get' : 'hit';

    fetch(`/api/visitors?mode=${mode}`)
      .then((r) => r.json())
      .then((d: { count?: number | null }) => {
        if (!active) return;
        if (typeof d.count === 'number' && Number.isFinite(d.count)) {
          setVisitorCount(d.count);
          if (!hasVisited) localStorage.setItem('portfolio-visited', '1');
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setLocalTime(new Date().toLocaleTimeString('en-US', options) + ' IST');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resumeHref = RESUME_URL ?? RESUME_REQUEST_MAILTO;
  const resumeLabel = RESUME_URL ? 'Download Resume' : 'Request Resume';

  return (
    <footer className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden pb-24 text-white pt-16 bg-black">
      {/* Background Video */}
      <video
        src="/cosmos/footer_video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none opacity-100 z-0"
      />

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-black/20 z-10" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/35 to-transparent z-10" />

      {/* Top Header Row inside Footer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-xs font-serif italic select-none">
        <span className="opacity-70">PORTFOLIO END</span>
        <button
          type="button"
          onClick={handleScrollToTop}
          className="text-white/85 hover:text-emerald-300 hover:border-emerald-300/60 transition-colors cursor-pointer border border-white/25 rounded-full px-3.5 py-1 bg-black/25 hover:bg-black/45"
        >
          ▲ BACK TO TOP
        </button>
      </div>

      {/* Center Row: Glassmorphic Status Hub */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center gap-6 my-12 md:my-auto">
        <div className="w-full bg-white/8 backdrop-blur-md border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-stretch gap-8 text-left">
          {/* Status Details */}
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5 select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest uppercase opacity-70">
                  Status Hub
                </span>
              </div>
              <h3 className="font-mondwest text-2xl md:text-3xl tracking-tight text-white mb-2">
                Current Focus
              </h3>
              <p className="font-serif italic text-base opacity-85 leading-relaxed">
                Currently pursuing an MCA in AI &amp; ML at UPES Dehradun — building Agentic AI and backend systems, while spending my study time on System Design, Deep Learning, and Mathematics.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10 select-none">
              {[
                'System Design',
                'Deep Learning',
                'Mathematics',
                'Agentic AI / MCP',
                'Backend Systems',
                'Cybersecurity',
              ].map((focus) => (
                  <span
                    key={focus}
                    className="text-[10px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-white/15 bg-white/5 opacity-85"
                  >
                    {focus}
                  </span>
                ))}
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-white/15" />

          {/* Real-time Timezone Clock */}
          <div className="w-full md:w-64 flex flex-col justify-between gap-4 md:text-right">
            <div>
              <span className="font-mono text-[10px] tracking-widest uppercase opacity-70 block mb-1">
                Local Coordinate Time
              </span>
              <span className="font-mondwest text-3xl md:text-4xl block text-white tracking-widest font-bold tabular-nums">
                {localTime || '--:--:-- IST'}
              </span>
              <span className="font-serif italic text-sm opacity-70 block mt-1">
                Dehradun, India (UTC +5:30)
              </span>
            </div>
            <a
              href={resumeHref}
              target={RESUME_URL ? '_blank' : undefined}
              rel={RESUME_URL ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 font-pixel text-[10px] tracking-widest uppercase text-white/75 hover:text-emerald-300 transition-colors md:justify-end"
            >
              <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {resumeLabel}
            </a>
            <div className="border-t border-white/15 pt-4">
              <a
                href={HIRE_MAILTO}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-pixel text-[10px] tracking-wide font-bold hover:bg-emerald-400 hover:text-black hover:scale-105 active:scale-95 transition-all w-full md:w-auto justify-center select-none shadow-lg cursor-pointer"
              >
                <span>⚡ Let&apos;s Connect / Hire</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Contact & Social Info */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mt-auto">
        <div>
          <h2 className="font-mondwest text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 drop-shadow-sm">
            Let&apos;s build the future.
          </h2>
          <p className="font-serif text-lg md:text-xl text-white/75 italic max-w-2xl drop-shadow-sm mb-6">
            My inbox is always open. Reach out and let&apos;s start crafting.
          </p>
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="relative group inline-flex items-center gap-2 font-serif text-2xl md:text-3xl italic hover:text-emerald-300 transition-colors underline decoration-1 underline-offset-[6px] cursor-pointer"
            aria-label="Copy Email"
          >
            {CONTACT_EMAIL}
            <span
              className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-theme-brand text-theme-bg text-xs font-mono px-2.5 py-1 rounded-md transition-opacity duration-300 pointer-events-none shadow-md ${
                copied ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Copied!
            </span>
          </button>
        </div>

        <div className="flex flex-col items-start md:items-end gap-6 text-white">
          <div className="flex flex-wrap items-center gap-4 font-mondwest font-bold uppercase tracking-widest text-sm md:text-lg drop-shadow-sm select-none">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              GitHub
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              LinkedIn
            </a>
            <a href={SOCIAL_LINKS.medium} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              Medium
            </a>
            <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              X / Twitter
            </a>
          </div>
          <div className="flex flex-col md:items-end gap-1 font-mondwest text-xs opacity-75 uppercase tracking-widest text-left md:text-right drop-shadow-sm select-none">
            {visitorCount !== null && <p>{visitorCount.toLocaleString()} travellers visited</p>}
            <p>© {new Date().getFullYear()} {SITE_OWNER}.</p>
            <p>Crafted with ❤️ by Abhilov</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
