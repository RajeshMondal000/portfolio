import { describe, expect, it } from "vitest";

import { navigation } from "./navigation";
import { profile } from "./profile";
import { Projects } from "./projects";
import { projectDetails } from "./project-details";
import { socialLinks } from "./social";
import { buildSystemInstruction } from "../../functions/api/_knowledge";

describe("portfolio data", () => {
  it("gives sections to the home page and links Projects to Featured Projects", () => {
    const targets = navigation.map(({ path, section }) => `${path}#${section ?? ""}`);

    expect(new Set(targets).size).toBe(targets.length);
    expect(navigation.find(({ name }) => name === "Projects")).toEqual({
      name: "Projects",
      path: "/",
      section: "featured-projects",
    });
  });

  it("has the required profile details", () => {
    expect(profile.hero.name).not.toBe("");
    expect(profile.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it("provides a curated catalogue with unique project slugs", () => {
    const slugs = Projects.map(({ slug }) => slug);

    expect(Projects.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain("multimodal-rag-system");
    expect(slugs).not.toContain("krishimitra-ai");
    expect(Projects.some(({ featured }) => featured)).toBe(true);
    expect(socialLinks.every(({ url }) => url.length > 0)).toBe(true);
  });

  it("provides a detailed case study for every curated project", () => {
    const projectSlugs = Projects.map(({ slug }) => slug).sort();
    const detailSlugs = Object.keys(projectDetails).sort();

    expect(detailSlugs).toEqual(projectSlugs);

    expect(projectDetails["multimodal-rag-system"]).toBeDefined();
    expect(projectDetails["attendify-smart-attendance"]).toBeDefined();
    expect(projectDetails["movie-hunt"]).toBeDefined();
    expect(projectDetails["z-image-turbo-lora"]).toBeDefined();
    expect(projectDetails["pdf-rag-gemini"]).toBeDefined();
    expect(projectDetails["ffmpeg-video-processor"]).toBeDefined();
    expect(projectDetails["portfolio-website"]).toBeDefined();
    expect(projectDetails["macro-automation-recorder"]).toBeDefined();
  });

  it("keeps the chatbot constrained to approved portfolio knowledge", () => {
    const systemInstruction = buildSystemInstruction();

    expect(systemInstruction).toContain(
      "Use ONLY the approved profile information below",
    );
    expect(systemInstruction).toContain(profile.contact.email);
    expect(systemInstruction).not.toContain("KrishiMitra AI");
  });
});
