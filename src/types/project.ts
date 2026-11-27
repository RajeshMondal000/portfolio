export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: number;
  slug: string;
  githubRepo: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
  links?: ProjectLink[];
  featured: boolean;
  status: "Completed" | "In Progress";
  highlights: string[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectArchitectureStep {
  title: string;
  description: string;
}

export interface ProjectContentBlock {
  title: string;
  description: string;
  bullets?: string[];
}

export interface ProjectMedia {
  src: string;
  alt: string;
}

export interface ProjectVideo {
  kind: "youtube" | "mp4";
  src: string;
  title: string;
  poster?: string;
}

export interface ProjectCaseStudy {
  intro: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  implementation: ProjectContentBlock[];
  outcomes: string[];
  gallery?: ProjectMedia[];

  // Reserved for a future update.
  architecture?: ProjectArchitectureStep[];
  video?: ProjectVideo;
}
