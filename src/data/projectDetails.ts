
import type { ProjectCaseStudy } from "../types";

// Attendify
import attendifyMenu from "../assets/images/project-gallery/attendify-menu.png";
import attendifyRecognition from "../assets/images/project-gallery/attendify-recognition.png";
import attendifyLive from "../assets/images/project-gallery/attendify-live.png";

// Z-Image Turbo LoRA
import loraDataset from "../assets/images/project-gallery/lora-dataset.png";
import loraOutput from "../assets/images/project-gallery/lora-output.png";
import loraSamples from "../assets/images/project-gallery/lora-validation-samples.png";

// PDF RAG with Gemini
import pdfRagIngest from "../assets/images/project-gallery/ingest.png";
import pdfRagChat from "../assets/images/project-gallery/streamlit.png";
import pdfRagQuery from "../assets/images/project-gallery/query.png";

// FFmpeg Video Processor
import videoMainInterface from "../assets/images/project-gallery/vtc3.png";
import videoCodec from "../assets/images/project-gallery/vtc4.png";
import videoBatch from "../assets/images/project-gallery/vtc2.png";

// Macro Automation Recorder
import macroRecorder from "../assets/images/project-gallery/aut1.png";
import macroPlayback from "../assets/images/project-gallery/aut2.png";

export const projectDetails: Partial<Record<string, ProjectCaseStudy>> = {

  /* ====================================================================== */
  /* 01. MULTIMODAL RAG SYSTEM                                              */
  /* ====================================================================== */

  "multimodal-rag-system": {
    intro:
      "A full-stack multimodal document intelligence application combining a React frontend with a serverless RAG backend. The system processes multiple document formats, generates embeddings with Google Gemini, stores vectors in Qdrant and provides context-aware conversational question answering.",

    problem:
      "Documents contain valuable information, but accessing that information manually becomes difficult when content is distributed across PDFs, Word documents, spreadsheets and images. Traditional keyword search also struggles to understand semantic relationships between a user's question and the underlying document content.",

    solution:
      "I developed a document intelligence application with a multi-format ingestion pipeline and conversational retrieval interface. Uploaded files are processed through format-specific parsers, their content is extracted and chunked, and Gemini embeddings are generated for vector storage in Qdrant. During a query, relevant chunks are retrieved and passed to Gemini to generate a contextual response.",

    features: [
      {
        title: "Multi-format document ingestion",
        description:
          "Supports PDF, DOCX, TXT, CSV, XLSX and image uploads through a unified document management interface.",
      },
      {
        title: "Document parsing and extraction",
        description:
          "Uses a parser factory for format-specific processing. Image inputs are handled using OCR and Gemini Vision-based content understanding.",
      },
      {
        title: "Semantic chunking and embeddings",
        description:
          "Extracted content is divided into retrievable chunks and converted into vector embeddings using Google Gemini.",
      },
      {
        title: "Qdrant vector search",
        description:
          "Stores document embeddings in Qdrant and retrieves semantically relevant content for user queries.",
      },
      {
        title: "Dual chat modes",
        description:
          "Document Only mode restricts responses to retrieved document context, while Document + AI mode allows additional explanation and general knowledge with the document as the primary source.",
      },
      {
        title: "Persistent conversations",
        description:
          "Supports multiple chat sessions per document and persistent chat history through the frontend application.",
      },
      {
        title: "Automatic data cleanup",
        description:
          "Uses Cloudflare Cron Triggers to identify expired documents and remove associated vectors and metadata.",
      },
      {
        title: "Request rate limiting",
        description:
          "Uses Cloudflare KV-based rate limiting to control API request frequency and protect the backend from excessive usage.",
      },
    ],

    implementation: [
      {
        title: "Frontend application",
        description:
          "Built a separate React application that acts as the user-facing document management and conversational interface.",

        bullets: [
          "React, TypeScript and Vite",
          "Tailwind CSS for responsive UI",
          "Multi-format document upload",
          "Upload progress and document management",
          "Multiple chat sessions per document",
          "Markdown rendering for generated responses",
        ],
      },
      {
        title: "Document processing pipeline",
        description:
          "Implemented a format-aware ingestion workflow that converts different document types into content suitable for retrieval.",

        bullets: [
          "Parser factory for supported file formats",
          "Text and table content extraction",
          "OCR and Gemini Vision for image understanding",
          "Content chunking and preparation for embedding",
        ],
      },
      {
        title: "Embedding and vector storage",
        description:
          "Integrated Gemini embedding generation with Qdrant to create a semantic retrieval layer over uploaded documents.",

        bullets: [
          "Gemini embedding model integration",
          "Vector storage using Qdrant",
          "Semantic similarity search",
          "Document-level retrieval",
        ],
      },
      {
        title: "RAG query and generation",
        description:
          "Developed the query pipeline that retrieves relevant content and constructs model prompts according to the selected chat mode.",

        bullets: [
          "User query processing",
          "Semantic retrieval from Qdrant",
          "Retrieved-context prompt construction",
          "Gemini-powered conversational responses",
          "Document Only and Document + AI modes",
        ],
      },
      {
        title: "Serverless backend and operations",
        description:
          "Designed the backend as a serverless API using Cloudflare Workers and Hono, with Cloudflare services supporting request control and document lifecycle management.",

        bullets: [
          "TypeScript and Hono REST API",
          "Cloudflare Workers deployment",
          "Cloudflare KV-based rate limiting",
          "Cron Trigger-based expired-document cleanup",
          "Qdrant vector deletion and associated metadata cleanup",
        ],
      },
    ],

    outcomes: [
      "A unified application for uploading and querying multiple document formats.",
      "A semantic retrieval pipeline connecting Gemini embeddings with Qdrant.",
      "Two distinct conversational modes for document-grounded answers and additional explanations.",
      "Independent frontend and serverless backend repositories.",
      "Automated request control and document lifecycle cleanup.",
    ],

  },


  /* ====================================================================== */
  /* 02. ATTENDIFY — SMART ATTENDANCE                                       */
  /* ====================================================================== */

  "attendify-smart-attendance": {
    intro:
      "An AI-powered classroom attendance system that automates student identification from classroom videos using face detection and recognition. It combines InsightFace models, OpenCV video processing and Firebase Firestore to generate attendance records and annotated video output.",

    problem:
      "Taking classroom attendance manually consumes valuable teaching time and is vulnerable to human error and proxy attendance. Recording attendance in large classrooms also becomes increasingly difficult when the process depends on manually identifying every student.",

    solution:
      "I developed an automated attendance pipeline where teachers enroll students using reference photographs and provide classroom recordings for processing. The system detects faces, extracts facial representations, matches detected faces against enrolled students and generates attendance records along with an annotated video.",

    features: [
      {
        title: "Student enrollment",
        description:
          "Allows student registration using multiple reference photographs, helping create a student identity database for recognition.",
      },
      {
        title: "Face detection",
        description:
          "Uses RetinaFace through the InsightFace framework to detect multiple faces in classroom video frames.",
      },
      {
        title: "Face recognition",
        description:
          "Uses ArcFace facial representations to compare detected faces with enrolled student identities.",
      },
      {
        title: "Classroom video processing",
        description:
          "Processes uploaded classroom recordings and identifies recognized students across video frames.",
      },
      {
        title: "Annotated video output",
        description:
          "Generates an output video with face bounding boxes, student names and recognition confidence information.",
      },
      {
        title: "Firebase integration",
        description:
          "Uses Firebase Firestore to maintain student information and attendance records.",
      },
      {
        title: "Attendance reports",
        description:
          "Generates attendance records and CSV reports containing the recognized students.",
      },
    ],

    implementation: [
      {
        title: "Student enrollment pipeline",
        description:
          "Created an enrollment process where student profiles are initialized using multiple reference images. These images provide the reference facial data used during recognition.",

        bullets: [
          "Student profile creation",
          "Multiple reference images per student",
          "Facial representation extraction",
          "Student identity management",
        ],
      },
      {
        title: "Face detection and recognition",
        description:
          "Integrated InsightFace with RetinaFace for face detection and ArcFace for facial representation and identity matching.",

        bullets: [
          "InsightFace FaceAnalysis framework",
          "RetinaFace face detection",
          "ArcFace facial embeddings",
          "Identity matching against enrolled student data",
        ],
      },
      {
        title: "Video processing and annotation",
        description:
          "Implemented the classroom video processing pipeline using OpenCV to analyze frames and annotate recognized faces.",

        bullets: [
          "Frame extraction and processing",
          "Multiple-face detection",
          "Student name and confidence display",
          "Annotated output video generation",
        ],
      },
      {
        title: "Attendance management",
        description:
          "Connected the recognition pipeline with Firebase Firestore to maintain student profiles and attendance information.",

        bullets: [
          "Firebase Firestore integration",
          "Attendance record generation",
          "Present student identification",
          "CSV report generation",
        ],
      },
    ],

    outcomes: [
      "Automated student identification from classroom recordings.",
      "Reduced dependence on manual attendance entry.",
      "Generated annotated videos with recognition information.",
      "Created structured attendance records and downloadable CSV reports.",
    ],

    gallery: [
      {
        src: attendifyLive,
        alt: "Attendify live attendance tracking",
      },
      {
        src: attendifyRecognition,
        alt: "Face recognition and annotated classroom video snapshot",
      },
      {
        src: attendifyMenu,
        alt: "Attendify feature menu",
      },
    ],
  },


  /* ====================================================================== */
  /* 03. MOVIE HUNT                                                         */
  /* ====================================================================== */

  "movie-hunt": {
    intro:
      "A full-stack movie and anime discovery platform that brings media discovery, personal libraries, reviews, AI recommendations and social interactions into a single application. It combines a React frontend with a Hono API running on Cloudflare Workers and persistent application data stored in Cloudflare D1.",

    problem:
      "Movie and anime discovery, personal watchlists and social recommendations are often spread across different platforms. Users need a unified place to discover titles, organize what they watch, track their opinions and exchange recommendations with friends.",

    solution:
      "I developed Movie Hunt as a full-stack, serverless application integrating TMDB for movies and Kitsu for anime. Users can explore both catalogues, maintain separate personal libraries, rate and review titles, receive Gemini-assisted recommendations and interact with other approved members through social features.",

    features: [
      {
        title: "Movie and anime catalogues",
        description:
          "Provides separate discovery experiences for movies through TMDB and anime through Kitsu.",
      },
      {
        title: "Search and discovery",
        description:
          "Allows users to browse trending and popular titles, search catalogues, apply genre filters and view detailed title information.",
      },
      {
        title: "Personal watchlists",
        description:
          "Maintains separate movie and anime libraries with Want to Watch, Watching, Watched and Dropped states.",
      },
      {
        title: "Ratings and reviews",
        description:
          "Allows users to save personal ratings and written reviews for movies and anime.",
      },
      {
        title: "AI-powered recommendations",
        description:
          "Combines prompt-aware and profile-aware candidate ranking with Gemini-assisted explanations and a local recommendation fallback.",
      },
      {
        title: "Friends and community",
        description:
          "Allows approved members to discover other users, manage friend requests and share recommendations.",
      },
      {
        title: "Google authentication",
        description:
          "Uses Better Auth with Google OAuth, administrator approval and account lifecycle controls.",
      },
      {
        title: "Serverless deployment",
        description:
          "Serves frontend assets and API routes through Cloudflare Workers with D1 as the persistent database.",
      },
    ],

    implementation: [
      {
        title: "React frontend",
        description:
          "Developed a single-page application for discovering titles, managing personal libraries and accessing social functionality.",

        bullets: [
          "React 19 and TypeScript",
          "Vite and Tailwind CSS v4",
          "React Router for navigation",
          "TanStack Query for server-state management and caching",
          "Responsive user interface with Framer Motion",
        ],
      },
      {
        title: "Backend API",
        description:
          "Built a server-side API with Hono and deployed it on Cloudflare Workers. Frontend assets and API endpoints are served through the same deployment.",

        bullets: [
          "Hono API framework",
          "Cloudflare Workers runtime",
          "REST API endpoints",
          "Server-side integration with external catalogue APIs",
        ],
      },
      {
        title: "Database and authentication",
        description:
          "Implemented persistent application storage using Cloudflare D1 and Drizzle ORM, with Better Auth handling authentication.",

        bullets: [
          "Cloudflare D1 database",
          "Drizzle ORM and database migrations",
          "Better Auth integration",
          "Google OAuth authentication",
          "Administrator approval for membership",
        ],
      },
      {
        title: "Hybrid AI recommendation system",
        description:
          "Developed a recommendation flow combining user prompts and personal profile information with candidate ranking and Gemini-generated explanations.",

        bullets: [
          "Prompt-aware recommendation",
          "Profile-aware candidate ranking",
          "Google Gemini API integration",
          "Local algorithm fallback when Gemini is unavailable",
        ],
      },
      {
        title: "Rate limiting and performance",
        description:
          "Implemented tier-based usage controls to protect application resources and external services, alongside caching and background preloading.",

        bullets: [
          "Cloudflare rate-limiting bindings",
          "D1-backed daily usage counters",
          "Separate quotas for catalogue, search, social and AI operations",
          "Client-side catalogue caching",
          "Background account cleanup using a Cron Trigger",
        ],
      },
    ],

    outcomes: [
      "Combined movie and anime discovery in one application.",
      "Implemented personal watchlists, ratings and reviews.",
      "Integrated AI-assisted recommendations with a local fallback.",
      "Added authentication, member approval and social functionality.",
      "Deployed the frontend and backend through a serverless Cloudflare architecture.",
    ],
  },


  /* ====================================================================== */
  /* 04. Z-IMAGE TURBO LORA                                                 */
  /* ====================================================================== */

  "z-image-turbo-lora": {
    intro:
      "A complete LoRA fine-tuning workflow for adapting the Z-Image Turbo image model to custom image-to-image generation tasks. The training notebook is designed for Kaggle GPU environments and uses paired image-caption data to teach the model a specific visual pattern.",

    problem:
      "Pretrained image-generation models provide broad visual capabilities, but adapting them to a specific visual style or custom dataset requires additional training. Full-model fine-tuning can be resource-intensive, particularly in constrained GPU environments.",

    solution:
      "I implemented a LoRA-based fine-tuning workflow using a custom paired image-caption dataset. The notebook prepares the dataset, initializes the model, performs adapter training on Kaggle Tesla T4 GPUs, generates validation samples and saves checkpoints that can be resumed or shared.",

    features: [
      {
        title: "LoRA fine-tuning",
        description:
          "Uses Low-Rank Adaptation to train a model-specific adapter rather than relying on full-model fine-tuning.",
      },
      {
        title: "Custom paired dataset",
        description:
          "Uses images with corresponding caption files containing descriptive text and a trigger word.",
      },
      {
        title: "Kaggle GPU workflow",
        description:
          "Designed to run in Kaggle notebooks with Tesla T4 GPU acceleration.",
      },
      {
        title: "Automated checkpoint saving",
        description:
          "Saves training checkpoints to preserve model progress.",
      },
      {
        title: "Training recovery",
        description:
          "Supports resuming training from previously saved checkpoints.",
      },
      {
        title: "Validation sampling",
        description:
          "Generates samples during training to inspect how the learned visual pattern develops.",
      },
      {
        title: "Reusable model adapter",
        description:
          "Produces a LoRA checkpoint that can be shared and reused independently of the training notebook.",
      },
    ],

    implementation: [
      {
        title: "Dataset preparation",
        description:
          "Prepared a paired image-caption dataset based on the Indian Paintings Dataset. Each image has a corresponding text file containing its caption and trigger word.",

        bullets: [
          "Select and curate high-quality images",
          "Remove duplicate images",
          "Maintain matching image and caption filenames",
          "Add descriptive captions and trigger words",
          "Package the dataset for Kaggle",
        ],
      },
      {
        title: "Training environment",
        description:
          "Configured the training notebook to run in a Kaggle GPU environment with the required model and dataset setup.",

        bullets: [
          "Kaggle Notebook execution",
          "Tesla T4 GPU acceleration",
          "Dataset extraction and initialization",
          "Z-Image Turbo model setup",
        ],
      },
      {
        title: "LoRA training",
        description:
          "Implemented the adapter fine-tuning workflow for the paired image-caption dataset. The trigger word associates generated outputs with the visual pattern represented in the training data.",

        bullets: [
          "LoRA-based model adaptation",
          "Custom image-caption training data",
          "Trigger-word conditioning",
          "Image-to-image generation workflow",
        ],
      },
      {
        title: "Checkpoint and validation management",
        description:
          "Added checkpoint persistence and validation sampling so that training progress can be inspected and resumed.",

        bullets: [
          "Automatic checkpoint saving",
          "Resume training from checkpoints",
          "Periodic validation sample generation",
          "Export of trained adapter weights",
        ],
      },
    ],

    outcomes: [
      "Created a reproducible LoRA fine-tuning notebook for Z-Image Turbo.",
      "Adapted the model using a custom paired image-caption dataset.",
      "Generated validation samples to observe the learned visual pattern.",
      "Published the trained Gond painting LoRA checkpoint on Hugging Face.",
    ],

    gallery: [
      {
        src: loraDataset,
        alt: "Custom image-caption dataset preparation",
      },
      {
        src: loraOutput,
        alt: "Some Output generated using the trained adapter",
      },
      {
        src: loraSamples,
        alt: "Generated validation samples from the trained LoRA adapter",
      },
    ],
  },



  /* ====================================================================== */
  /* 05. FFMPEG VIDEO PROCESSOR                                             */
  /* ====================================================================== */

  "ffmpeg-video-processor": {
    intro:
      "A Flask-based web application for video trimming, multi-cut editing, previewing, merging, codec conversion and compression. The application uses FFmpeg to process uploaded media and provides controls for selecting segments and configuring export settings.",

    problem:
      "Basic video editing often requires installing complex desktop editing software, even for simple operations such as trimming, combining clips or changing compression settings. Processing multiple clips or previewing the exact portions to retain can also be cumbersome.",

    solution:
      "I developed a web-based video processing application that provides a unified interface for editing and exporting media. Users can select time ranges, preview the portions that will be retained, configure codecs and compression settings, merge videos and perform batch operations through an FFmpeg-powered backend.",

    features: [
      {
        title: "Timeline-based trimming",
        description:
          "Allows users to select video segments through a timeline interface and trim unwanted portions.",
      },
      {
        title: "Multi-cut editing",
        description:
          "Supports multiple kept and removed segments in one video editing workflow.",
      },
      {
        title: "Final output preview",
        description:
          "Provides a preview player that plays the retained portions while automatically skipping cut ranges.",
      },
      {
        title: "Video compression",
        description:
          "Supports configurable compression settings, including CRF-based quality control.",
      },
      {
        title: "Codec and container conversion",
        description:
          "Allows users to change video and audio codecs and convert media containers.",
      },
      {
        title: "Video merging",
        description:
          "Combines multiple video files using shared or individually configured export settings.",
      },
      {
        title: "Batch processing",
        description:
          "Supports processing multiple files with concurrency control and shared or individual presets.",
      },
      {
        title: "Temporary file cleanup",
        description:
          "Handles temporary processing files and includes automatic cleanup functionality.",
      },
    ],

    implementation: [
      {
        title: "Flask web application",
        description:
          "Built a Flask application to handle file uploads, editing requests, processing operations and output delivery.",

        bullets: [
          "Python and Flask",
          "Browser-based interface",
          "Media upload and processing requests",
          "User feedback and error handling",
        ],
      },
      {
        title: "FFmpeg processing engine",
        description:
          "Used FFmpeg and FFprobe as the underlying media-processing tools for video manipulation and media inspection.",

        bullets: [
          "Video trimming and segment extraction",
          "Video and audio codec conversion",
          "Container conversion",
          "CRF-based compression",
        ],
      },
      {
        title: "Timeline and preview logic",
        description:
          "Implemented a timeline-driven editing workflow that lets users specify the portions of a video to retain and preview the final sequence before export.",

        bullets: [
          "Timeline-based segment selection",
          "Multiple cut ranges",
          "Playback and seek controls",
          "Automatic skipping of removed segments in the final preview",
        ],
      },
      {
        title: "Batch operations and merging",
        description:
          "Extended the processing interface to handle multiple videos and combine clips with configurable presets.",

        bullets: [
          "Batch processing",
          "Concurrency control",
          "Shared or individual presets",
          "Video merger workflow",
        ],
      },
      {
        title: "Application reliability",
        description:
          "Added validation and cleanup mechanisms to handle processing errors and temporary media files.",

        bullets: [
          "FFmpeg and FFprobe dependency checks",
          "Supported-format validation",
          "Disk-space and processing error feedback",
          "Temporary file cleanup",
        ],
      },
    ],

    outcomes: [
      "Combined trimming, multi-cut editing and compression in one web application.",
      "Added a preview mechanism for the retained portions of edited videos.",
      "Integrated codec and container conversion functionality.",
      "Extended the application to support batch processing and video merging.",
    ],

    gallery: [
      {
        src: videoMainInterface,
        alt: "Main video editing interface",
      },
      {
        src: videoCodec,
        alt: "Video codec and container conversion settings",
      },
      {
        src: videoBatch,
        alt: "Video batch processing and export settings",
      },
    ],
  },


  /* ====================================================================== */
  /* 06. PORTFOLIO WEBSITE                                                  */
  /* ====================================================================== */

  "portfolio-website": {
    intro:
      "A personal portfolio platform built with React, TypeScript and Vite to present my AI, machine learning, software engineering projects and development experience. The application uses a component-driven structure, curated project data and Cloudflare Pages Functions for server-side functionality.",

    problem:
      "A technical portfolio should do more than list project names and technology badges. It should provide a structured way to explore engineering work, understand implementation decisions and find the source code or deployed applications.",

    solution:
      "I built a responsive, data-driven portfolio with dedicated sections for projects, skills, experience, education, resume and contact information. The portfolio also includes a Gemini-powered chatbot served through a Cloudflare Pages Function, allowing visitors to ask questions about the information maintained in the portfolio knowledge base.",

    features: [
      {
        title: "Responsive portfolio",
        description:
          "Provides a responsive interface for viewing professional information, projects and contact details across different screen sizes.",
      },
      {
        title: "Curated project catalogue",
        description:
          "Uses structured project data to control project ordering, descriptions, featured status, technology tags and external links.",
      },
      {
        title: "Project case studies",
        description:
          "Provides individual project routes for explaining project goals, features, implementation and outcomes.",
      },
      {
        title: "Professional profile",
        description:
          "Organizes education, internship experience, skills, certifications and achievements into dedicated sections.",
      },
      {
        title: "AI portfolio assistant",
        description:
          "Integrates a Gemini-powered chatbot that answers questions using the curated portfolio knowledge base.",
      },
      {
        title: "Server-side AI integration",
        description:
          "Uses Cloudflare Pages Functions to call Gemini without exposing the API key in browser-side code.",
      },
      {
        title: "Contact form",
        description:
          "Provides a contact form through Web3Forms for receiving messages from visitors.",
      },
    ],

    implementation: [
      {
        title: "Frontend architecture",
        description:
          "Developed the website using React and TypeScript with Vite as the build tool and Tailwind CSS for styling.",

        bullets: [
          "React and TypeScript",
          "Vite development and build pipeline",
          "Tailwind CSS",
          "Reusable UI components",
          "Framer Motion animations",
          "React Router navigation",
        ],
      },
      {
        title: "Data-driven content",
        description:
          "Separated portfolio content from presentation components so personal information, projects and technical skills can be maintained in dedicated data modules.",

        bullets: [
          "Structured project catalogue",
          "Separate profile and experience data",
          "Reusable skills and certification data",
          "Typed project and content interfaces",
        ],
      },
      {
        title: "AI chatbot",
        description:
          "Created a portfolio assistant that uses Gemini to answer questions about approved portfolio information.",

        bullets: [
          "Gemini API integration",
          "Cloudflare Pages Function backend",
          "Server-side API key configuration",
          "Curated portfolio knowledge base",
          "Request validation and response handling",
        ],
      },
      {
        title: "Deployment and infrastructure",
        description:
          "Configured the application for deployment through Cloudflare Pages, including server-side Pages Functions for the chatbot.",

        bullets: [
          "Cloudflare Pages hosting",
          "Cloudflare Pages Functions",
          "Environment variables and encrypted secrets",
          "Git-based deployment workflow",
        ],
      },
      {
        title: "Quality and maintainability",
        description:
          "Added project-level validation and development tooling to support maintainable portfolio updates.",

        bullets: [
          "TypeScript type checking",
          "ESLint",
          "Vitest",
          "Prettier",
          "Reusable component architecture",
        ],
      },
    ],

    outcomes: [
      "Created a centralized platform for presenting my engineering work and professional profile.",
      "Implemented reusable project detail pages and structured project metadata.",
      "Integrated a portfolio-specific AI assistant through a server-side function.",
      "Deployed the application using Cloudflare Pages.",
    ],
  },


  /* ====================================================================== */
  /* 07. PDF RAG WITH GEMINI                                                */
  /* ====================================================================== */

  "pdf-rag-gemini": {
    intro:
      "An end-to-end PDF question-answering application built using Retrieval-Augmented Generation. It combines a Streamlit interface, FastAPI backend, Inngest workflow orchestration, LlamaIndex document processing, Gemini embeddings and Qdrant vector search.",

    problem:
      "Extracting information from long PDF documents manually is inefficient. A question-answering system needs to extract the document's content, organize it into searchable chunks and retrieve the most relevant context before generating a useful answer.",

    solution:
      "I built a PDF RAG workflow where users upload documents through Streamlit. PDF loading and chunking are handled with LlamaIndex, embeddings are generated using Google Gemini and stored in Qdrant, and questions are answered using retrieved document context and Gemini generation. Inngest coordinates the ingestion and query workflows through the FastAPI application.",

    features: [
      {
        title: "PDF upload",
        description:
          "Provides a Streamlit interface for uploading PDF documents for processing.",
      },
      {
        title: "Document extraction",
        description:
          "Uses LlamaIndex document loading and chunking functionality to prepare PDF content for retrieval.",
      },
      {
        title: "Gemini embeddings",
        description:
          "Generates vector representations of document chunks using Google Gemini models.",
      },
      {
        title: "Qdrant vector storage",
        description:
          "Stores document embeddings in Qdrant for similarity search.",
      },
      {
        title: "Contextual question answering",
        description:
          "Retrieves relevant chunks from the indexed document and uses Gemini to generate answers.",
      },
      {
        title: "Workflow orchestration",
        description:
          "Uses Inngest to organize document ingestion and query processing workflows.",
      },
      {
        title: "Modular backend components",
        description:
          "Separates API handling, document loading, vector storage and request/response models into dedicated modules.",
      },
    ],

    implementation: [
      {
        title: "Streamlit frontend",
        description:
          "Created a lightweight interface for document upload and interaction with the question-answering system.",

        bullets: [
          "PDF file upload",
          "Document processing interaction",
          "Question submission",
          "Displaying generated answers",
        ],
      },
      {
        title: "FastAPI backend",
        description:
          "Used FastAPI as the application backend and API layer for exposing the ingestion and query workflows.",

        bullets: [
          "Python-based API application",
          "Inngest integration",
          "Workflow handler endpoints",
          "Structured request and response models using Pydantic",
        ],
      },
      {
        title: "PDF loading and embedding generation",
        description:
          "Implemented document loading and chunk preparation through LlamaIndex, followed by Gemini-powered embedding generation.",

        bullets: [
          "PDF document loading",
          "Text chunking",
          "Gemini embedding generation",
          "Preparation of vectors for storage",
        ],
      },
      {
        title: "Vector database and retrieval",
        description:
          "Integrated Qdrant as the vector storage and similarity-search layer for the indexed PDF content.",

        bullets: [
          "Qdrant vector database",
          "Document embedding storage",
          "Similarity-based retrieval",
          "Retrieved context for answer generation",
        ],
      },
      {
        title: "Workflow execution",
        description:
          "Integrated Inngest to coordinate the ingestion and query workflows, keeping the processing logic organized across application components.",

        bullets: [
          "Inngest development server",
          "Ingestion workflow",
          "Query workflow",
          "FastAPI workflow integration",
        ],
      },
    ],

    outcomes: [
      "Built a complete PDF question-answering application.",
      "Integrated document loading, chunking, embeddings and vector retrieval.",
      "Connected FastAPI with Inngest for workflow orchestration.",
      "Provided an interactive Streamlit interface for document-based conversations.",
    ],

    gallery: [
      {
        src: pdfRagIngest,
        alt: "PDF document upload and ingestion workflow",
      },
      {
        src: pdfRagChat,
        alt: "PDF question-answering streamlit interface",
      },
      {
        src: pdfRagQuery,
        alt: "Document query and retrieval workflow",
      },
    ],
  },



  /* ====================================================================== */
  /* 08. MACRO AUTOMATION RECORDER                                          */
  /* ====================================================================== */

  "macro-automation-recorder": {
    intro:
      "A Python-based Windows automation tool that records mouse and keyboard actions and replays them with configurable timing and playback speed. It includes input filtering, click-target verification, emergency abort controls and an optional graphical interface.",

    problem:
      "Repeated desktop workflows often require performing the same mouse and keyboard actions multiple times. Simple macro recorders can be unreliable when they capture excessive mouse movement, replay actions at unsuitable speeds or execute clicks when the interface has changed.",

    solution:
      "I developed a record-and-replay automation utility with timing controls and safety features. It captures mouse and keyboard events, filters unnecessary movement, stores the sequence in JSON and replays the actions with configurable speed and verification controls.",

    features: [
      {
        title: "Mouse and keyboard recording",
        description:
          "Captures user input events for later playback, including mouse movement, clicks and keyboard actions.",
      },
      {
        title: "Noise-filtered mouse movement",
        description:
          "Uses distance and interval thresholds to filter unnecessary mouse movement events.",
      },
      {
        title: "Configurable playback speed",
        description:
          "Supports speed multipliers and timing controls for adjusting how recorded actions are replayed.",
      },
      {
        title: "JSON macro storage",
        description:
          "Saves recorded macro sequences in JSON format for later reuse.",
      },
      {
        title: "Safe-click verification",
        description:
          "Captures a small snapshot around recorded click locations and checks the target before replaying the click.",
      },
      {
        title: "Replay safety controls",
        description:
          "Supports aborting playback using F8 or moving the mouse to the top-left corner.",
      },
      {
        title: "Optional graphical interface",
        description:
          "Provides a GUI mode with recording controls, countdown buffer and configurable stop hotkeys.",
      },
      {
        title: "Sensitive-key masking",
        description:
          "Offers an option to mask sensitive key combinations such as the Windows key and Alt+Tab during recording.",
      },
    ],

    implementation: [
      {
        title: "Input event capture",
        description:
          "Implemented mouse and keyboard event recording to capture the sequence of desktop interactions.",

        bullets: [
          "Mouse movement and click capture",
          "Keyboard event capture",
          "Event sequence tracking",
          "Configurable recording controls",
        ],
      },
      {
        title: "Movement filtering and timing",
        description:
          "Added filtering logic to reduce unnecessary mouse movement events while retaining the timing information required for replay.",

        bullets: [
          "Minimum movement distance threshold",
          "Minimum movement interval threshold",
          "Accurate event timing",
          "Configurable playback speed multiplier",
        ],
      },
      {
        title: "Macro persistence",
        description:
          "Uses JSON files to store recorded macro sequences so they can be loaded and replayed later.",

        bullets: [
          "JSON-based macro storage",
          "Configurable output filename",
          "Replay configuration",
          "Support for repeated playback",
        ],
      },
      {
        title: "Click verification",
        description:
          "Added a verification mechanism that compares a recorded snapshot around a click location with the current interface before executing the action.",

        bullets: [
          "Local snapshot capture around click targets",
          "Replay-time target verification",
          "Retry, skip or abort options when a target does not match",
        ],
      },
      {
        title: "GUI and safety controls",
        description:
          "Implemented optional graphical controls and emergency stop mechanisms to make automation easier to manage.",

        bullets: [
          "Optional GUI mode",
          "Recording countdown buffer",
          "Configurable stop hotkey",
          "F8 emergency abort",
          "PyAutoGUI top-left fail-safe",
          "Optional sensitive-key masking",
        ],
      },
    ],

    outcomes: [
      "Created a reusable mouse and keyboard record-and-replay utility.",
      "Added movement filtering and configurable playback timing.",
      "Implemented click-target verification to reduce accidental interactions.",
      "Added emergency abort mechanisms and optional GUI controls.",
      "Enabled persistence of recorded automation sequences through JSON files.",
    ],

    gallery: [
      {
        src: macroRecorder,
        alt: "Macro recorder graphical interface",
      },
      {
        src: macroPlayback,
        alt: "Recorded mouse and keyboard action playback",
      },
    ],
  },


  "modelops-platform": {
    intro:
      "ModelOps is a full-stack MLOps platform designed to bring the machine learning lifecycle into a unified workspace. It combines a React and TypeScript frontend with a self-hosted FastAPI execution runtime. The platform connects dataset management, preprocessing, model experimentation, MLflow model registration, inference, drift monitoring and containerized deployment. The frontend is deployed on Cloudflare Workers, while datasets, model training and serving infrastructure remain on the user's local machine. The public deployment includes a read-only preview mode.",

    problem:
      "Building and operating machine learning models involves multiple disconnected stages, including dataset preparation, preprocessing, experimentation, model versioning, inference and production monitoring. Managing these stages through separate tools makes it difficult to maintain reproducibility, track model lineage and manage deployments consistently. This becomes particularly challenging when the infrastructure and computational resources are intended to remain locally controlled.",

    solution:
      "I developed ModelOps as a unified workspace that connects the complete machine learning workflow through a modular architecture. A React-based frontend communicates with a locally running FastAPI runtime, which coordinates dataset operations, background training, MLflow integration, model inference, monitoring and deployment lifecycle management. Docker Compose orchestrates the infrastructure, while a dedicated serving controller manages isolated model-serving containers. This architecture allows the frontend to be hosted independently without moving datasets or model execution to a cloud backend.",

    features: [
      {
        title: "Dataset management and profiling",
        description:
          "Supports CSV dataset uploads, dataset management, record previews and column-level profiling, including missing values, uniqueness, inferred data types and distribution summaries.",
      },
      {
        title: "Data preprocessing and lineage",
        description:
          "Provides configurable preprocessing for classification and regression tasks, including feature selection, missing-value imputation, scaling, categorical encoding and train-test splitting. Saves fitted preprocessing pipelines as versioned, checksum-validated artifacts and tracks dataset lineage.",
      },
      {
        title: "Automated model experimentation",
        description:
          "Runs candidate machine learning estimators asynchronously through Celery workers, using configurable cross-validation and model-selection metrics for classification and regression tasks.",
      },
      {
        title: "MLflow experiment tracking",
        description:
          "Logs experiment parameters, evaluation metrics, selected models and model artifacts to MLflow for centralized experiment tracking and comparison.",
      },
      {
        title: "Model registry and version management",
        description:
          "Supports registering trained models, inspecting model versions, managing aliases, archiving and restoring versions, and selecting registered models for inference or deployment.",
      },
      {
        title: "Versioned model inference",
        description:
          "Runs predictions against registered model versions or aliases and reuses the exact saved preprocessing artifact associated with training to transform incoming feature data consistently.",
      },
      {
        title: "Model monitoring and drift detection",
        description:
          "Uses reference baselines and Evidently-based analysis to evaluate recent inference data, generate feature-level and prediction-drift reports, and retain monitoring history.",
      },
      {
        title: "Containerized model deployment",
        description:
          "Creates independent model-serving containers from registered model versions and supports deployment creation, start, stop, restart, deletion and readiness checks.",
      },
      {
        title: "Deployment observability",
        description:
          "Provides deployment health information, container logs and live resource metrics. Serving containers use configurable CPU, memory and process limits.",
      },
      {
        title: "Local runtime connectivity",
        description:
          "Connects the hosted frontend to a user's local runtime through browser pairing, session authentication and remembered-device credentials. Includes a read-only preview workspace for exploring the interface.",
      },
    ],

    implementation: [
      {
        title: "Frontend workspace",
        description:
          "Developed a component-driven React and TypeScript application that organizes the ML lifecycle into a unified workspace.",
        bullets: [
          "React 19 and TypeScript",
          "Vite and Tailwind CSS 4",
          "Dataset, preprocessing and lineage workspaces",
          "Training and experiment interfaces",
          "Model registry and inference workspaces",
          "Deployment and monitoring dashboards",
          "Cloudflare Workers frontend deployment",
        ],
      },
      {
        title: "Local API and runtime architecture",
        description:
          "Implemented a FastAPI-based local runtime that coordinates the platform's operations and exposes versioned APIs to the frontend. Added browser pairing and authenticated runtime sessions.",
        bullets: [
          "Python 3.13 and FastAPI",
          "Pydantic request and response schemas",
          "Browser pairing and remembered-device authentication",
          "PostgreSQL and SQLAlchemy",
          "Runtime health and recovery mechanisms",
        ],
      },
      {
        title: "Dataset and preprocessing pipeline",
        description:
          "Built dataset ingestion, profiling and reproducible preprocessing workflows. Preprocessing is fitted on the training split before being applied to held-out test data, avoiding preprocessing leakage.",
        bullets: [
          "CSV upload and dataset profiling",
          "Pandas and scikit-learn",
          "Numeric and categorical feature handling",
          "Imputation, scaling and one-hot encoding",
          "Configurable train-test splitting",
          "Versioned and checksum-validated preprocessing artifacts",
          "Dataset lineage tracking",
        ],
      },
      {
        title: "Background training and experiment tracking",
        description:
          "Implemented asynchronous training workflows using Celery and RabbitMQ. Candidate estimators are evaluated through cross-validation, and the selected model is evaluated on the held-out test dataset before its experiment information and artifacts are logged.",
        bullets: [
          "Celery background workers",
          "RabbitMQ message broker",
          "Classification and regression estimators",
          "Configurable cross-validation",
          "Accuracy, precision, recall and F1 metrics",
          "MAE, RMSE and R-squared metrics",
          "MLflow experiment tracking",
        ],
      },
      {
        title: "Model registry and inference",
        description:
          "Integrated MLflow Model Registry with model version management and connected registered models to the inference pipeline. The inference service applies the saved preprocessing artifact before generating predictions.",
        bullets: [
          "Model registration and version management",
          "Model aliases and champion selection",
          "Model archival and restoration",
          "Registered-version inference",
          "Prediction batch telemetry and latency tracking",
        ],
      },
      {
        title: "Containerized serving infrastructure",
        description:
          "Designed a separate model-serving application and serving controller for managing model containers through a restricted Docker API access layer.",
        bullets: [
          "Independent FastAPI serving image",
          "Serving controller and Docker API guard",
          "Docker Engine integration",
          "Isolated model-serving network",
          "Start, stop, restart and recovery operations",
          "CPU, memory and process resource limits",
          "Container readiness and health checks",
          "Runtime logs and resource metrics",
        ],
      },
      {
        title: "Monitoring and infrastructure orchestration",
        description:
          "Implemented reference-based drift analysis and orchestrated the supporting infrastructure through Docker Compose. MLflow artifacts are stored using an S3-compatible object-storage service.",
        bullets: [
          "Evidently-based drift analysis",
          "Feature-level and prediction-drift reports",
          "PostgreSQL metadata persistence",
          "RustFS S3-compatible artifact storage",
          "Docker Compose infrastructure",
          "Separate control-plane and serving networks",
          "GitHub Actions CI workflows",
        ],
      },
    ],

    outcomes: [
      "Built a unified workspace covering dataset management, preprocessing, experimentation, model registration, inference, monitoring and deployment.",
      "Implemented reusable preprocessing artifacts and dataset lineage to support reproducible model workflows.",
      "Integrated asynchronous training with cross-validation and MLflow experiment tracking.",
      "Connected model registry versions to inference and independent containerized serving environments.",
      "Implemented deployment lifecycle management with health checks, resource restrictions, logs and runtime metrics.",
      "Established a self-hosted execution architecture with a separately deployed frontend.",
    ],
  },

};
