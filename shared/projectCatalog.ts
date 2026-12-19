export interface ProjectCatalogEntry {
    id: number;
    slug: string;
    githubRepo: string;
    title: string;
    category: string;
    description: string;
    technologies: string[];
    github?: string;
    demo?: string;
    links?: {
        label: string;
        url: string;
    }[];
    featured: boolean;
    status: "Completed" | "In Progress";
    highlights: string[];
}

export const projectCatalog: ProjectCatalogEntry[] = [
    {
        id: 9,
        slug: "modelops-platform",
        githubRepo: "modelops-platform",
        title: "ModelOps: End-to-End MLOps Platform",
        category: "MLOps & Platform Engineering",
        description:
            "An end-to-end MLOps workspace for managing datasets, building reproducible preprocessing pipelines, training and evaluating models, registering model versions, running inference, monitoring drift, and deploying models in isolated containers.",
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
        id: 3,
        slug: "movie-hunt",
        githubRepo: "movie-hunt",
        title: "Movie Hunt: Movie & Anime Discovery Platform",
        category: "Full Stack & AI",
        description:
            "A full-stack discovery platform combining movie and anime catalogues, personal watchlists, reviews, social recommendations and Gemini-assisted discovery.",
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
        id: 2,
        slug: "attendify-smart-attendance",
        githubRepo: "Smart-Attendance-System",
        title: "Attendify: AI Smart Attendance System",
        category: "Computer Vision",
        description:
            "An attendance platform that processes classroom videos and uses face recognition to identify enrolled students and prepare attendance records.",
        github: "https://github.com/RajeshMondal000/Smart-Attendance-System",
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
            "Multi-face recognition from classroom video",
            "Student enrollment and cloud-backed attendance records",
            "Automated attendance reporting",
        ],
    },


    {
        id: 10,
        slug: "spatial-sketch",
        githubRepo: "spatial-sketch",
        title: "Spatial Sketch: Gesture-Controlled 3D Workspace",
        category: "Computer Vision & 3D Interaction",

        description:
            "A browser-based 3D spatial interaction studio that uses real-time hand tracking and camera input to let users draw, create, and manipulate objects in a virtual 3D environment.",

        github:
            "https://github.com/RajeshMondal000/spatial-sketch",

        demo:
            "https://spatial-sketch.rjmn.workers.dev/",

        technologies: [
            "React",
            "TypeScript",
            "Three.js",
            "MediaPipe",
            "ONNX Runtime Web",
            "Cloudflare Workers",
        ],

        featured: true,
        status: "Completed",

        highlights: [
            "Real-time hand tracking and gesture-controlled object manipulation",
            "Spatial drawing with multiple 2D drawing tools and 3D primitives",
            "GLB and self-contained GLTF model importing",
            "Scene management with grouping, duplication, deletion and object locking",
            "Monocular and palm-based calibration with optional experimental depth estimation",
        ],
    },


    {
        id: 4,
        slug: "z-image-turbo-lora",
        githubRepo: "LoRA-Training-Notebook-for-Z-Image-Turbo",
        title: "Z-Image Turbo LoRA Fine-Tuning Pipeline",
        category: "Model Fine-Tuning",
        description:
            "A Kaggle-ready LoRA fine-tuning workflow that adapts Z-Image Turbo to custom visual styles using paired image-caption data, resumable checkpoints, and validation sampling.",
        github: "https://github.com/RajeshMondal000/lora-training-zimage-turbo",
        links: [
            {
                label: "Hugging Face Model Weights",
                url: "https://huggingface.co/RajeshMondal000/gond-painting-lora-ZImage",
            },
        ],
        technologies: [
            "Python",
            "PyTorch",
            "Diffusers",
            "Hugging Face",
            "Kaggle",
        ],
        featured: true,
        status: "Completed",
        highlights: [
            "Custom image-caption dataset with trigger-word conditioning",
            "LoRA training configured for Kaggle Tesla T4 GPUs",
            "Checkpoint saving and training recovery",
            "Validation samples and reusable adapter export",
        ],
    },

    {
        id: 5,
        slug: "ffmpeg-video-processor",
        githubRepo: "video-trimmer-compressor",
        title: "FFmpeg Video Processor",
        category: "Backend Engineering",
        description:
            "A Flask and FFmpeg video editing utility for timeline-based trimming, multi-cut previews, compression, format conversion, merging, and batch processing from the browser.",
        github: "https://github.com/RajeshMondal000/video-trimmer-compressor",
        technologies: [
            "Python",
            "Flask",
            "FFmpeg",
            "JavaScript",
        ],
        featured: true,
        status: "Completed",
        highlights: [
            "Timeline trimming with multiple cut ranges and retained-segment preview",
            "CRF-based compression and codec or container conversion",
            "Merge clips with shared or per-file export settings",
            "Batch processing with concurrency controls",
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
        github: "https://github.com/RajeshMondal000/portfolio",
        demo: "https://rajesh-mondal.pages.dev",
        technologies: [
            "React",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "Cloudflare Pages",
        ],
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
        github: "https://github.com/RajeshMondal000/mouse-keyboard-macro-recorder",
        technologies: [
            "Python",
            "PyAutoGUI",
            "Pynput",
            "Tkinter",
        ],
        featured: false,
        status: "Completed",
        highlights: [
            "Mouse and keyboard event recording",
            "Configurable playback loops and speed",
            "Desktop interface for managing recorded sequences",
        ],
    },
];

/**
 * Optional additional technical context for the chatbot.
 *
 * This is separate from frontend display data.
 * Projects do not need an entry here to appear in chatbot knowledge.
 */
export const projectAssistantContext: Record<string, string> = {
    "modelops-platform": `
    The frontend is deployed on Cloudflare Workers, while actual datasets,
    model training and ML execution remain on the user's local machine.

    The local runtime uses FastAPI and PostgreSQL. Celery and RabbitMQ
    coordinate asynchronous training jobs. MLflow handles experiment
    tracking and model registration, while RustFS provides S3-compatible
    artifact storage.

    The platform includes reusable preprocessing artifacts, dataset
    lineage, cross-validation, versioned inference and Evidently-based
    drift monitoring.

    Model deployments use a separate serving application, a serving
    controller and a restricted Docker API guard. The controller manages
    isolated containers with resource limits, readiness checks, logs
    and resource metrics.

    The public frontend includes a read-only preview mode. Real ML
    operations require a connected local runtime.
  `,

    "multimodal-rag-system": `
    The system has a React frontend and a serverless backend built with
    Cloudflare Workers and Hono. It supports PDF, DOCX, TXT, CSV, XLSX
    and image ingestion, document parsing, OCR, Gemini Vision processing,
    semantic chunking, Gemini embeddings and Qdrant vector search.

    It provides Document Only and Document + AI chat modes. The backend
    also uses Cloudflare KV for rate limiting and scheduled cleanup
    of expired documents.
  `,

    "attendify-smart-attendance": `
    The system uses RetinaFace through InsightFace for face detection
    and ArcFace for facial embeddings and identity matching.

    Students are enrolled using multiple reference photographs.
    OpenCV processes classroom video frames, recognizes enrolled
    students and generates annotated video output.

    Firebase Firestore stores student information and attendance
    records. The workflow also generates attendance reports.
  `,

    "movie-hunt": `
    The platform integrates TMDB for movie discovery and Kitsu for anime
    catalogues. It includes search, watchlists, ratings, reviews, social
    recommendations and Gemini-assisted discovery.

    The frontend uses React and TypeScript. The backend uses Hono on
    Cloudflare Workers, Cloudflare D1, Drizzle ORM and Better Auth.
  `,


    "spatial-sketch": `
    Spatial Sketch is a browser-based 3D spatial interaction studio
    built using React, TypeScript and Three.js.

    It uses MediaPipe Tasks Vision for real-time hand tracking
    and gesture recognition.

    Users can interact with objects using pinch gestures,
    draw directly in 3D space, create 3D primitives,
    import GLB and self-contained GLTF models, and manage
    objects through the scene manager.

    Two-hand interaction supports coordinated object
    movement, scaling and rotation.

    The drawing system includes pen, line, circle, rectangle,
    square, triangle, ellipse, arc, polyline, spiral and eraser tools.

    The application also includes monocular and palm-based
    camera calibration.

    Depth estimation, foreground segmentation and stereo
    calibration are optional experimental capabilities.

    The application is deployed on Cloudflare Workers.
`,


    "z-image-turbo-lora": `
    The training workflow uses paired images and caption files, including
    descriptive captions and a trigger word. It uses LoRA rather than
    full-model fine-tuning and is configured for Kaggle Tesla T4 GPU
    environments.

    It includes checkpoint saving, training recovery, validation
    sampling and export of reusable adapter weights.
  `,

    "ffmpeg-video-processor": `
    The Flask application uses FFmpeg and FFprobe for video processing.
    It supports timeline-based trimming, multi-cut editing, retained
    segment preview, codec and container conversion, CRF-based
    compression, video merging and batch processing.
  `,

    "pdf-rag-gemini": `
    The application uses Streamlit for its interface and FastAPI for
    backend APIs. LlamaIndex handles PDF loading and chunking, Google
    Gemini generates embeddings and responses, Qdrant handles vector
    storage and similarity retrieval, and Inngest orchestrates
    ingestion and query workflows.
  `,

    "macro-automation-recorder": `
    The Python desktop utility captures mouse and keyboard events,
    filters unnecessary mouse movement, stores macro sequences in JSON
    and replays actions with configurable timing and speed.

    It includes click-target verification, emergency abort controls,
    optional GUI controls and sensitive-key masking.
  `,

    "portfolio-website": `
    The portfolio is built with React, TypeScript, Vite and Tailwind CSS.
    It uses Cloudflare Pages for hosting and Pages Functions for
    server-side functionality, including its portfolio chatbot.
  `,
};
