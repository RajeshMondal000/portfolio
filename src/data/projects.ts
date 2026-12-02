import type { Project } from "../types";

import portfolioImage from "../assets/images/projects/portfolio.png";
import attendifyImage from "../assets/images/projects/Smart-Attendance-System.png";
import videoImage from "../assets/images/projects/video-trimmer-compressor.png";
import macroImage from "../assets/images/projects/mouse-keyboard-macro-recorder.png";
import ragBackendImage from "../assets/images/projects/Multimodal-RAG-Backend.png";
import loraZimageImage from "../assets/images/projects/lora-training-zimage-turbo.png";
import ragPdfGeminiImage from "../assets/images/projects/rag-pdf-gemini.png";
import movieHuntHomeImage from "../assets/images/projects/movie-hunt-home.png";
import modelOpsImage from "../assets/images/projects/modelops-platform.webp";

/**
 * Curated portfolio catalogue.
 * Keep this list intentional: not every public GitHub repository belongs here.
 * The order below is also the display order on the projects page.
 */
export const Projects: Project[] = [

  {
    id: 9,
    slug: "modelops-platform",
    githubRepo: "modelops-platform",
    title: "ModelOps: End-to-End MLOps Platform",
    category: "MLOps & Platform Engineering",
    description:
      "An end-to-end MLOps workspace for managing datasets, building reproducible preprocessing pipelines, training and evaluating models, registering model versions, running inference, monitoring drift, and deploying models in isolated containers.",
    image: modelOpsImage,
    github: "https://github.com/RajeshMondal000/modelops-platform",
    demo: "https://modelops-platform-web.rjmn.workers.dev",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Docker",
      "Docker Compose",
      "PostgreSQL",
      "Celery",
      "RabbitMQ",
      "scikit-learn",
      "MLflow",
      "Evidently",
      "RustFS",
      "Cloudflare Workers",
    ],
    featured: true,
    status: "Completed",
    highlights: [
      "Dataset management, profiling, preprocessing pipelines and dataset lineage",
      "Asynchronous model training, cross-validation, experiment tracking and model registry",
      "Versioned inference, drift monitoring and isolated Docker-based model deployments",
    ],
  },


  {
    id: 1,
    slug: "multimodal-rag-system",
    githubRepo: "Multimodal-RAG-Backend",
    title: "Multimodal RAG System",
    category: "Generative AI",
    description:
      "A document intelligence application that ingests text files, spreadsheets, PDFs and images, then answers questions using semantic retrieval and Gemini-powered generation.",
    image: ragBackendImage,
    github: "https://github.com/RajeshMondal000/Multimodal-RAG-Backend",
    demo: "https://multimodal-rag.pages.dev",
    links: [
      {
        label: "Frontend repository",
        url: "https://github.com/RajeshMondal000/Multimodal-RAG-Frontend",
      },
    ],
    technologies: [
      "Google Gemini",
      "Qdrant",
      "Cloudflare Workers",
      "Hono",
      "React",
      "TypeScript",
    ],
    featured: true,
    status: "Completed",
    highlights: [
      "Multi-format document ingestion for PDF, DOCX, TXT, CSV, XLSX and images",
      "Gemini embeddings with Qdrant-powered semantic retrieval",
      "Document Only and Document + AI chat modes",
    ],
  },
  {
    id: 2,
    slug: "attendify-smart-attendance",
    githubRepo: "Smart-Attendance-System",
    title: "Attendify: AI Smart Attendance System",
    category: "Computer Vision",
    description:
      "An attendance platform that processes classroom videos and uses face recognition to identify enrolled students and prepare attendance records.",
    image: attendifyImage,
    github: "https://github.com/RajeshMondal000/Smart-Attendance-System",
    technologies: ["Python", "OpenCV", "ArcFace", "Firebase", "Flask"],
    featured: false,
    status: "Completed",
    highlights: [
      "Multi-face recognition from classroom video",
      "Student enrollment and cloud-backed attendance records",
      "Automated attendance reporting",
    ],
  },
  {
    id: 3,
    slug: "movie-hunt",
    githubRepo: "movie-hunt",
    title: "Movie Hunt: Movie & Anime Discovery Platform",
    category: "Full Stack & AI",
    description:
      "A full-stack discovery platform combining movie and anime catalogues, personal watchlists, reviews, social recommendations and Gemini-assisted discovery.",
    image: movieHuntHomeImage,
    github: "https://github.com/RajeshMondal000/movie-hunt",
    demo: "https://movie-hunt.rjmn.workers.dev",
    technologies: [
      "React",
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "D1",
      "Drizzle ORM",
      "Better Auth",
      "Gemini",
    ],
    featured: true,
    status: "Completed",
    highlights: [
      "Movie and anime discovery using TMDB and Kitsu",
      "Prompt-aware and profile-aware recommendations",
      "Serverless backend with authentication, database and rate limiting",
    ],
  },
  {
    id: 4,
    slug: "z-image-turbo-lora",
    githubRepo: "LoRA-Training-Notebook-for-Z-Image-Turbo",
    title: "Z-Image Turbo LoRA Fine-Tuning Pipeline",
    category: "Model Fine-Tuning",
    description:
      "A LoRA fine-tuning workflow for adapting the Z-Image Turbo image model using a custom paired image-caption dataset.",
    image: loraZimageImage,
    github: "https://github.com/RajeshMondal000/lora-training-zimage-turbo",
    links: [
      {
        label: "Hugging Face Model Weights",
        url: "https://huggingface.co/RajeshMondal000/gond-painting-lora-ZImage",
      },
    ],
    technologies: ["Python", "PyTorch", "Diffusers", "Hugging Face", "Kaggle"],
    featured: false,
    status: "Completed",
    highlights: [
      "Paired image-caption dataset preparation",
      "Training workflow configured for Kaggle Tesla T4 GPUs",
      "Checkpoint management and validation sampling",
    ],
  },

  {
    id: 5,
    slug: "ffmpeg-video-processor",
    githubRepo: "video-trimmer-compressor",
    title: "FFmpeg Video Processor",
    category: "Backend Engineering",
    description:
      "A browser-based video utility for trimming clips and compressing media with configurable output settings.",
    image: videoImage,
    github: "https://github.com/RajeshMondal000/video-trimmer-compressor",
    technologies: ["Python", "Flask", "FFmpeg", "JavaScript"],
    featured: false,
    status: "Completed",
    highlights: [
      "Time-based video trimming",
      "Configurable compression and output settings",
      "Asynchronous processing feedback",
    ],
  },
  {
    id: 6,
    slug: "portfolio-website",
    githubRepo: "portfolio",
    title: "AI Engineer Portfolio",
    category: "Web Engineering",
    description:
      "A responsive portfolio built to present AI projects, engineering experience and technical work through a custom React application.",
    image: portfolioImage,
    github: "https://github.com/RajeshMondal000/portfolio",
    demo: "https://rajesh-mondal.pages.dev",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Pages"],
    featured: false,
    status: "In Progress",
    highlights: [
      "Component-driven React and TypeScript architecture",
      "Serverless portfolio chatbot",
      "Cloudflare Pages deployment",
    ],
  },

  {
    id: 7,
    slug: "pdf-rag-gemini",
    githubRepo: "RAG_pdf_with_Gemini",
    title: "PDF RAG Workflow with Gemini & Inngest",
    category: "Generative AI",
    description:
      "An event-driven PDF question-answering application using document ingestion, vector similarity search and Gemini-powered responses.",
    image: ragPdfGeminiImage,
    github: "https://github.com/RajeshMondal000/rag-pdf-gemini",
    technologies: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Inngest",
      "Qdrant",
      "Gemini",
      "LlamaIndex",
    ],
    featured: false,
    status: "Completed",
    highlights: [
      "Background ingestion and query workflows orchestrated with Inngest",
      "PDF extraction, text chunking and embedding generation",
      "Conversational question answering through a Streamlit interface",
    ],
  },

  {
    id: 8,
    slug: "macro-automation-recorder",
    githubRepo: "mouse-keyboard-macro-recorder",
    title: "Macro Automation Recorder",
    category: "Desktop Engineering",
    description:
      "A desktop utility for recording, editing and replaying mouse and keyboard actions to automate repetitive workflows.",
    image: macroImage,
    github: "https://github.com/RajeshMondal000/mouse-keyboard-macro-recorder",
    technologies: ["Python", "PyAutoGUI", "Pynput", "Tkinter"],
    featured: false,
    status: "Completed",
    highlights: [
      "Mouse and keyboard event recording",
      "Configurable playback loops and speed",
      "Desktop interface for managing recorded sequences",
    ],
  },
];
