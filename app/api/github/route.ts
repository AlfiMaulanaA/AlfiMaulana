import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const GITHUB_LOGIN = "AlfiMaulanaA";

const query = `
  query PortfolioGitHub($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      name
      login
      bio
      avatarUrl
      location
      websiteUrl
      url
      repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          name
          description
          primaryLanguage {
            name
          }
          stargazerCount
          forkCount
          url
          updatedAt
        }
      }
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        totalPullRequestReviewContributions
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              color
            }
          }
        }
      }
    }
  }
`;

const CONTRIBUTION_LEVELS = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
] as const;

const LEVEL_COLORS = ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"];

async function fetchPublicFallback(year: number) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Portofolio-Alfi-Maulana",
  };

  const [userRes, reposRes, contribRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_LOGIN}`, { headers, cache: "no-store" }),
    fetch(`https://api.github.com/users/${GITHUB_LOGIN}/repos?sort=updated&per_page=100`, {
      headers,
      cache: "no-store",
    }),
    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_LOGIN}?y=${year}`, {
      cache: "no-store",
    }).catch(() => null),
  ]);

  if (!userRes.ok) {
    return null;
  }

  const user = await userRes.json();
  const repos = reposRes.ok ? await reposRes.json() : [];
  const contribJson = contribRes && contribRes.ok ? await contribRes.json() : null;
  const contribDays = Array.isArray(contribJson?.contributions) ? contribJson.contributions : [];
  const totalContrib =
    typeof contribJson?.total?.[year] === "number"
      ? contribJson.total[year]
      : contribDays.reduce((sum: number, d: any) => sum + (d.count ?? 0), 0);

  return {
    profile: {
      name: user.name ?? GITHUB_LOGIN,
      username: user.login ?? GITHUB_LOGIN,
      bio: user.bio ?? "",
      avatar: user.avatar_url ?? "",
      location: user.location ?? "",
      website: user.blog ?? "",
      url: user.html_url ?? `https://github.com/${GITHUB_LOGIN}`,
    },
    repositories: (Array.isArray(repos) ? repos : []).map((repo: any) => ({
      name: repo.name,
      description: repo.description,
      language: repo.language ?? "Unknown",
      stars: repo.stargazers_count ?? 0,
      forks: repo.forks_count ?? 0,
      url: repo.html_url,
      updatedAt: repo.updated_at,
    })),
    contributions: {
      year,
      total: totalContrib,
      commits: totalContrib,
      pullRequests: 0,
      issues: 0,
      reviews: 0,
      calendar: contribDays.map((day: any) => {
        const lvl = Math.min(4, Math.max(0, Number(day.level) || 0));
        return {
          date: day.date,
          count: day.count ?? 0,
          level: CONTRIBUTION_LEVELS[lvl],
          color: LEVEL_COLORS[lvl],
        };
      }),
    },
  };
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const year = new Date().getFullYear();

  if (token) {
    try {
      const response = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "Portofolio-Alfi-Maulana",
        },
        body: JSON.stringify({
          query,
          variables: {
            login: GITHUB_LOGIN,
            from: `${year}-01-01T00:00:00Z`,
            to: `${year}-12-31T23:59:59Z`,
          },
        }),
        cache: "no-store",
      });

      const payload = await response.json();

      if (response.ok && !payload.errors && payload.data?.user) {
        const user = payload.data.user;
        const collection = user.contributionsCollection;
        const calendar = collection.contributionCalendar;
        const days = calendar.weeks.flatMap((week: any) => week.contributionDays);

        return NextResponse.json({
          profile: {
            name: user.name,
            username: user.login,
            bio: user.bio,
            avatar: user.avatarUrl,
            location: user.location,
            website: user.websiteUrl,
            url: user.url,
          },
          repositories: user.repositories.nodes.map((repo: any) => ({
            name: repo.name,
            description: repo.description,
            language: repo.primaryLanguage?.name ?? "Unknown",
            stars: repo.stargazerCount,
            forks: repo.forkCount,
            url: repo.url,
            updatedAt: repo.updatedAt,
          })),
          contributions: {
            year,
            total: calendar.totalContributions,
            commits: collection.totalCommitContributions,
            pullRequests: collection.totalPullRequestContributions,
            issues: collection.totalIssueContributions,
            reviews: collection.totalPullRequestReviewContributions,
            calendar: days.map((day: any) => ({
              date: day.date,
              count: day.contributionCount,
              level: day.contributionLevel,
              color: day.color,
            })),
          },
        });
      }
    } catch {
      // Fall through to public REST fallback
    }
  }

  const fallback = await fetchPublicFallback(year);
  if (fallback) {
    return NextResponse.json(fallback);
  }

  return NextResponse.json(
    { error: "Failed to fetch GitHub data from both GraphQL and REST APIs" },
    { status: 502 },
  );
}
