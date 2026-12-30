import { useState, useEffect, useCallback, useMemo } from 'react';
import curatedProjects from '../data/projects.json';
import initialFeed from '../data/live-feed.json';

const CACHE_KEY = 'prabhattopi_live_sync_v2';
const CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours
const SKIP = new Set(['prabhattopi', 'prabhattopi.github.io']);

function mapRepoToProject(r) {
  return {
    id: `gh-${r.name.toLowerCase()}`,
    title: r.name.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: r.description || `Fresh ${r.language || 'Software'} build auto-synced directly from GitHub`,
    category: r.homepage ? '3D & Web' : 'AI & Agents',
    hackathon: 'Live GitHub Sync',
    problem: r.description || 'Newly shipped open-source repository detected automatically from @prabhattopi on GitHub.',
    solution: 'Explore the complete source code, architecture, and live commits directly in the GitHub repository.',
    impact: `${r.stargazers_count || 0} stars · ${r.forks_count || 0} forks · Pushed ${r.pushed_at?.slice(0, 10) || ''}`,
    tech: [r.language, ...(r.topics || []).slice(0, 3)].filter(Boolean),
    image: null,
    accent: r.language === 'Python' ? 'amber' : r.language === 'TypeScript' ? 'cyan' : 'indigo',
    github: r.html_url,
    live: r.homepage || null,
    devpost: null,
    featured: false,
    autoSynced: true,
    isNew: Date.now() - new Date(r.pushed_at).getTime() < 21 * 24 * 60 * 60 * 1000,
    pushedAt: r.pushed_at?.slice(0, 10) || '',
    stars: r.stargazers_count || 0,
  };
}

export function useLiveProjects() {
  const [feed, setFeed] = useState(initialFeed);
  const [syncing, setSyncing] = useState(false);
  const [source, setSource] = useState('snapshot');

  const syncFromGitHub = useCallback(async (force = false) => {
    try {
      if (!force) {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.ts < CACHE_TTL && parsed.data) {
            setFeed(parsed.data);
            setSource('cache');
            return;
          }
        }
      }

      setSyncing(true);
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/prabhattopi'),
        fetch('https://api.github.com/users/prabhattopi/repos?per_page=30&sort=pushed'),
      ]);

      if (!userRes.ok || !reposRes.ok) return;
      const user = await userRes.json();
      const repos = await reposRes.json();

      const curatedUrls = new Set(curatedProjects.map((p) => p.github.toLowerCase()));
      const langMap = {};
      const freshAdditions = [];

      for (const r of repos) {
        if (r.fork || SKIP.has(r.name)) continue;
        if (r.language) langMap[r.language] = (langMap[r.language] || 0) + 1;
        if (!curatedUrls.has(r.html_url.toLowerCase()) && freshAdditions.length < 8) {
          freshAdditions.push(mapRepoToProject(r));
        }
      }

      // Preserve rich snapshot metadata for known auto-synced projects when GitHub description is null
      const snapshotByUrl = new Map(
        (initialFeed.recentAdditions || []).map((p) => [p.github.toLowerCase(), p])
      );
      const mergedAdditions = freshAdditions.map((item) => {
        const rich = snapshotByUrl.get(item.github.toLowerCase());
        return rich ? { ...rich, pushedAt: item.pushedAt || rich.pushedAt, stars: item.stars, isNew: item.isNew } : item;
      });

      const nextFeed = {
        syncedAt: new Date().toISOString(),
        profile: {
          publicRepos: user.public_repos ?? initialFeed.profile.publicRepos,
          followers: user.followers ?? initialFeed.profile.followers,
          following: user.following ?? initialFeed.profile.following,
          bio: user.bio || initialFeed.profile.bio,
        },
        languages: Object.entries(langMap).length
          ? Object.entries(langMap)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 5)
              .map(([name, count]) => ({ name, count }))
          : initialFeed.languages,
        leetcode: initialFeed.leetcode,
        recentAdditions: mergedAdditions.length ? mergedAdditions : initialFeed.recentAdditions,
      };

      setFeed(nextFeed);
      setSource('live');
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: nextFeed }));
    } catch {
      // Offline or rate-limited — silently keep baked-in snapshot
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    // Run silently after initial paint so first frame stays 0ms blocked
    const id = window.setTimeout(() => syncFromGitHub(false), 1200);
    return () => window.clearTimeout(id);
  }, [syncFromGitHub]);

  const projects = useMemo(() => {
    const known = new Set(curatedProjects.map((p) => p.github.toLowerCase()));
    const extra = (feed.recentAdditions || []).filter((p) => !known.has(p.github.toLowerCase()));
    return [...curatedProjects, ...extra];
  }, [feed]);

  return {
    projects,
    profile: feed.profile || initialFeed.profile,
    languages: feed.languages || initialFeed.languages,
    leetcode: feed.leetcode || initialFeed.leetcode,
    syncedAt: feed.syncedAt,
    syncing,
    source,
    refresh: () => syncFromGitHub(true),
  };
}
