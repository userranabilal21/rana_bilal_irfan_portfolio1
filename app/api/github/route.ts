import { NextResponse } from "next/server";
import type { GitHubSnapshot } from "@/lib/github";

/**
 * Read-only GitHub snapshot.
 *
 * Runs server-side so no token is ever shipped to the browser, caches for an
 * hour, and answers a structured failure instead of throwing when GitHub is
 * rate limited or unreachable — the UI has an explicit error state for that.
 *
 * Set GITHUB_TOKEN (a fine-grained, read-only token) to raise the rate limit
 * from 60 to 5,000 requests per hour. Without it the route still works, it just
 * shares the anonymous limit.
 */

const USERNAME = "userranabilal21";

// Fetched per request (with its own 1h cache) so a build-time outage is never
// frozen into the response.
export const dynamic = "force-dynamic";
export const revalidate = 3600;

type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rana-bilal-irfan-portfolio",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const [userResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=12&type=owner`,
        { headers, next: { revalidate: 3600 } },
      ),
    ]);

    if (!userResponse.ok || !reposResponse.ok) {
      const status = userResponse.status === 403 || reposResponse.status === 403;
      return NextResponse.json(
        {
          ok: false,
          code: status ? "rate_limited" : "unavailable",
          message: status
            ? "GitHub's anonymous rate limit is exhausted. Set GITHUB_TOKEN to raise it."
            : "GitHub could not be reached.",
        },
        { status: 503 },
      );
    }

    const user = (await userResponse.json()) as GitHubUser;
    const repos = (await reposResponse.json()) as GitHubRepo[];

    const visible = repos
      .filter((repo) => !repo.fork && !repo.archived)
      .sort(
        (a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      );

    const languageCounts = new Map<string, number>();
    for (const repo of visible) {
      if (!repo.language) continue;
      languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
    }

    const snapshot: GitHubSnapshot = {
      profile: {
        login: user.login,
        name: user.name,
        avatarUrl: user.avatar_url,
        bio: user.bio,
        htmlUrl: user.html_url,
        publicRepos: user.public_repos,
        followers: user.followers,
        createdAt: user.created_at,
      },
      repos: visible.slice(0, 6).map((repo) => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        url: repo.html_url,
        homepage: repo.homepage,
        pushedAt: repo.pushed_at,
      })),
      languages: [...languageCounts.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json({ ok: true, ...snapshot });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "network",
        message: "The GitHub request failed before it could complete.",
      },
      { status: 503 },
    );
  }
}
