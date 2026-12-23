'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'Life', desktopLabel: 'The Life', path: '/' },
  { label: 'Build', desktopLabel: 'The Build', path: '/projects' },
  { label: 'Work', desktopLabel: 'The Work', path: '/work-summary' },
  { label: 'Notes', desktopLabel: 'The Notes', path: '/notes' },
  { label: 'Info', desktopLabel: 'The Info', path: '/contact' },
];

export default function MusicNav() {
  const pathname = usePathname();
  const [isPlaying, setIsPlaying] = useState(false);

  const windAudioRef = useRef<HTMLAudioElement | null>(null);
  const birdsAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const wind = new Audio('/sounds/desert-wind.mp3');
    wind.loop = true;
    wind.volume = 0.4;
    wind.preload = 'none';

    const birds = new Audio('/sounds/birds-forest.mp3');
    birds.loop = true;
    birds.volume = 0.43;
    birds.preload = 'none';

    windAudioRef.current = wind;
    birdsAudioRef.current = birds;

    return () => {
      wind.pause();
      birds.pause();
      windAudioRef.current = null;
      birdsAudioRef.current = null;
    };
  }, []);

  const toggleMusic = async () => {
    const wind = windAudioRef.current;
    const birds = birdsAudioRef.current;

    if (!wind || !birds) return;

    if (isPlaying) {
      wind.pause();
      birds.pause();
      setIsPlaying(false);
    } else {
      const results = await Promise.allSettled([wind.play(), birds.play()]);
      const anyPlayed = results.some((r) => r.status === 'fulfilled');
      if (anyPlayed) {
        setIsPlaying(true);
      } else {
        console.warn('Ambient audio playback was blocked or failed.');
      }
    }
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  const isLabActive = pathname?.startsWith('/lab') ?? false;

  return (
    <div className="fixed font-serif tracking-[0.02em] bottom-0 left-0 right-0 z-50 flex justify-center p-2.5 sm:p-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center bg-theme-bg/92 backdrop-blur-lg border border-theme-brand/20 px-1 py-1 rounded-xl shadow-[0_4px_32px_0px_rgba(74,93,35,0.25),0_1px_4px_-1px_rgba(0,0,0,0.1)] max-w-full overflow-x-auto"
      >
        <div className="relative flex items-center gap-0.5 sm:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.path === '/'
                ? pathname === '/'
                : pathname?.startsWith(link.path) ?? false;

            return (
              <Link
                key={link.path}
                className="relative z-10 px-1.5 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap text-theme-brand"
                href={link.path}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive ? (
                  <span className="text-theme-bg bg-theme-brand px-2 py-0.5 rounded block">
                    <span className="sm:hidden">{link.label}</span>
                    <span className="hidden sm:inline">{link.desktopLabel}</span>
                  </span>
                ) : (
                  <span className="relative hover:opacity-75 transition-opacity block px-1.5 sm:px-2 py-0.5">
                    <span className="sm:hidden">{link.label}</span>
                    <span className="hidden sm:inline">{link.desktopLabel}</span>
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="w-px h-5 bg-theme-brand/20 mx-1 sm:mx-1.5 shrink-0" />

        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open command palette (Ctrl+K)"
          title="Quick jump (Ctrl+K / ⌘K)"
          className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-theme-brand hover:bg-theme-brand/15 transition-all hover:scale-95 active:scale-90 cursor-pointer"
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5 pointer-events-none"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        <Link
          href="/lab"
          aria-label="Open Interactive Terminal Lab"
          aria-current={isLabActive ? 'page' : undefined}
          title="Interactive Terminal Lab"
          className={`w-8 h-8 shrink-0 flex items-center justify-center rounded-lg transition-all hover:scale-95 active:scale-90 ${
            isLabActive
              ? 'bg-theme-brand text-theme-bg'
              : 'text-theme-brand hover:bg-theme-brand/15'
          }`}
        >
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 pointer-events-none"
          >
            <polyline points="4 17 10 11 4 5" />
            <line x1="12" y1="19" x2="20" y2="19" />
          </svg>
        </Link>

        <button
          type="button"
          onClick={() => void toggleMusic()}
          className="w-8 h-8 shrink-0 flex items-center justify-center rounded-lg text-theme-brand hover:bg-theme-brand hover:text-theme-bg transition-all hover:scale-95 active:scale-90 cursor-pointer"
          aria-label={isPlaying ? 'Stop ambient sounds' : 'Play forest breeze & birds ambient sound'}
          title={isPlaying ? 'Stop ambient sounds' : 'Forest breeze & birds sound'}
        >
          {isPlaying ? (
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 24 24"
              className="w-4 h-4 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
            </svg>
          ) : (
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 24 24"
              className="w-4 h-4 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          )}
        </button>
      </nav>
    </div>
  );
}
