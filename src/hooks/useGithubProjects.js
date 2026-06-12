import { useEffect, useState } from "react";
import { fetchGithubProjects } from "../services/githubService";

const DEFAULT_ERROR = "Unable to load projects right now.";

export function useGithubProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  useEffect(() => {
    let isActive = true;

    const loadProjects = async () => {
      setLoading(true);
      setError(null);

      try {
        const nextProjects = await fetchGithubProjects({
          forceRefresh: refreshIndex > 0,
        });

        if (isActive) {
          setProjects(nextProjects);
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : DEFAULT_ERROR);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadProjects();

    return () => {
      isActive = false;
    };
  }, [refreshIndex]);

  const refetch = () => {
    setRefreshIndex((current) => current + 1);
  };

  return { projects, loading, error, refetch };
}
