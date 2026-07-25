import type { Project } from "../types";
import { githubProjectImages } from "../data/github-project-images";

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
  stargazers_count: number;
  pushed_at?: string | null;
}

const reservedTopics = new Set(["portfolio", "featured", "in-progress"]);

const githubHeaders = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

const normalizeTopic = (topic: string) => topic.trim().toLowerCase();

const isRenderableTopic = (topic: string) => !reservedTopics.has(normalizeTopic(topic));

const normalizeProjectKey = (value: string) => value.trim().toLowerCase();

const getProjectImage = (repository: GitHubRepository) => {
  const overrideImage = githubProjectImages[normalizeProjectKey(repository.name)];

  if (overrideImage) {
    return overrideImage;
  }

  return `https://opengraph.githubassets.com/${repository.id}/${repository.full_name}`;
};

const buildUserReposUrl = (username: string) =>
  `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&type=owner&sort=updated&direction=desc`;

const fetchUserRepositories = async (username: string) => {
  const response = await fetch(buildUserReposUrl(username), {
    headers: githubHeaders,
  });

  if (!response.ok) {
    return [] as GitHubRepository[];
  }

  return (await response.json()) as GitHubRepository[];
};

export const normalizeGitHubRepository = (repository: GitHubRepository): Project => {
  const topics = (repository.topics || []).filter((topic) => topic.trim().length > 0);
  const visibleTopics = topics.filter(isRenderableTopic);
  const featured = topics.some((topic) => normalizeTopic(topic) === "featured");
  const inProgress = topics.some((topic) => normalizeTopic(topic) === "in-progress");
  const technologies = visibleTopics.slice(0, 6);

  return {
    id: repository.id,
    title: repository.name,
    category: visibleTopics[0] || repository.language || "GitHub Project",
    description:
      repository.description?.trim() || "A GitHub repository pulled directly into the portfolio.",
    technologies: technologies.length > 0 ? technologies : repository.language ? [repository.language] : [],
    image: getProjectImage(repository),
    github: repository.html_url,
    demo: repository.homepage?.trim() || "",
    featured,
    status: inProgress ? "In Progress" : "Completed",
    highlights: [
      ...(visibleTopics.length > 0 ? [`Topics: ${visibleTopics.slice(0, 3).join(", ")}`] : []),
      ...(repository.homepage ? ["Live demo linked from GitHub."] : []),
      ...(repository.stargazers_count > 0
        ? [`${repository.stargazers_count} GitHub star${repository.stargazers_count === 1 ? "" : "s"}`]
        : []),
    ].slice(0, 3),
  };
};

export async function loadGitHubProjects({
  username,
  limit = 6,
  topic,
}: {
  username: string;
  topic?: string;
  limit?: number;
}): Promise<Project[]> {
  const trimmedUsername = username.trim();

  if (!trimmedUsername) {
    return [];
  }

  const repositories = await fetchUserRepositories(trimmedUsername);
  const filteredRepositories = repositories.filter((repository) => !repository.archived && !repository.fork);
  const topicFilter = topic?.trim();

  const projectRepositories = topicFilter
    ? filteredRepositories.filter((repository) =>
        (repository.topics || []).some((repoTopic) => normalizeTopic(repoTopic) === normalizeTopic(topicFilter)),
      )
    : filteredRepositories;

  const normalizedProjects = projectRepositories
    .sort((left, right) => {
      if (right.stargazers_count !== left.stargazers_count) {
        return right.stargazers_count - left.stargazers_count;
      }

      return (new Date(right.pushed_at || 0).getTime() || 0) - (new Date(left.pushed_at || 0).getTime() || 0);
    })
    .map(normalizeGitHubRepository);

  return normalizedProjects.slice(0, limit);
}