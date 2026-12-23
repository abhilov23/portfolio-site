import { NextResponse } from 'next/server';
import { DEFAULT_STATS, GITHUB_USERNAME, LEETCODE_USERNAME } from '@/data/socials';

export const dynamic = 'force-dynamic';

interface LeetCodeCountEntry {
  difficulty: string;
  count: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    allQuestionsCount?: LeetCodeCountEntry[];
    matchedUser?: {
      submitStats?: {
        acSubmissionNum?: LeetCodeCountEntry[];
      };
    };
  };
}

interface GitHubUserResponse {
  public_repos?: number;
  followers?: number;
  public_gists?: number;
}

export async function GET() {
  let leetcode = { ...DEFAULT_STATS.leetcode };
  let github = { ...DEFAULT_STATS.github };
  let live = { leetcode: false, github: false };

  const query = `
    query userProblemsSolved($username: String!) {
      allQuestionsCount {
        difficulty
        count
      }
      matchedUser(username: $username) {
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const [leetcodeResult, githubResult] = await Promise.allSettled([
    fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; NextJS-Portfolio/1.0)',
      },
      body: JSON.stringify({
        query,
        variables: { username: LEETCODE_USERNAME },
      }),
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    }),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: {
        'User-Agent': 'NextJS-Portfolio-App',
      },
      signal: AbortSignal.timeout(6000),
      next: { revalidate: 3600 },
    }),
  ]);

  if (leetcodeResult.status === 'fulfilled' && leetcodeResult.value.ok) {
    try {
      const result = (await leetcodeResult.value.json()) as LeetCodeGraphQLResponse;
      const acSubmissionNum = result.data?.matchedUser?.submitStats?.acSubmissionNum;
      const allCounts = result.data?.allQuestionsCount;

      if (Array.isArray(acSubmissionNum)) {
        const findCount = (list: LeetCodeCountEntry[] | undefined, diff: string, fallback: number) =>
          list?.find((entry) => entry.difficulty === diff)?.count ?? fallback;

        leetcode = {
          totalSolved: findCount(acSubmissionNum, 'All', leetcode.totalSolved),
          easySolved: findCount(acSubmissionNum, 'Easy', leetcode.easySolved),
          mediumSolved: findCount(acSubmissionNum, 'Medium', leetcode.mediumSolved),
          hardSolved: findCount(acSubmissionNum, 'Hard', leetcode.hardSolved),
          easyTotal: findCount(allCounts, 'Easy', leetcode.easyTotal),
          mediumTotal: findCount(allCounts, 'Medium', leetcode.mediumTotal),
          hardTotal: findCount(allCounts, 'Hard', leetcode.hardTotal),
        };
        live = { ...live, leetcode: true };
      }
    } catch (error) {
      console.error('Error parsing LeetCode stats:', error);
    }
  }

  if (githubResult.status === 'fulfilled' && githubResult.value.ok) {
    try {
      const data = (await githubResult.value.json()) as GitHubUserResponse;
      github = {
        public_repos: data.public_repos ?? github.public_repos,
        followers: data.followers ?? github.followers,
        public_gists: data.public_gists ?? github.public_gists,
      };
      live = { ...live, github: true };
    } catch (error) {
      console.error('Error parsing GitHub stats:', error);
    }
  }

  return NextResponse.json(
    { leetcode, github, live },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
