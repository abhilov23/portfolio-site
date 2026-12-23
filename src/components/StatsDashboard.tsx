'use client';

import { useState, useEffect } from 'react';
import {
  DEFAULT_STATS,
  GITHUB_USERNAME,
  LEETCODE_USERNAME,
  SOCIAL_LINKS,
  TRYHACKME_USERNAME,
} from '@/data/socials';

interface StatsPayload {
  leetcode: typeof DEFAULT_STATS.leetcode;
  github: typeof DEFAULT_STATS.github;
  live?: { leetcode: boolean; github: boolean };
}

export default function StatsDashboard() {
  const [stats, setStats] = useState<StatsPayload>({
    leetcode: DEFAULT_STATS.leetcode,
    github: DEFAULT_STATS.github,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      try {
        const res = await fetch('/api/stats');
        if (res.ok && active) {
          const data = (await res.json()) as StatsPayload;
          setStats({
            leetcode: { ...DEFAULT_STATS.leetcode, ...data.leetcode },
            github: { ...DEFAULT_STATS.github, ...data.github },
            live: data.live,
          });
        }
      } catch (error) {
        console.error('Failed to load stats:', error);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const easyPercent = Math.min(
    (stats.leetcode.easySolved / Math.max(stats.leetcode.easyTotal, 1)) * 100,
    100
  );
  const mediumPercent = Math.min(
    (stats.leetcode.mediumSolved / Math.max(stats.leetcode.mediumTotal, 1)) * 100,
    100
  );
  const hardPercent = Math.min(
    (stats.leetcode.hardSolved / Math.max(stats.leetcode.hardTotal, 1)) * 100,
    100
  );

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-theme-text/3 text-theme-text p-6 md:p-8 rounded-2xl border border-theme-text/12 font-serif">
      {/* LeetCode Side */}
      <div className="flex flex-col gap-5">
        <div className="flex justify-between items-baseline border-b border-theme-text/10 pb-3">
          <h3 className="font-mondwest text-2xl md:text-3xl text-theme-brand">LeetCode Stats</h3>
          <a
            href={SOCIAL_LINKS.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="font-pixel text-xs opacity-60 hover:opacity-100 hover:text-theme-brand transition-colors"
          >
            @{LEETCODE_USERNAME} ↗
          </a>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between font-mondwest">
            <span className="text-xl opacity-80">Total Problems Solved:</span>
            <span
              className={`text-3xl font-bold text-theme-text tracking-wider tabular-nums ${
                loading ? 'animate-pulse opacity-60' : ''
              }`}
            >
              {stats.leetcode.totalSolved}
            </span>
          </div>

          <ProgressRow
            label="Easy"
            colorClass="bg-emerald-600"
            textClass="text-emerald-700"
            solved={stats.leetcode.easySolved}
            total={stats.leetcode.easyTotal}
            percent={loading ? 0 : easyPercent}
          />
          <ProgressRow
            label="Medium"
            colorClass="bg-amber-600"
            textClass="text-amber-700"
            solved={stats.leetcode.mediumSolved}
            total={stats.leetcode.mediumTotal}
            percent={loading ? 0 : mediumPercent}
          />
          <ProgressRow
            label="Hard"
            colorClass="bg-rose-600"
            textClass="text-rose-700"
            solved={stats.leetcode.hardSolved}
            total={stats.leetcode.hardTotal}
            percent={loading ? 0 : hardPercent}
          />
        </div>
      </div>

      {/* GitHub & Security Side */}
      <div className="flex flex-col gap-5">
        <div className="flex justify-between items-baseline border-b border-theme-text/10 pb-3">
          <h3 className="font-mondwest text-2xl md:text-3xl text-theme-brand">Developer Stats</h3>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-pixel text-xs opacity-60 hover:opacity-100 hover:text-theme-brand transition-colors"
          >
            @{GITHUB_USERNAME} ↗
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 flex-1">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-center items-center p-4 bg-theme-text/5 border border-theme-text/10 rounded-xl hover:bg-theme-text/8 hover:border-theme-brand/30 transition-all duration-300"
          >
            <span className="font-pixel text-3xl sm:text-4xl text-theme-brand font-bold mb-1 tabular-nums">
              {stats.github.public_repos}
            </span>
            <span className="font-serif text-sm opacity-65 text-center">Public Repositories</span>
          </a>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-center items-center p-4 bg-theme-text/5 border border-theme-text/10 rounded-xl hover:bg-theme-text/8 hover:border-theme-brand/30 transition-all duration-300"
          >
            <span className="font-pixel text-3xl sm:text-4xl text-theme-brand font-bold mb-1 tabular-nums">
              {stats.github.followers}
            </span>
            <span className="font-serif text-sm opacity-65 text-center">GitHub Followers</span>
          </a>

          <a
            href={SOCIAL_LINKS.tryhackme}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 flex items-center justify-between px-4 py-3 bg-theme-brand/6 border border-theme-brand/20 rounded-xl hover:bg-theme-brand/12 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span className="font-pixel text-[11px] uppercase tracking-wider text-theme-brand">
                TryHackMe Lab Profile
              </span>
            </div>
            <span className="font-mono text-xs text-theme-text/75">
              @{TRYHACKME_USERNAME} ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

function ProgressRow({
  label,
  colorClass,
  textClass,
  solved,
  total,
  percent,
}: {
  label: string;
  colorClass: string;
  textClass: string;
  solved: number;
  total: number;
  percent: number;
}) {
  return (
    <div className="space-y-1 font-mono text-xs">
      <div className="flex justify-between opacity-85">
        <span className={`${textClass} font-bold uppercase tracking-wider`}>{label}</span>
        <span className="tabular-nums">
          {solved} / {total}
        </span>
      </div>
      <div className="w-full h-2.5 bg-theme-text/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorClass} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${Math.max(percent, solved > 0 ? 2 : 0)}%` }}
        />
      </div>
    </div>
  );
}
