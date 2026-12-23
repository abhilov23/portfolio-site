'use client';

import { useState } from 'react';
import {
  CONTACT_EMAIL,
  GITHUB_USERNAME,
  RESUME_REQUEST_MAILTO,
  RESUME_URL,
  SOCIAL_LINKS,
} from '@/data/socials';

interface QuickContactProps {
  showExtended?: boolean;
}

export default function QuickContact({ showExtended = false }: QuickContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const rows = [
    {
      label: 'GitHub',
      handle: `@${GITHUB_USERNAME}`,
      href: SOCIAL_LINKS.github,
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      handle: '/in/abhilov-gupta',
      href: SOCIAL_LINKS.linkedin,
      icon: (
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      label: 'X (Twitter)',
      handle: SOCIAL_LINKS.twitterHandle,
      href: SOCIAL_LINKS.twitter,
      icon: (
        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" className="w-5 h-5">
          <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
        </svg>
      ),
    },
    {
      label: 'Medium',
      handle: '@abhilov',
      href: SOCIAL_LINKS.medium,
      icon: (
        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" className="w-5 h-5">
          <path d="M0 32v448h448V32H0zm372.2 106.1l-24 23c-2.1 1.6-3.1 4.2-2.7 6.7v169.3c-.4 2.5.6 5.1 2.7 6.7l23.5 23v5.1h-117V367l24.3-23.6c2.4-2.4 2.4-3.1 2.4-6.7V199.8l-69 175.5h-8.3l-81-175.5v115.6c-.7 4.4 1.2 8.8 4.9 11.2l30.9 37.5v5.1h-102v-5.1l30.9-37.5c3.6-2.4 5.4-6.8 4.7-11.2V171.1c.5-3.6-1-7.2-3.8-9.3l-27-32.6v-5.1h77.8l63.5 139.3 56-139.3h76.8v5.1z" />
        </svg>
      ),
    },
    ...(showExtended
      ? [
          {
            label: 'TryHackMe',
            handle: '@adam45',
            href: SOCIAL_LINKS.tryhackme,
            icon: (
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            ),
          },
          {
            label: 'LeetCode',
            handle: '@Abhilov23',
            href: SOCIAL_LINKS.leetcode,
            icon: (
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            ),
          },
        ]
      : []),
  ];

  const resumeHref = RESUME_URL ?? RESUME_REQUEST_MAILTO;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-3">
        {rows.map((row) => (
          <a
            key={row.label}
            href={row.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 group hover:bg-theme-brand/6 border border-transparent hover:border-theme-brand/15 p-3.5 sm:p-4 rounded-xl transition-all w-full"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                {row.icon}
              </div>
              <span className="font-mondwest text-2xl md:text-3xl pt-0.5 text-theme-text group-hover:text-theme-brand transition-colors">
                {row.label}
              </span>
            </div>
            <span className="font-serif opacity-65 group-hover:opacity-100 text-base sm:text-lg text-theme-text truncate">
              {row.handle}
            </span>
          </a>
        ))}

        {/* Copy Email Button with Inline Feedback (hrsht.me style) */}
        <button
          type="button"
          onClick={() => void handleCopyEmail()}
          className={`flex items-center justify-between gap-4 group cursor-pointer p-3.5 sm:p-4 rounded-xl transition-all w-full border ${
            copied
              ? 'border-amber-500/60 bg-amber-500/10'
              : 'border-transparent hover:border-theme-brand/15 hover:bg-theme-brand/6'
          }`}
          aria-label="Copy Email"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div
              className={`w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                copied
                  ? 'border-amber-600 bg-amber-600 text-white'
                  : 'border-theme-brand/20 text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg'
              }`}
            >
              {copied ? (
                <svg stroke="currentColor" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
                </svg>
              )}
            </div>
            <span className="font-mondwest text-2xl md:text-3xl pt-0.5 text-theme-text group-hover:text-theme-brand transition-colors">
              {copied ? 'Email Copied!' : 'Email'}
            </span>
          </div>
          <span className="font-serif opacity-65 group-hover:opacity-100 text-base sm:text-lg text-theme-text truncate">
            {CONTACT_EMAIL}
          </span>
        </button>
      </div>

      {/* Resume Button */}
      <a
        href={resumeHref}
        target={RESUME_URL ? '_blank' : undefined}
        rel={RESUME_URL ? 'noopener noreferrer' : undefined}
        className="flex items-center justify-center gap-3 w-full p-5 sm:p-6 bg-theme-brand text-theme-bg rounded-xl hover:bg-theme-brand/90 transition-colors group shadow-sm"
      >
        <span className="font-mondwest text-2xl md:text-3xl pt-0.5">
          {RESUME_URL ? 'Download Resume' : 'Request Resume'}
        </span>
        <svg
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          viewBox="0 0 24 24"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6 group-hover:translate-y-0.5 transition-transform"
        >
          {RESUME_URL ? (
            <>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </>
          ) : (
            <>
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </>
          )}
        </svg>
      </a>
    </div>
  );
}
