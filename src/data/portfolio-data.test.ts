import { describe, expect, it } from "vitest";

import { navigation } from "./navigation";
import { profile } from "./profile";
import { featuredProjects } from "./featured-projects";
import { socialLinks } from "./social";
import { systemInstruction } from "../../functions/api/_knowledge";

describe("portfolio data", () => {
  it("provides unique internal navigation paths", () => {
    const paths = navigation.map(({ path }) => path);

    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain("/");
  });

  it("has the required profile details", () => {
    expect(profile.hero.name).not.toBe("");
    expect(profile.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("provides featured projects and social-link data", () => {
    expect(featuredProjects.length).toBeGreaterThan(0);
    expect(socialLinks.every(({ url }) => url.length > 0)).toBe(true);
  });

  it("keeps the chatbot constrained to approved portfolio knowledge", () => {
    expect(systemInstruction).toContain("Answer questions about Rajesh using only");
    expect(systemInstruction).toContain(profile.contact.email);
  });
});
