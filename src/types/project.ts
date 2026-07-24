export interface Project {
  id: number;

  title: string;

  category: string;

  description: string;

  technologies: string[];

  image: string;

  github?: string;

  demo?: string;

  featured: boolean;

  status: "Completed" | "In Progress";

  highlights: string[];
}