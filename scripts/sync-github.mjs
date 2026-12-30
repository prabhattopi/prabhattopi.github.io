/**
 * Auto-sync script for Prabhat Ranjan Singh's portfolio.
 * Pulls fresh public repos from GitHub REST API AND live DSA stats from LeetCode GraphQL API
 * into `src/data/live-feed.json` so GitHub Pages stays permanently up-to-date automatically.
 */
import fs from 'node:fs';
import path from 'node:path';

const GH_USERNAME = 'prabhattopi';
const LC_USERNAME = 'pRAIOEWJRLKSDJFSDJIOFS';
const OUT_FILE = path.resolve('src/data/live-feed.json');
const CURATED_FILE = path.resolve('src/data/projects.json');

const SKIP_REPOS = new Set(['prabhattopi', 'prabhattopi.github.io']);

async function syncGitHub() {
  const headers = {
    'User-Agent': 'prabhattopi-portfolio-sync',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GH_USERNAME}`, { headers }),
    fetch(`https://api.github.com/users/${GH_USERNAME}/repos?per_page=40&sort=pushed`, { headers }),
  ]);
  if (!userRes.ok || !reposRes.ok) return null;

  const user = await userRes.json();
  const repos = await reposRes.json();
  const curated = JSON.parse(fs.readFileSync(CURATED_FILE, 'utf8'));
  const curatedUrls = new Set(curated.map((p) => p.github.toLowerCase()));

  const langCounts = {};
  const recentAdditions = [];

  for (const r of repos) {
    if (r.fork || SKIP_REPOS.has(r.name)) continue;
    if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    if (!curatedUrls.has(r.html_url.toLowerCase()) && recentAdditions.length < 12) {
      recentAdditions.push({
        id: `gh-${r.name.toLowerCase()}`,
        title: r.name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        subtitle: r.description || `Open-source ${r.language || 'Software'} project pushed directly from GitHub`,
        category: r.homepage ? '3D & Web' : 'AI & Agents',
        hackathon: 'Auto-Synced · GitHub',
        problem: r.description || 'Built and shipped directly to GitHub by Prabhat Ranjan Singh.',
        solution: 'Explore the full source code, commit history, and implementation details in the repository.',
        impact: `${r.stargazers_count} stars · ${r.forks_count} forks · Updated ${r.pushed_at?.slice(0, 10)}`,
        tech: [r.language, ...(r.topics || []).slice(0, 3)].filter(Boolean),
        image: null,
        accent: r.language === 'Python' ? 'amber' : 'cyan',
        github: r.html_url,
        live: r.homepage || null,
        devpost: null,
        featured: false,
        autoSynced: true,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at?.slice(0, 10) || '',
      });
    }
  }

  return {
    profile: {
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      bio: user.bio,
    },
    languages: Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count })),
    recentAdditions,
  };
}

async function syncLeetCode() {
  const query = `query userPublicProfile($username: String!) {
    matchedUser(username: $username) {
      profile { ranking }
      submitStatsGlobal {
        acSubmissionNum { difficulty count submissions }
      }
      userCalendar { streak totalActiveDays }
    }
    allQuestionsCount { difficulty count }
  }`;

  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com' },
    body: JSON.stringify({ query, variables: { username: LC_USERNAME } }),
  });
  if (!res.ok) return null;

  const json = await res.json();
  const u = json?.data?.matchedUser;
  const totals = json?.data?.allQuestionsCount || [];
  if (!u) return null;

  const findAc = (d) => u.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === d)?.count ?? 0;
  const findTotal = (d) => totals.find((x) => x.difficulty === d)?.count ?? 1;

  return {
    username: LC_USERNAME,
    ranking: u.profile?.ranking ?? 0,
    totalSolved: findAc('All'),
    totalQuestions: findTotal('All'),
    easySolved: findAc('Easy'),
    easyTotal: findTotal('Easy'),
    mediumSolved: findAc('Medium'),
    mediumTotal: findTotal('Medium'),
    hardSolved: findAc('Hard'),
    hardTotal: findTotal('Hard'),
    streak: u.userCalendar?.streak ?? 0,
    activeDays: u.userCalendar?.totalActiveDays ?? 0,
    submissions: u.submitStatsGlobal?.acSubmissionNum?.find((x) => x.difficulty === 'All')?.submissions ?? 0,
  };
}

async function main() {
  const existing = fs.existsSync(OUT_FILE) ? JSON.parse(fs.readFileSync(OUT_FILE, 'utf8')) : {};
  const [gh, lc] = await Promise.all([
    syncGitHub().catch((e) => { console.warn('GitHub sync warn:', e.message); return null; }),
    syncLeetCode().catch((e) => { console.warn('LeetCode sync warn:', e.message); return null; }),
  ]);

  const payload = {
    syncedAt: new Date().toISOString(),
    profile: gh?.profile || existing.profile,
    languages: gh?.languages?.length ? gh.languages : existing.languages,
    leetcode: lc || existing.leetcode,
    recentAdditions: gh?.recentAdditions?.length ? gh.recentAdditions : existing.recentAdditions || [],
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2));
  console.log(`Synced GitHub (${gh ? 'OK' : 'cached'}) + LeetCode (${lc ? lc.totalSolved + ' solved' : 'cached'}) -> ${OUT_FILE}`);
}

main().catch((err) => console.warn('Sync warning:', err.message));
