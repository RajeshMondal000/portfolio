/**
 * ============================================================================
 * About Preview
 * ============================================================================
 */
import type { About } from "../types/about";
import aboutImage from "../assets/images/about/about.png";
export const about: About = {
  title: "About Me",

  image: aboutImage,

  paragraphs: [
    "I am a 4th-year Computer Science student at RCC Institute of Information Technology, focused on AI/ML, backend engineering, and frontend experiences that feel polished and useful. Currently working as a Research and Development Intern (remote) at IIT Patna, exploring spatio-temporal graph dynamics.",

    "My work centers on practical AI systems: computer vision pipelines, Retrieval-Augmented Generation workflows, REST APIs, and products that turn raw models into reliable user experiences.",

    "I also like blending technical problem-solving with creative 3D design in tools like Blender and Spline, which helps me build interfaces that feel more immersive and memorable.",
  ],

  focusAreas: [
    "AI/ML systems with computer vision, transformers, and RAG",
    "Backend development with FastAPI, Node.js, Express.js, and MongoDB",
    "Creative product design with Figma, Blender, and Spline",
  ],
};