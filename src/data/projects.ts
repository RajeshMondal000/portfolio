import type { Project } from "../types";
import { projectCatalog } from "../../shared/projectCatalog";

import portfolioImage from "../assets/images/projects/portfolio.webp";
import attendifyImage from "../assets/images/projects/Smart-Attendance-System.webp";
import videoImage from "../assets/images/projects/video-trimmer-compressor.webp";
import macroImage from "../assets/images/projects/mouse-keyboard-macro-recorder.png";
import ragBackendImage from "../assets/images/projects/Multimodal-RAG-Backend.png";
import loraZimageImage from "../assets/images/projects/lora-training-zimage-turbo.webp";
import ragPdfGeminiImage from "../assets/images/projects/rag-pdf-gemini.webp";
import movieHuntHomeImage from "../assets/images/projects/movie-hunt-home.webp";
import modelOpsImage from "../assets/images/projects/modelops-platform.webp";
import spatialSketchImage from "../assets/images/projects/spatial-sketch.webp";

/**
 * Frontend-specific image mapping.
 *
 * Images stay outside the shared catalogue so the backend
 * does not need to bundle frontend assets.
 */
const projectImages: Record<string, string> = {
  "modelops-platform": modelOpsImage,
  "multimodal-rag-system": ragBackendImage,
  "attendify-smart-attendance": attendifyImage,
  "movie-hunt": movieHuntHomeImage,
  "spatial-sketch": spatialSketchImage,
  "z-image-turbo-lora": loraZimageImage,
  "ffmpeg-video-processor": videoImage,
  "portfolio-website": portfolioImage,
  "pdf-rag-gemini": ragPdfGeminiImage,
  "macro-automation-recorder": macroImage,

};

/**
 * Preserve the existing frontend Project interface.
 *
 * The rendered project cards and detail pages receive exactly
 * the same properties they received before this refactor.
 */
export const Projects: Project[] = projectCatalog.map((project) => {
  const image = projectImages[project.slug];

  if (!image) {
    throw new Error(
      `Missing project image for slug: ${project.slug}`,
    );
  }

  return {
    id: project.id,
    slug: project.slug,
    githubRepo: project.githubRepo,
    title: project.title,
    category: project.category,
    description: project.description,
    image,
    technologies: project.technologies,
    github: project.github,
    demo: project.demo,
    links: project.links,
    featured: project.featured,
    status: project.status,
    highlights: project.highlights,
  };
});
