import { useEffect, useState } from "react";

import type { Project } from "../types";

import { loadGitHubProjects } from "../services/githubProjects";

interface ProjectsState {
  projects: Project[];
  featuredProjects: Project[];
  isLoading: boolean;
  error: string | null;
}

const normalizeGitHubUsername = (value: string) => {
  const trimmed = value.trim();

  if (!trimmed) return "";

  try {
    if (
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://")
    ) {
      const url = new URL(trimmed);
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }
  } catch {
    return trimmed.replace(/^@/, "");
  }

  return trimmed.replace(/^@/, "");
};

export function useProjects(): ProjectsState {
  const [projects, setProjects] = useState<Project[]>([]);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      const username = normalizeGitHubUsername(
        import.meta.env.VITE_GITHUB_USERNAME || ""
      );

      if (!username) {
        setError("GitHub username not configured.");
        setIsLoading(false);
        return;
      }

      try {
        const data = await loadGitHubProjects({
          username,
        });

        if (!active) return;

        setProjects(data);

        setFeaturedProjects(
          data.filter((project) => project.featured)
        );

        setError(null);
      } catch {
        if (!active) return;

        setProjects([]);
        setFeaturedProjects([]);
        setError("Unable to load projects.");
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadProjects();

    return () => {
      active = false;
    };
  }, []);

  return {
    projects,
    featuredProjects,
    isLoading,
    error,
  };
}