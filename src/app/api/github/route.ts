import { NextResponse } from 'next/server';
import { GITHUB_USERNAME } from '@/data/socials';

export const dynamic = 'force-dynamic';

interface PinnedRepoRaw {
  author?: string;
  name?: string;
  description?: string | null;
  language?: string | null;
  languageColor?: string | null;
  stars?: number;
  forks?: number;
}

interface GitHubRepoFallback {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  owner: { login: string };
}

interface PinnedRepo {
  author: string;
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
}

interface JogruberContribution {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: JogruberContribution[];
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  level: 0 | 1 | 2 | 3 | 4;
}

function cleanText(value: string | null | undefined): string {
  if (!value) return '';
  return value.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
}

function groupIntoWeeks(days: JogruberContribution[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of days) {
    const dayOfWeek = new Date(`${day.date}T00:00:00`).getDay();
    if (dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push({
      date: day.date,
      contributionCount: day.count,
      level: day.level,
    });
  }

  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  return weeks;
}

export async function GET() {
  let repos: PinnedRepo[] = [];
  let contribWeeks: ContributionDay[][] = [];
  let totalContributions = 0;

  const [pinnedResult, contribResult] = await Promise.allSettled([
    fetch(`https://pinned.berrysauce.dev/get/${GITHUB_USERNAME}`, {
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    }),
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    }),
  ]);

  if (pinnedResult.status === 'fulfilled' && pinnedResult.value.ok) {
    try {
      const data = (await pinnedResult.value.json()) as PinnedRepoRaw[];
      if (Array.isArray(data)) {
        repos = data
          .filter((repo) => Boolean(repo.name))
          .map((repo) => ({
            author: repo.author || GITHUB_USERNAME,
            name: repo.name || '',
            description: cleanText(repo.description),
            language: repo.language || 'Code',
            languageColor: repo.languageColor || '#4a5d23',
            stars: repo.stars ?? 0,
            forks: repo.forks ?? 0,
          }));
      }
    } catch (error) {
      console.error('Error parsing pinned repos:', error);
    }
  }

  // Fallback to GitHub REST API if pinned proxy fails
  if (repos.length === 0) {
    try {
      const fallbackRes = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`,
        {
          headers: { 'User-Agent': 'NextJS-Portfolio-App' },
          signal: AbortSignal.timeout(6000),
          next: { revalidate: 3600 },
        }
      );
      if (fallbackRes.ok) {
        const fallbackData = (await fallbackRes.json()) as GitHubRepoFallback[];
        if (Array.isArray(fallbackData)) {
          repos = fallbackData.map((repo) => ({
            author: repo.owner?.login || GITHUB_USERNAME,
            name: repo.name,
            description: cleanText(repo.description),
            language: repo.language || 'Code',
            languageColor: '#4a5d23',
            stars: repo.stargazers_count ?? 0,
            forks: repo.forks_count ?? 0,
          }));
        }
      }
    } catch (error) {
      console.error('Error fetching fallback repos:', error);
    }
  }

  if (contribResult.status === 'fulfilled' && contribResult.value.ok) {
    try {
      const data = (await contribResult.value.json()) as JogruberResponse;
      if (Array.isArray(data.contributions)) {
        contribWeeks = groupIntoWeeks(data.contributions);
        totalContributions =
          data.total?.lastYear ??
          data.contributions.reduce((sum, day) => sum + day.count, 0);
      }
    } catch (error) {
      console.error('Error parsing GitHub contributions:', error);
    }
  }

  return NextResponse.json(
    {
      repos,
      contribWeeks,
      totalContributions,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
