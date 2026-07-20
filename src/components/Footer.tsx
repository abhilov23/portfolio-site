'use client';

import { useState, useEffect } from 'react';

export default function Footer() {
  const [localTime, setLocalTime] = useState('');
  const [copied, setCopied] = useState(false);
  const [visitorCount, setVisitorCount] = useState(1337);

  useEffect(() => {
    const hasVisited = localStorage.getItem('portfolio-visited');
    const counterUrl = hasVisited
      ? 'https://api.counterapi.dev/v1/abhilov23-portfolio/visitors'
      : 'https://api.counterapi.dev/v1/abhilov23-portfolio/visitors/up';

    fetch(counterUrl)
      .then((r) => r.json())
      .then((d) => {
        const count = d?.count ?? d?.value;
        if (typeof count === 'number') {
          setVisitorCount(count);
          if (!hasVisited) localStorage.setItem('portfolio-visited', '1');
        }
      })
      .catch(() => {
        // Fallback service
        const fallbackUrl = hasVisited
          ? 'https://countapi.mileshilliard.com/api/v1/get/abhilov-portfolio-visitors'
          : 'https://countapi.mileshilliard.com/api/v1/hit/abhilov-portfolio-visitors';

        fetch(fallbackUrl)
          .then((r) => r.json())
          .then((d) => {
            if (typeof d?.value === 'number') {
              setVisitorCount(d.value);
              if (!hasVisited) localStorage.setItem('portfolio-visited', '1');
            }
          })
          .catch(() => {});
      });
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('abhilov01@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full h-screen flex flex-col justify-between overflow-hidden pb-12 text-white pt-16 bg-black">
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
      <div className="absolute inset-0 bg-black/10 z-10"></div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"></div>
      
      {/* Top Header Row inside Footer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center opacity-60 text-xs font-serif italic select-none">
        <span>PORTFOLIO END</span>
        <button 
          onClick={handleScrollToTop}
          className="hover:text-theme-brand transition-colors cursor-pointer border border-white/20 rounded-full px-3 py-1 bg-white/5 hover:bg-white/10"
        >
          ▲ BACK TO TOP
        </button>
      </div>

      {/* Center Row: Glassmorphic Status Hub */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center gap-6 my-auto">
        <div className="w-full bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-stretch gap-8 text-left">
          
          {/* Status Details */}
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5 select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="font-mono text-[10px] tracking-widest uppercase opacity-60">Status Hub</span>
              </div>
              <h3 className="font-mondwest text-2xl md:text-3xl tracking-tight text-white mb-2">
                Current Focus
              </h3>
              <p className="font-serif italic text-base opacity-75 leading-relaxed">
                Currently pursuing an MCA in AI &amp; ML at UPES Dehradun, exploring Agentic AI systems, Machine Learning, and Deep Learning.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10 select-none">
              <span className="text-[10px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-white/10 bg-white/5 opacity-80">
                Agentic AI / ML
              </span>
              <span className="text-[10px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-white/10 bg-white/5 opacity-80">
                Backend Systems
              </span>
              <span className="text-[10px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-white/10 bg-white/5 opacity-80">
                DevOps / CI-CD
              </span>
              <span className="text-[10px] font-pixel tracking-wide px-2.5 py-1 rounded-full border border-white/10 bg-white/5 opacity-80">
                Cybersecurity
              </span>
            </div>
          </div>
          
          {/* Divider */}
          <div className="hidden md:block w-px bg-white/10"></div>
          
          {/* Real-time Timezone Clock */}
          <div className="w-full md:w-64 flex flex-col justify-between gap-4 md:text-right">
            <div>
              <span className="font-mono text-[10px] tracking-widest uppercase opacity-60 block mb-1">
                Local Coordinate Time
              </span>
              <span className="font-mondwest text-3xl md:text-4xl block text-white tracking-widest font-bold tabular-nums">
                {localTime || 'Loading...'}
              </span>
              <span className="font-serif italic text-sm opacity-60 block mt-1">
                Dehradun, India (UTC +5:30)
              </span>
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-pixel text-[10px] tracking-widest uppercase text-white/50 hover:text-white/80 transition-colors justify-end"
            >
              <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
            <div className="border-t border-white/10 pt-4 md:pt-4">
              <a 
                href="mailto:abhilov01@gmail.com?subject=Job%20Opportunity%20-%20Backend%20/%20AI%20Engineer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-pixel text-[10px] tracking-wide font-bold hover:bg-emerald-400 hover:text-black hover:scale-105 active:scale-95 transition-all w-full md:w-auto justify-center select-none shadow-lg cursor-pointer"
              >
                <span>⚡ Let's Connect / Hire</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Row: Contact & Social Info */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-end gap-8 mt-auto">
        <div>
          <h2 className="font-mondwest text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 drop-shadow-sm">
            Let's build the future.
          </h2>
          <p className="font-serif text-lg md:text-xl text-white/70 italic max-w-2xl drop-shadow-sm mb-6">
            My inbox is always open. Reach out and let's start crafting.
          </p>
          <button 
            onClick={handleCopyEmail}
            className="relative group inline-flex items-center gap-2 font-serif text-2xl md:text-3xl italic hover:text-white/80 transition-colors underline decoration-1 underline-offset-[6px] cursor-pointer" 
            aria-label="Copy Email"
          >
            abhilov01@gmail.com
            <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-theme-brand text-theme-bg text-xs font-mono px-2.5 py-1 rounded-md transition-opacity duration-300 pointer-events-none shadow-md ${copied ? 'opacity-100' : 'opacity-0'}`}>
              Copied!
            </span>
          </button>
        </div>
        
        <div className="flex flex-col items-start md:items-end gap-6 text-white">
          <div className="flex flex-wrap items-center gap-4 font-mondwest font-bold uppercase tracking-widest text-sm md:text-lg drop-shadow-sm select-none">
            <a href="https://github.com/abhilov23" target="_blank" rel="noreferrer" className="hover:text-white/80 transition-colors">GitHub</a>
            <a href="https://www.linkedin.com/in/abhilov-gupta-2852191b9" target="_blank" rel="noreferrer" className="hover:text-white/80 transition-colors">LinkedIn</a>
            <a href="https://medium.com/@abhilov" target="_blank" rel="noreferrer" className="hover:text-white/80 transition-colors">Medium</a>
            <a href="https://twitter.com/abhilov_" target="_blank" rel="noreferrer" className="hover:text-white/80 transition-colors">X / Twitter</a>
          </div>
          <div className="flex flex-col md:items-end gap-1 font-mondwest text-xs opacity-60 uppercase tracking-widest text-left md:text-right drop-shadow-sm select-none">
            <p>{visitorCount.toLocaleString()} travellers visited</p>
            <p>© 2026 Abhilov Gupta.</p>
            <p>Crafted with ❤️ by Abhilov</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
