import attendifyImage from "../assets/images/projects/Smart-Attendance-System.png";
// Adjust this image import path to match your asset filename
import videoTrimmerImage from "../assets/images/projects/video-trimmer-compressor.png";
import type { Project } from "../types";

export const featuredProjects: Project[] = [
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
    github: "https://github.com/RajeshMondal000/attendify",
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
  {
    id: 2,
    title: "Video Trimmer & Compressor",
    category: "Media Processing / Web",
    description:
      "A fast and efficient video processing tool designed for precise video trimming and compression.",
    image: videoTrimmerImage,
    technologies: [
      "Python",
      "FFmpeg",
      "Streamlit",
    ],
    github: "https://github.com/RajeshMondal000/video-trimmer-compressor",
    demo: "",
    featured: true,
    status: "Completed",
    highlights: [
      "Precise video trimming with customizable start and end timestamps",
      "Efficient video compression with adjustable bitrate and target output size",
      "Preserves video quality while reducing overall file footprint",
      "Simple and responsive interface for fast video editing",
    ],
  },
];