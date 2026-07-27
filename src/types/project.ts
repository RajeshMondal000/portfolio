export interface Project {
  id: number;

  /**
   * GitHub repository name.
   * Used for matching GitHub repositories.
   */
  githubRepo: string;

  /**
   * Portfolio display title.
   */
  title: string;

  category: string;

  description: string;

  image: string;

  technologies: string[];

  github?: string;

  demo?: string;

  featured: boolean;

  status: "Completed" | "In Progress";

  highlights: string[];
}