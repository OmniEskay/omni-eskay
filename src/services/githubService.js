import { formatRepoName } from "../utils/formatRepoName";

const GITHUB_USERNAME = "OmniEskay";
const CACHE_KEY = `github-projects:${GITHUB_USERNAME}`;
const CACHE_TTL = 60 * 60 * 1000;
const PAGE_SIZE = 100;
const API_ROOT = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;

let inFlightRequest = null;

function getSessionStorage() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

function readCache() {
  const storage = getSessionStorage();

  if (!storage) {
    return null;
  }

  try {
    const rawCache = storage.getItem(CACHE_KEY);

    if (!rawCache) {
      return null;
    }

    const parsed = JSON.parse(rawCache);

    if (!parsed?.timestamp || !Array.isArray(parsed?.data)) {
      return null;
    }

    if (Date.now() - parsed.timestamp > CACHE_TTL) {
      return null;
    }

    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  const storage = getSessionStorage();

  if (!storage) {
    return;
  }

  try {
    storage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        data,
      })
    );
  } catch {
    // Ignore storage failures and keep the live response.
  }
}

function transformRepo(repo) {
  return {
    id: repo.id,
    slug: repo.name,
    name: formatRepoName(repo.name),
    description: repo.description,
    github: repo.html_url,
    liveUrl: repo.homepage || null,
    tech: Array.isArray(repo.topics) && repo.topics.length
      ? repo.topics
      : repo.language
        ? [repo.language]
        : [],
    fallbackImage: null,
  };
}

async function fetchAllRepos() {
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const repos = [];
  let page = 1;

  while (true) {
    const response = await fetch(`${API_ROOT}?per_page=${PAGE_SIZE}&page=${page}`, {
      headers,
    });

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        throw new Error("GitHub rate limit reached. Please try again later.");
      }

      throw new Error("Unable to load projects from GitHub.");
    }

    const pageRepos = await response.json();

    if (!Array.isArray(pageRepos)) {
      throw new Error("Unexpected GitHub API response.");
    }

    repos.push(...pageRepos);

    if (pageRepos.length < PAGE_SIZE) {
      break;
    }

    page += 1;
  }

  return repos;
}

export async function fetchGithubProjects({ forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cachedProjects = readCache();

    if (cachedProjects) {
      return cachedProjects;
    }
  }

  if (inFlightRequest && !forceRefresh) {
    return inFlightRequest;
  }

  const request = (async () => {
    const repos = await fetchAllRepos();

    const projects = repos
      .filter((repo) => !repo.fork && !repo.archived)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .map(transformRepo);

    writeCache(projects);

    return projects;
  })();

  inFlightRequest = request;

  try {
    return await request;
  } finally {
    if (inFlightRequest === request) {
      inFlightRequest = null;
    }
  }
}
