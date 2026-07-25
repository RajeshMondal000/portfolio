import { describe, expect, it } from "vitest";

import { normalizeGitHubRepository } from "./githubProjects";

describe("normalizeGitHubRepository", () => {
  it("maps GitHub metadata into the portfolio project shape", () => {
    const project = normalizeGitHubRepository({
      id: 123,
      name: "awesome-app",
      full_name: "rajesh/awesome-app",
      html_url: "https://github.com/rajesh/awesome-app",
      description: "A demo app",
      homepage: "https://example.com",
      language: "TypeScript",
      topics: ["portfolio", "featured", "react", "vite"],
      archived: false,
      fork: false,
      stargazers_count: 7,
    });

    expect(project.title).toBe("awesome-app");
    expect(project.category).toBe("react");
    expect(project.technologies).toEqual(["react", "vite"]);
    expect(project.featured).toBe(true);
    expect(project.status).toBe("Completed");
    expect(project.demo).toBe("https://example.com");
    expect(project.highlights.length).toBeGreaterThan(0);
  });
});