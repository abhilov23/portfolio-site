import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  // Actual default fallbacks for Abhilov23
  let leetcode = {
    totalSolved: 149,
    easySolved: 57,
    mediumSolved: 85,
    hardSolved: 7,
  };

  let github = {
    public_repos: 12,
    followers: 15,
    public_gists: 0,
  };

  try {
    // 1. Fetch live LeetCode stats using official GraphQL endpoint
    const query = `
      query userProblemsSolved($username: String!) {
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
    const leetcodeRes = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) NextJS-Portfolio'
      },
      body: JSON.stringify({
        query,
        variables: { username: "Abhilov23" }
      }),
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (leetcodeRes.ok) {
      const result = await leetcodeRes.json();
      const acSubmissionNum = result?.data?.matchedUser?.submitStats?.acSubmissionNum;
      if (Array.isArray(acSubmissionNum)) {
        const all = acSubmissionNum.find((x: any) => x.difficulty === 'All')?.count ?? 149;
        const easy = acSubmissionNum.find((x: any) => x.difficulty === 'Easy')?.count ?? 57;
        const medium = acSubmissionNum.find((x: any) => x.difficulty === 'Medium')?.count ?? 85;
        const hard = acSubmissionNum.find((x: any) => x.difficulty === 'Hard')?.count ?? 7;
        
        leetcode = {
          totalSolved: all,
          easySolved: easy,
          mediumSolved: medium,
          hardSolved: hard
        };
      }
    }
  } catch (error) {
    console.error('Error fetching LeetCode stats:', error);
  }

  try {
    // 2. Fetch GitHub stats
    const githubRes = await fetch('https://api.github.com/users/abhilov23', {
      headers: {
        'User-Agent': 'NextJS-Portfolio-App'
      },
      next: { revalidate: 3600 }
    });
    if (githubRes.ok) {
      const data = await githubRes.json();
      if (data) {
        github = {
          public_repos: data.public_repos ?? 12,
          followers: data.followers ?? 15,
          public_gists: data.public_gists ?? 0,
        };
      }
    }
  } catch (error) {
    console.error('Error fetching GitHub stats:', error);
  }

  return NextResponse.json({ leetcode, github });
}
