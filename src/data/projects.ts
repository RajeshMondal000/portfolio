import type { Project } from "../types";

import portfolioImage from "../assets/images/projects/portfolio.png";
import attendifyImage from "../assets/images/projects/Smart-Attendance-System.png";
import videoImage from "../assets/images/projects/video-trimmer-compressor.png";
import macroImage from "../assets/images/projects/mouse-keyboard-macro-recorder.png";
import ragBackendImage from "../assets/images/projects/Multimodal-RAG-Backend.jpg";
import ragFrontendImage from "../assets/images/projects/Multimodal-RAG-Frontend.png";
import loraZimageImage from "../assets/images/projects/lora-training-zimage-turbo.png";
import ragPdfGeminiImage from "../assets/images/projects/rag-pdf-gemini.png";
import movieHuntHomeImage from "../assets/images/projects/movie-hunt-home.png";


export const Projects: Project[] = [

    {
        id: 1,

        githubRepo: "Smart-Attendance-System",

        title: "Attendify: AI Smart Attendance System",

        category: "Computer Vision & AI",

        description:
            "An automated attendance tracking platform utilizing classroom video streams and deep facial recognition to eliminate manual entry and proxy attendance.",

        image: attendifyImage,

        github: "https://github.com/RajeshMondal000/Smart-Attendance-System",

        demo: "",

        technologies: [
            "Python",
            "OpenCV",
            "ArcFace",
            "Firebase",
            "Flask",
        ],

        featured: true,

        status: "Completed",

        highlights: [
            "Real-time multi-face detection & ArcFace embedding match",
            "Cloud-backed student enrollment & analytics dashboard",
            "Saves ~10 minutes per classroom session by eliminating proxies",
        ],
    },

    {
        id: 2,

        githubRepo: "video-trimmer-compressor",

        title: "FFmpeg Video Processor",

        category: "Web Application",

        description:
            "A lightweight video editing web tool for precise time-based trimming, parameter-driven compression, and real-time processing via FFmpeg.",

        image: videoImage,

        github: "https://github.com/RajeshMondal000/video-trimmer-compressor",

        demo: "",

        technologies: [
            "Python",
            "Flask",
            "FFmpeg",
            "HTML5/CSS3",
            "JavaScript",
        ],

        featured: true,

        status: "Completed",

        highlights: [
            "Time-accurate FFmpeg video trimming & clipping",
            "Custom bitrate & resolution compression engine",
            "Asynchronous file handling with clean UI feedback",
        ],
    },

    {
        id: 3,

        githubRepo: "portfolio",

        title: "Modern AI & Developer Portfolio",

        category: "Web Application",

        description:
            "A responsive, modern personal portfolio website built with React, TypeScript, and Tailwind CSS to showcase AI projects, backend architecture, and technical achievements.",

        image: portfolioImage,

        github: "https://github.com/RajeshMondal000/portfolio",

        demo: "", // Add your live deployment URL here (e.g. Cloudflare Pages / Vercel)

        technologies: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Web3Forms",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "Clean component-based architecture & dark theme UI design",
            "Integrated serverless contact form delivery via Web3Forms",
            "Deployed in Cloudflare pages.",
        ],
    },

    {
        id: 4,

        githubRepo: "mouse-keyboard-macro-recorder",

        title: "Macro Automation Recorder",

        category: "Desktop Engineering",

        description:
            "A lightweight desktop automation utility built to record, edit, and replay low-level mouse movements and keystrokes for workflow task automation.",

        image: macroImage,

        github: "https://github.com/RajeshMondal000/mouse-keyboard-macro-recorder",

        demo: "",

        technologies: [
            "Python",
            "PyAutoGUI",
            "Pynput",
            "Tkinter",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "Low-level hook capture for real-time mouse & keyboard event listener",
            "Configurable replay loops, playback speeds, and event sequence handling",
            "GUI control interface for scriptless desktop task automation",
        ],
    },


    {
        id: 5,

        githubRepo: "Multimodal-RAG-Backend",

        title: "Multimodal RAG Backend",

        category: "Generative AI & Cloud",

        description:
            "Retrieval-Augmented Generation (RAG) backend built with Cloudflare Workers, Hono, Google Gemini, and Qdrant.",

        image: ragBackendImage, // Replace with your imported image variable

        github: "https://github.com/RajeshMondal000/Multimodal-RAG-Backend",

        demo: "https://multimodal-rag.pages.dev",

        technologies: [
            "TypeScript",
            "Cloudflare Workers",
            "Hono",
            "Google Gemini API",
            "Qdrant",
            "Cloudflare KV",
        ],

        featured: true,

        status: "Completed",

        highlights: [
            "Multi-format document ingestion (PDF, DOCX, TXT, CSV, XLSX, MD, HTML, Images) with OCR and Gemini Vision parsing",
            "Dual-mode RAG execution supporting strict document context and hybrid AI reasoning",
            "Automated vector retention cleanup using Cloudflare Cron Triggers and KV rate limiting",
        ],
    },


    {
        id: 6,

        githubRepo: "Multimodal-RAG-Frontend",

        title: "Multimodal RAG Application",

        category: "Web Application",

        description:
            "A responsive React web interface for the Multimodal RAG Assistant, enabling multi-format document management, real-time upload tracking, and persistent AI chat sessions.",

        image: ragFrontendImage, // Replace with your imported image variable

        github: "https://github.com/RajeshMondal000/Multimodal-RAG-Frontend",

        demo: "https://multimodal-rag.pages.dev",

        technologies: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Axios",
            "React Markdown",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "Multi-format document upload dashboard (PDF, DOCX, CSV, Images) with live upload progress tracking",
            "Persistent multi-chat session management per document with full Markdown syntax highlighting",
            "Configurable dual-mode chat controls switching between strict document context and extended AI reasoning",
        ],
    },


    {
        id: 7,

        githubRepo: "LoRA-Training-Notebook-for-Z-Image-Turbo",

        title: "Z-Image Turbo LoRA Fine-Tuning Pipeline",

        category: "Machine Learning & AI",

        description:
            "An end-to-end LoRA fine-tuning workflow optimized for training Z-Image Turbo image-to-image translation models on Kaggle T4 GPUs.",

        image: loraZimageImage, // Replace with your imported image variable

        github: "https://github.com/RajeshMondal000/lora-training-zimage-turbo",

        demo: "",

        technologies: [
            "Python",
            "PyTorch",
            "Diffusers",
            "Hugging Face",
            "Kaggle GPU",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "End-to-end LoRA training pipeline optimized for Kaggle Tesla T4 GPU environments.",
            "Custom paired dataset pipeline supporting image-caption pairing and trigger word mapping.",
            "Automated checkpoint management, in-training validation sampling, and Hugging Face model hosting.",
        ],
    },


    {
        id: 8,

        githubRepo: "RAG_pdf_with_Gemini",

        title: "PDF RAG Workflow with Gemini & Inngest",

        category: "Generative AI & Systems",

        description:
            "An event-driven RAG application for PDF document ingestion, vector similarity search via Qdrant, and question answering powered by Gemini and Streamlit.",

        image: ragPdfGeminiImage, // Replace with your imported image variable

        github: "https://github.com/RajeshMondal000/rag-pdf-gemini",

        demo: "",

        technologies: [
            "Python",
            "FastAPI",
            "Streamlit",
            "Inngest",
            "Qdrant",
            "Google Gemini API",
            "LlamaIndex",
        ],

        featured: false,

        status: "Completed",

        highlights: [
            "Event-driven background ingestion and query workflows orchestrated via Inngest and FastAPI.",
            "PDF extraction, text chunking, and embedding pipeline built with LlamaIndex and Gemini models.",
            "Interactive Streamlit UI for seamless PDF document uploads and conversational Q&A.",
        ],
    },

    {
        id: 9,

        githubRepo: "movie-hunt",

        title: "Movie Hunt: Movie & Anime Discovery Platform",

        category: "Full-Stack Development & AI",

        description:
            "A full-stack movie and anime discovery platform combining TMDB and Kitsu catalogues, personal watchlists, reviews, social recommendations, and Gemini-assisted discovery. Built with a serverless architecture and deployed on Cloudflare Workers.",

        image: movieHuntHomeImage,

        github: "https://github.com/RajeshMondal000/movie-hunt",

        demo: "https://movie-hunt.rjmn.workers.dev",

        technologies: [
            "React 19",
            "TypeScript",
            "Vite",
            "Tailwind CSS v4",
            "TanStack Query",
            "Hono",
            "Cloudflare Workers",
            "Cloudflare D1",
            "Drizzle ORM",
            "Better Auth",
            "TMDB API",
            "Kitsu API",
            "Google Gemini API",
        ],

        featured: true,

        status: "Completed",

        highlights: [
            "Integrated movie and anime discovery using TMDB and Kitsu APIs, with search, genre filters, sorting, and detailed catalogue views.",
            "Hybrid AI recommendation system combining prompt-aware and profile-aware recommendation.",
            "Serverless backend using Hono, Cloudflare Workers, D1, Drizzle ORM, and Better Auth, with tier-based rate limiting, client-side caching, and account lifecycle management.",
        ],
    },


];