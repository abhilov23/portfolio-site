'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import ScrollReveal from './ScrollReveal';
import { GITHUB_USERNAME, SOCIAL_LINKS } from '@/data/socials';

interface PinnedRepo {
  author: string;
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
}

interface ContributionDay {
  date: string;
  contributionCount: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GithubPayload {
  repos: PinnedRepo[];
  contribWeeks: ContributionDay[][];
  totalContributions: number;
}

export default function GithubRealm() {
  const [repos, setRepos] = useState<PinnedRepo[]>([]);
  const [contribWeeks, setContribWeeks] = useState<ContributionDay[][]>([]);
  const [totalContributions, setTotalContributions] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchGithub() {
      try {
        const res = await fetch('/api/github');
        if (!res.ok) throw new Error('Failed to load GitHub data');
        const data = (await res.json()) as GithubPayload;
        if (!active) return;
        setRepos(Array.isArray(data.repos) ? data.repos : []);
        setContribWeeks(Array.isArray(data.contribWeeks) ? data.contribWeeks : []);
        setTotalContributions(data.totalContributions ?? 0);
        setError(false);
      } catch (e) {
        console.error('Error loading GitHub Realm:', e);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void fetchGithub();
    return () => {
      active = false;
    };
  }, [retryKey]);

  const handleRetry = () => {
    setLoading(true);
    setError(false);
    setRetryKey((k) => k + 1);
  };

  const getThemeColor = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-theme-brand/25';
      case 2:
        return 'bg-theme-brand/50';
      case 3:
        return 'bg-theme-brand/75';
      case 4:
        return 'bg-theme-brand';
      default:
        return 'bg-theme-text/6';
    }
  };

  const monthLabels: { weekIdx: number; label: string }[] = [];
  let lastMonth = '';
  contribWeeks.forEach((week, idx) => {
    if (week.length > 0) {
      const m = new Date(`${week[0].date}T00:00:00`).toLocaleString('en-US', {
        month: 'short',
      });
      if (m !== lastMonth) {
        monthLabels.push({ weekIdx: idx, label: m });
        lastMonth = m;
      }
    }
  });

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-theme-text/5 relative overflow-hidden border-t border-theme-text/5">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <ScrollReveal className="w-full mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
            <div className="relative w-32 h-32 md:w-48 md:h-48 animate-float order-1 shrink-0">
              <Image
                src="/cosmos/Github.png"
                alt="GitHub"
                fill
                sizes="(max-width: 768px) 128px, 192px"
                className="object-contain rounded-2xl"
              />
            </div>
            <div className="flex-1 order-2 text-center md:text-right">
              <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-text">
                GitHub <span className="text-theme-brand">Realm</span>
              </h2>
              <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl mx-auto md:mx-0 md:ml-auto">
                A glimpse into my open-source contributions and pinned projects.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Contributions Grid */}
        <ScrollReveal className="w-full bg-theme-bg border border-theme-text/10 rounded-3xl p-6 md:p-8 mb-12 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-4 border-b border-theme-text/10">
            <h3 className="font-mondwest text-3xl text-theme-text">Contributions</h3>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-serif italic text-theme-brand hover:text-theme-text transition-colors mt-4 md:mt-0"
            >
              @{GITHUB_USERNAME}
              <svg
                stroke="currentColor"
                fill="none"
                strokeWidth="2"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform w-4 h-4"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          </div>

          {loading ? (
            <div className="py-12 text-center opacity-60 font-serif italic text-xl flex items-center justify-center">
              <span className="animate-pulse">Loading contributions calendar...</span>
            </div>
          ) : error || contribWeeks.length === 0 ? (
            <div className="py-10 text-center font-serif italic text-theme-text/65 space-y-3">
              <p>Contributions calendar is temporarily unavailable.</p>
              <button
                type="button"
                onClick={handleRetry}
                className="px-4 py-1.5 rounded-full border border-theme-brand/30 text-theme-brand font-pixel text-[11px] uppercase tracking-wider hover:bg-theme-brand hover:text-theme-bg transition-colors cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : (
            <>
              <div className="w-full overflow-x-auto pb-2 scrollbar-minimal flex md:justify-center">
                <div className="flex flex-col min-w-max p-1 mx-auto select-none">
                  {/* Month Labels Header */}
                  <div className="relative h-5 w-full mb-2">
                    {monthLabels.map((item, index) => (
                      <span
                        key={`${item.label}-${index}`}
                        className="absolute text-[11px] font-serif opacity-60"
                        style={{ left: `${item.weekIdx * 18}px` }}
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>

                  {/* Weeks Grid */}
                  <div className="flex gap-[4px]">
                    {contribWeeks.map((week, weekIdx) => (
                      <div key={weekIdx} className="flex flex-col gap-[4px]">
                        {week.map((day) => (
                          <div
                            key={day.date}
                            className={`w-[14px] h-[14px] rounded-[2px] ${getThemeColor(day.level)} transition-transform hover:scale-110 duration-200`}
                            title={`${day.contributionCount} contribution${day.contributionCount === 1 ? '' : 's'} on ${day.date}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Info & Legend Row */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 text-xs font-serif opacity-75 px-1 select-none">
                <span>
                  {totalContributions.toLocaleString()} contributions in the last year
                </span>
                <div className="flex items-center gap-2">
                  <span>Less</span>
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-theme-text/6" />
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-theme-brand/25" />
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-theme-brand/50" />
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-theme-brand/75" />
                  <div className="w-[10px] h-[10px] rounded-[2px] bg-theme-brand" />
                  <span>More</span>
                </div>
              </div>
            </>
          )}
        </ScrollReveal>

        {/* Pinned Repositories Grid */}
        <div className="w-full flex flex-col gap-10">
          <ScrollReveal>
            <p className="font-pixel text-xs uppercase tracking-widest opacity-60 text-center md:text-left">
              Pinned Repositories
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[180px]">
            {loading ? (
              <div className="col-span-full py-12 text-center opacity-60 font-serif italic text-xl flex items-center justify-center">
                <span className="animate-pulse">Fetching from GitHub...</span>
              </div>
            ) : repos.length > 0 ? (
              repos.map((repo, idx) => (
                <ScrollReveal key={repo.name} delay={0.05 * idx}>
                  <a
                    href={`https://github.com/${repo.author}/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col h-full bg-theme-bg border border-theme-text/10 p-6 rounded-2xl hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-theme-brand w-5 h-5"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </div>

                    <h4 className="font-mondwest text-2xl text-theme-text mb-3 truncate pr-8 group-hover:text-theme-brand transition-colors">
                      {repo.name.replace(/-/g, ' ')}
                    </h4>

                    <p className="font-raleway text-sm opacity-75 grow line-clamp-3 mb-6 text-theme-text/80">
                      {repo.description || 'Explore source code and documentation on GitHub.'}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-theme-text/10 font-sans text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: repo.languageColor }}
                        />
                        <span className="opacity-80 font-pixel tracking-wide">
                          {repo.language}
                        </span>
                      </div>

                      <div className="flex gap-4 opacity-70">
                        {repo.stars > 0 && (
                          <span className="flex items-center gap-1">
                            <svg
                              stroke="currentColor"
                              fill="currentColor"
                              strokeWidth="0"
                              viewBox="0 0 576 512"
                              className="w-3.5 h-3.5 text-amber-500"
                            >
                              <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
                            </svg>
                            {repo.stars}
                          </span>
                        )}
                        {repo.forks > 0 && (
                          <span className="flex items-center gap-1">
                            <svg
                              stroke="currentColor"
                              fill="currentColor"
                              strokeWidth="0"
                              viewBox="0 0 448 512"
                              className="w-3.5 h-3.5 opacity-70"
                            >
                              <path d="M80 104a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm80-24c0 32.8-19.7 61-48 73.3l0 87.8c18.8-10.9 40.7-17.1 64-17.1l96 0c35.3 0 64-28.7 64-64l0-6.7C307.7 141 288 112.8 288 80c0-44.2 35.8-80 80-80s80 35.8 80 80c0 32.8-19.7 61-48 73.3l0 6.7c0 70.7-57.3 128-128 128l-96 0c-35.3 0-64 28.7-64 64l0 6.7c28.3 12.3 48 40.5 48 73.3c0 44.2-35.8 80-80 80s-80-35.8-80-80c0-32.8 19.7-61 48-73.3l0-6.7 0-198.7C19.7 141 0 112.8 0 80C0 35.8 35.8 0 80 0s80 35.8 80 80zm232 0a24 24 0 1 0 -48 0 24 24 0 1 0 48 0zM80 456a24 24 0 1 0 0-48 24 24 0 1 0 0 48z" />
                            </svg>
                            {repo.forks}
                          </span>
                        )}
                      </div>
                    </div>
                  </a>
                </ScrollReveal>
              ))
            ) : (
              <div className="col-span-full py-12 text-center opacity-60 font-serif italic text-xl flex items-center justify-center">
                Could not fetch pinned repositories at this time.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
