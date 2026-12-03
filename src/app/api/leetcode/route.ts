import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const revalidate = 3600;

const LEETCODE_USER = 'Manthan_Ilake';

const QUERY = `
  query getUserProfile($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
  }
`;

interface DifficultyCount {
  difficulty: string;
  count: number;
}

export async function GET() {
  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: 'https://leetcode.com',
        Origin: 'https://leetcode.com',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({ query: QUERY, variables: { username: LEETCODE_USER } }),
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          available: false,
          error: `Unable to load LeetCode stats right now (upstream ${res.status}).`,
        },
        {
          status: 502,
          headers: { 'Cache-Control': 'no-store' },
        }
      );
    }

    const json = await res.json();
    const submissions: DifficultyCount[] =
      json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum ?? [];
    const allCounts: DifficultyCount[] = json?.data?.allQuestionsCount ?? [];

    if (!json?.data?.matchedUser || submissions.length === 0) {
      return NextResponse.json(
        {
          available: false,
          error: 'LeetCode profile statistics are currently unavailable.',
        },
        {
          status: 502,
          headers: { 'Cache-Control': 'no-store' },
        }
      );
    }

    const getCount = (arr: DifficultyCount[], diff: string): number | null => {
      const match = arr.find((s) => s.difficulty === diff);
      return typeof match?.count === 'number' ? match.count : null;
    };

    const total = getCount(submissions, 'All');
    const easy = getCount(submissions, 'Easy');
    const medium = getCount(submissions, 'Medium');
    const hard = getCount(submissions, 'Hard');

    if (total === null || easy === null || medium === null || hard === null) {
      return NextResponse.json(
        {
          available: false,
          error: 'Incomplete LeetCode statistics returned by upstream.',
        },
        {
          status: 502,
          headers: { 'Cache-Control': 'no-store' },
        }
      );
    }

    const data = {
      available: true,
      username: LEETCODE_USER,
      total,
      easy,
      medium,
      hard,
      totals: {
        all: getCount(allCounts, 'All'),
        easy: getCount(allCounts, 'Easy'),
        medium: getCount(allCounts, 'Medium'),
        hard: getCount(allCounts, 'Hard'),
      },
    };

    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch {
    return NextResponse.json(
      {
        available: false,
        error: 'LeetCode statistics are temporarily unavailable.',
      },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      }
    );
  }
}
