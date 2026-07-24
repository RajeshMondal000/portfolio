import attendifyImage from "../assets/images/projects/attendify.png";
import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: 1,

    title: "Attendify",

    category: "AI / Computer Vision",

    description:
      "Smart attendance system using ArcFace, RetinaFace, Flask, Firebase, and Streamlit.",

    image: attendifyImage,

    technologies: [
      "Python",
      "Flask",
      "Firebase",
      "ArcFace",
      "RetinaFace",
      "Streamlit",
    ],

    github: "https://github.com/yourusername/attendify",

    demo: "",

    featured: true,

    status: "Completed",

    highlights: [
      "Automatic attendance from classroom videos",
      "Face recognition with ArcFace embeddings",
      "Firestore integration for attendance records",
      "Annotated video output with confidence scores",
    ],
  },
];
