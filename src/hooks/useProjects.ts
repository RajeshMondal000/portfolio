import { useEffect, useState } from "react";

import type { Project } from "../types";
import { loadGitHubProjects } from "../services/githubProjects";

interface ProjectsState {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
}

const normalizeGitHubUsername = (value: string) => {
  const trimmed = value.trim();

  if (!trimmed) return "";

  try {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      const url = new URL(trimmed);
      const segments = url.pathname.split("/").filter(Boolean);

      return segments[0] || "";
    }
  } catch {
    return trimmed.replace(/^@/, "");
  }

  return trimmed.replace(/^@/, "");
};

export function useProjects(): ProjectsState {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadProjects = async () => {
      const username = normalizeGitHubUsername(import.meta.env.VITE_GITHUB_USERNAME || "");
      const topic = import.meta.env.VITE_GITHUB_PROJECT_TOPIC?.trim() || "";
      const limit = Number(import.meta.env.VITE_GITHUB_PROJECT_LIMIT || 6) || 6;

      if (!username) {
        if (isActive) {
          setError("Set VITE_GITHUB_USERNAME to load projects from GitHub.");
          setIsLoading(false);
        }

        return;
      }

      try {
        const githubProjects = await loadGitHubProjects({ username, topic, limit });

        if (!isActive) return;

        if (githubProjects.length > 0) {
          setProjects(githubProjects);
          setError(null);
        } else {
          setProjects([]);
          setError(topic ? "No GitHub repositories matched the configured portfolio topic." : "No public GitHub repositories were found for this account.");
        }
      } catch {
        if (!isActive) return;

        setProjects([]);
        setError("Unable to load projects from GitHub right now.");
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadProjects();

    return () => {
      isActive = false;
    };
  }, []);

  return { projects, isLoading, error };
}