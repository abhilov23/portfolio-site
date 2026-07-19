'use client';

import { useState, useEffect } from 'react';

export default function StatsDashboard() {
  const [stats, setStats] = useState({
    leetcode: { totalSolved: 149, easySolved: 57, mediumSolved: 85, hardSolved: 7 },
    github: { public_repos: 12, followers: 15, public_gists: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch('/api/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (e) {
        console.error('Failed to load stats:', e);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  // LeetCode percentage calculations (approximate totals for progress bar scale)
  const maxEasy = 200;
  const maxMedium = 300;
  const maxHard = 100;

  const easyPercent = Math.min((stats.leetcode.easySolved / maxEasy) * 100, 100);
  const mediumPercent = Math.min((stats.leetcode.mediumSolved / maxMedium) * 100, 100);
  const hardPercent = Math.min((stats.leetcode.hardSolved / maxHard) * 100, 100);

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-theme-text/3 text-theme-text p-6 rounded-2xl border border-theme-text/12 font-serif">
      
      {/* LeetCode Side */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-baseline border-b border-theme-text/10 pb-3">
          <h3 className="font-mondwest text-2xl md:text-3xl text-theme-brand">LeetCode Stats</h3>
          <span className="font-pixel text-xs opacity-50 text-theme-text">@Abhilov23</span>
        </div>
        
        <div className="space-y-4">
          
          {/* Total Solved badge */}
          <div className="flex items-center justify-between font-mondwest">
            <span className="text-xl opacity-80">Total Problems Solved:</span>
            <span className="text-3xl font-bold text-theme-text tracking-wider animate-pulse">
              {stats.leetcode.totalSolved}
            </span>
          </div>
          
          {/* Easy Bar */}
          <div className="space-y-1 font-mono text-xs">
            <div className="flex justify-between opacity-80">
              <span className="text-emerald-600 font-bold uppercase tracking-wider">Easy</span>
              <span>{stats.leetcode.easySolved} solved</span>
            </div>
            <div className="w-full h-3 bg-theme-text/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-600 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${loading ? 0 : easyPercent}%` }}
              ></div>
            </div>
          </div>
 
          {/* Medium Bar */}
          <div className="space-y-1 font-mono text-xs">
            <div className="flex justify-between opacity-80">
              <span className="text-amber-600 font-bold uppercase tracking-wider">Medium</span>
              <span>{stats.leetcode.mediumSolved} solved</span>
            </div>
            <div className="w-full h-3 bg-theme-text/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-600 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${loading ? 0 : mediumPercent}%` }}
              ></div>
            </div>
          </div>
 
          {/* Hard Bar */}
          <div className="space-y-1 font-mono text-xs">
            <div className="flex justify-between opacity-80">
              <span className="text-rose-600 font-bold uppercase tracking-wider">Hard</span>
              <span>{stats.leetcode.hardSolved} solved</span>
            </div>
            <div className="w-full h-3 bg-theme-text/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-rose-600 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${loading ? 0 : hardPercent}%` }}
              ></div>
            </div>
          </div>
 
        </div>
      </div>
 
      {/* GitHub Side */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-between items-baseline border-b border-theme-text/10 pb-3">
          <h3 className="font-mondwest text-2xl md:text-3xl text-theme-brand">GitHub Stats</h3>
          <span className="font-pixel text-xs opacity-50 text-theme-text">@abhilov23</span>
        </div>
 
        <div className="grid grid-cols-2 gap-4 h-full">
          
          {/* Repo Card */}
          <div className="flex flex-col justify-center items-center p-4 bg-theme-text/5 border border-theme-text/10 rounded-xl hover:bg-theme-text/8 transition-colors duration-300">
            <span className="font-pixel text-4xl text-theme-brand font-bold mb-2">
              {stats.github.public_repos}
            </span>
            <span className="font-serif text-sm opacity-60 text-center">Public Repositories</span>
          </div>
 
          {/* Followers Card */}
          <div className="flex flex-col justify-center items-center p-4 bg-theme-text/5 border border-theme-text/10 rounded-xl hover:bg-theme-text/8 transition-colors duration-300">
            <span className="font-pixel text-4xl text-theme-brand font-bold mb-2">
              {stats.github.followers}
            </span>
            <span className="font-serif text-sm opacity-60 text-center">GitHub Followers</span>
          </div>
 
        </div>
      </div>
 
    </div>
  );
}
