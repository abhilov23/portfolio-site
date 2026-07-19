'use client';

import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export default function Contact() {
  const copyEmail = () => {
    navigator.clipboard.writeText('abhilov01@gmail.com').then(() => {
      let toast = document.getElementById('clipboard-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'clipboard-toast';
        toast.style.position = 'fixed';
        toast.style.bottom = '80px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.background = 'var(--theme-text)';
        toast.style.color = 'var(--theme-bg)';
        toast.style.padding = '0.5rem 1rem';
        toast.style.borderRadius = '0.5rem';
        toast.style.fontFamily = 'var(--font-pixel)';
        toast.style.fontSize = '0.875rem';
        toast.style.zIndex = '99999';
        toast.style.transition = 'opacity 0.3s ease';
        document.body.appendChild(toast);
      }
      toast.textContent = 'Email Copied to Clipboard!';
      toast.style.opacity = '1';
      setTimeout(() => {
        toast!.style.opacity = '0';
      }, 2000);
    });
  };

  return (
    <main className="min-h-screen bg-theme-bg text-theme-brand p-6 py-24 md:p-12 lg:p-24 flex flex-col items-center justify-start md:justify-center relative bg-grid-blue selection:bg-theme-text selection:text-theme-bg">
      
      {/* Back to Home */}
      <Link 
        href="/" 
        className="absolute top-6 left-6 md:top-12 md:left-12 flex items-center gap-2 font-serif italic text-xl opacity-60 hover:opacity-100 transition-opacity z-10"
      >
        <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
          <path d="m12 19-7-7 7-7"></path>
          <path d="M19 12H5"></path>
        </svg>
        Back Home
      </Link>

      <div className="max-w-2xl w-full space-y-16">
        
        {/* Header */}
        <ScrollReveal>
          <div className="text-center space-y-6">
            <h1 className="font-mondwest text-6xl md:text-8xl tracking-tight leading-none">Get in Touch</h1>
            <p className="font-serif text-xl md:text-2xl opacity-60 max-w-lg mx-auto">
              Available for freelance projects and full-time opportunities.
            </p>
          </div>
        </ScrollReveal>

        {/* Channels */}
        <div className="space-y-6">
          <ScrollReveal delay={0.2} className="w-full">
            <div className="flex flex-col gap-4">
              
              {/* GitHub */}
              <a 
                href="https://github.com/abhilov23" 
                className="flex items-center justify-between gap-4 group cursor-pointer hover:bg-theme-brand/5 p-4 rounded-xl transition-colors w-full" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                    <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" strokeLinecap="round" stroke-linejoin="round" className="w-6 h-6 md:w-8 md:h-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                      <path d="M9 18c-4.51 2-5-2-7-2"></path>
                    </svg>
                  </div>
                  <span className="font-mondwest text-2xl md:text-3xl pt-1">GitHub</span>
                </div>
                <span className="font-serif opacity-60 group-hover:opacity-100 block text-lg">@abhilov23</span>
              </a>

              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/in/abhilov-gupta-2852191b9" 
                className="flex items-center justify-between gap-4 group cursor-pointer hover:bg-theme-brand/5 p-4 rounded-xl transition-colors w-full" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                    <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" strokeLinecap="round" stroke-linejoin="round" className="w-6 h-6 md:w-8 md:h-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect width="4" height="12" x="2" y="9"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </div>
                  <span className="font-mondwest text-2xl md:text-3xl pt-1">LinkedIn</span>
                </div>
                <span className="font-serif opacity-60 group-hover:opacity-100 block text-lg">/in/abhilov-gupta</span>
              </a>

              {/* Twitter / X */}
              <a 
                href="https://twitter.com/abhilov_" 
                className="flex items-center justify-between gap-4 group cursor-pointer hover:bg-theme-brand/5 p-4 rounded-xl transition-colors w-full" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                    <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 512 512" className="w-6 h-6 md:w-8 md:h-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
                    </svg>
                  </div>
                  <span className="font-mondwest text-2xl md:text-3xl pt-1">X (Twitter)</span>
                </div>
                <span className="font-serif opacity-60 group-hover:opacity-100 block text-lg">@abhilov_</span>
              </a>

              {/* Medium */}
              <a 
                href="https://medium.com/@abhilov" 
                className="flex items-center justify-between gap-4 group cursor-pointer hover:bg-theme-brand/5 p-4 rounded-xl transition-colors w-full" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                    <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 448 512" className="w-6 h-6 md:w-8 md:h-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0 32v448h448V32H0zm372.2 106.1l-24 23c-2.1 1.6-3.1 4.2-2.7 6.7v169.3c-.4 2.5.6 5.1 2.7 6.7l23.5 23v5.1h-117V367l24.3-23.6c2.4-2.4 2.4-3.1 2.4-6.7V199.8l-69 175.5h-8.3l-81-175.5v115.6c-.7 4.4 1.2 8.8 4.9 11.2l30.9 37.5v5.1h-102v-5.1l30.9-37.5c3.6-2.4 5.4-6.8 4.7-11.2V171.1c.5-3.6-1-7.2-3.8-9.3l-27-32.6v-5.1h77.8l63.5 139.3 56-139.3h76.8v5.1z"></path>
                    </svg>
                  </div>
                  <span className="font-mondwest text-2xl md:text-3xl pt-1">Medium</span>
                </div>
                <span className="font-serif opacity-60 group-hover:opacity-100 block text-lg">@abhilov</span>
              </a>

              {/* Email */}
              <button 
                onClick={copyEmail}
                className="relative group flex items-center justify-between gap-4 group cursor-pointer hover:bg-theme-brand/5 p-4 rounded-xl transition-colors w-full" 
                aria-label="Copy Email"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                    <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" strokeLinecap="round" stroke-linejoin="round" className="w-6 h-6 md:w-8 md:h-8" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="4"></circle>
                      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"></path>
                    </svg>
                  </div>
                  <span className="font-mondwest text-2xl md:text-3xl pt-1">Email</span>
                </div>
                <span className="font-serif opacity-60 group-hover:opacity-100 block text-lg">abhilov01@gmail.com</span>
              </button>

            </div>
          </ScrollReveal>
        </div>

        {/* View Resume */}
        <ScrollReveal delay={0.4}>
          <a 
            href="https://github.com/abhilov23" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center justify-center gap-3 w-full p-6 bg-theme-brand text-theme-bg rounded-lg hover:bg-theme-brand/90 transition-colors group mt-8"
          >
            <span className="font-mondwest text-2xl md:text-3xl pt-1">View Profile</span>
            <svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" className="w-6 h-6 group-hover:translate-x-1 transition-transform" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
              <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
              <path d="M10 9H8"></path>
              <path d="M16 13H8"></path>
              <path d="M16 17H8"></path>
            </svg>
          </a>
        </ScrollReveal>

      </div>

    </main>
  );
}
