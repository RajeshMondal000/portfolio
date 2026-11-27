import type { Project } from "../types";

import { Projects } from "../data/projects";

interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  archived: boolean;
  fork: boolean;
  stargazers_count?: number;
}

const githubHeaders = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

const normalize = (value: string) =>
  value.trim().toLowerCase();

const fetchRepositories = async (username: string) => {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?per_page=100&type=owner`,
    {
      headers: githubHeaders,
    }
  );

  if (!response.ok) {
    return [] as GitHubRepository[];
  }

  return (await response.json()) as GitHubRepository[];
};

function buildDefaultProject(
  repository: GitHubRepository
): Project {
  const topics = (repository.topics || [])
    .map((topic) => normalize(topic))
    .filter((topic) => topic && topic !== "portfolio" && topic !== "featured");

  return {
    id: repository.id,

    githubRepo: repository.name,
    slug: createSlug(repository.name),

    title: repository.name,

    category:
      topics[0] || repository.language || "GitHub Repository",

    description:
      repository.description ??
      "This repository has not been customized yet.",

    image: `https://opengraph.githubassets.com/${repository.id}/${repository.full_name}`,

    github: repository.html_url,

    demo: repository.homepage || "",

    technologies: topics.length > 0
      ? topics
      : repository.language
        ? [repository.language]
        : [],

    featured: (repository.topics || [])
      .some((topic) => normalize(topic) === "featured"),

    status: "Completed",

    highlights: [
      "Imported automatically from GitHub",
    ],
  };
}

export function normalizeGitHubRepository(
  repository: GitHubRepository
): Project {
  const custom = Projects.find(
    (project) =>
      normalize(project.githubRepo) ===
      normalize(repository.name)
  );

  if (custom) {
    return {
      ...custom,

      id: repository.id,

      github: repository.html_url,

      demo:
        custom.demo ||
        repository.homepage ||
        "",
    };
  }

  return buildDefaultProject(repository);
}

const createSlug = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export async function loadGitHubProjects({
  username,
  limit = 100,
}: {
  username: string;
  limit?: number;
}): Promise<Project[]> {
  const repositories = await fetchRepositories(
    username
  );

  return repositories
    .filter((repo) => !repo.archived && !repo.fork)
    .map(normalizeGitHubRepository)
    .slice(0, limit);
}