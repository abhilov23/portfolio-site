'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function MusicNav() {
  const pathname = usePathname();
  const [isPlaying, setIsPlaying] = useState(false);

  const windAudioRef = useRef<HTMLAudioElement | null>(null);
  const birdsAudioRef = useRef<HTMLAudioElement | null>(null);

  const navLinks = [
    { label: 'The Life', path: '/' },
    { label: 'The Build', path: '/projects' },
    { label: 'The Work', path: '/work-summary' },
    { label: 'The Notes', path: '/notes' },
    { label: 'The Info', path: '/contact' },
  ];

  useEffect(() => {
    // Lazy initialize HTML5 Audio elements
    const wind = new Audio('/sounds/desert-wind.mp3');
    wind.loop = true;
    wind.volume = 0.4;

    const birds = new Audio('/sounds/birds-forest.mp3');
    birds.loop = true;
    birds.volume = 0.43;

    windAudioRef.current = wind;
    birdsAudioRef.current = birds;

    return () => {
      wind.pause();
      birds.pause();
      windAudioRef.current = null;
      birdsAudioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    const wind = windAudioRef.current;
    const birds = birdsAudioRef.current;

    if (!wind || !birds) return;

    if (isPlaying) {
      wind.pause();
      birds.pause();
      setIsPlaying(false);
    } else {
      wind.play().catch(err => console.warn('Audio play error:', err));
      birds.play().catch(err => console.warn('Audio play error:', err));
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed font-serif tracking-[0.02em] bottom-0 left-0 right-0 z-50 flex justify-center p-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center bg-theme-bg/90 backdrop-blur-lg border border-theme-brand/20 px-1 py-1 rounded-xl shadow-[0_4px_32px_0px_rgba(74,93,35,0.25),0_1px_4px_-1px_rgba(0,0,0,0.1)]">
        <div className="relative flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = link.path === '/'
              ? pathname === '/'
              : pathname.startsWith(link.path);

            return (
              <Link
                key={link.path}
                className="relative z-10 px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap text-theme-brand"
                href={link.path}
              >
                {isActive ? (
                  <span className="text-theme-bg bg-theme-brand px-2 py-0.5 rounded block">
                    {link.label}
                  </span>
                ) : (
                  <span className="relative hover:opacity-80 transition-opacity block px-2 py-0.5">
                    {link.label}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="w-px h-5 bg-theme-brand/20 mx-1.5"></div>

        <button
          onClick={toggleMusic}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-theme-brand hover:bg-theme-brand hover:text-theme-bg transition-all hover:scale-90 active:scale-75 cursor-pointer"
          aria-label={isPlaying ? 'Stop ambient sounds' : 'Play forest breeze & birds ambient sound'}
          title={isPlaying ? 'Stop ambient sounds' : '🍃 Forest breeze & birds sound'}
        >
          {isPlaying ? (
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24"
              className="w-4 h-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
            </svg>
          ) : (
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24"
              className="w-4 h-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
          )}
        </button>
      </nav>
    </div>
  );
}
