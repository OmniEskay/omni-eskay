const { GITHUB_TOKEN, GITHUB_USERNAME } = require('../config/env');

let cache = { data: null, timestamp: 0 };
const CACHE_TTL = 10 * 60 * 1000;

const fetchGitHubRepos = async () => {
  const now = Date.now();
  if (cache.data && now - cache.timestamp < CACHE_TTL) {
    return cache.data;
  }

  const headers = { 'User-Agent': 'omni-eskay-server' };
  if (GITHUB_TOKEN) {
    headers['Authorization'] = `token ${GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
    { headers }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch GitHub repos');
  }

  const repos = await res.json();

  const filtered = repos
    .filter((r) => !r.private && !r.fork)
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at) - new Date(a.updated_at);
    })
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      stars: r.stargazers_count,
      language: r.language,
      updatedAt: r.updated_at,
      topics: r.topics || [],
    }));

  cache = { data: filtered, timestamp: now };
  return filtered;
};

module.exports = { fetchGitHubRepos };
