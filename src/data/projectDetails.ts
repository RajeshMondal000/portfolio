
import type { ProjectCaseStudy } from "../types";

import ragBackendImage from "../assets/images/projects/Multimodal-RAG-Backend.jpg";
import ragFrontendImage from "../assets/images/projects/Multimodal-RAG-Frontend.png";

export const projectDetails: Partial<Record<string, ProjectCaseStudy>> = {
  "multimodal-rag-system": {
    intro:
      "The Multimodal RAG System brings document ingestion, semantic retrieval and conversational question answering together in one application. It consists of a React frontend and a serverless API backend, with Gemini handling embedding and generation tasks and Qdrant storing vectors.",

    problem:
      "Information is often distributed across PDFs, office documents, spreadsheets and images. A useful document assistant needs to accept these different formats, extract searchable content and ground its answers in uploaded material rather than treating every question as a generic chat prompt.",

    solution:
      "The application provides a multi-format upload and chat interface backed by a serverless ingestion and retrieval pipeline. Uploaded content is parsed, converted into text, divided into chunks, embedded with Gemini and stored in Qdrant. A question triggers semantic retrieval, after which the retrieved context is passed to Gemini to generate a response.",

    features: [
      {
        title: "Multi-format ingestion",
        description:
          "Accepts PDF, DOCX, TXT, CSV, XLSX and image uploads through the application.",
      },
      {
        title: "Document parsing and extraction",
        description:
          "Uses a parser factory for file-specific processing, with OCR and Gemini Vision support for image content.",
      },
      {
        title: "Semantic retrieval",
        description:
          "Creates Gemini embeddings for document chunks and stores the vectors in Qdrant for similarity search.",
      },
      {
        title: "Two chat modes",
        description:
          "Document Only keeps answers grounded in retrieved document context. Document + AI allows additional explanatory knowledge while keeping the uploaded document as the primary source.",
      },
      {
        title: "Conversation management",
        description:
          "The frontend supports multiple chats per document and persistent chat history.",
      },
      {
        title: "Serverless operations",
        description:
          "The backend uses Cloudflare KV for rate limiting and Cron Triggers to clean up expired document vectors and metadata.",
      },
    ],

    architecture: [
      {
        title: "File upload",
        description:
          "A user uploads a supported document or image through the React application.",
      },
      {
        title: "Parser factory",
        description:
          "The backend selects the appropriate parser based on the uploaded file format.",
      },
      {
        title: "Content extraction",
        description:
          "Text is extracted from documents, while image inputs use OCR and Gemini Vision processing.",
      },
      {
        title: "Chunk generation",
        description:
          "Extracted content is divided into chunks suitable for retrieval.",
      },
      {
        title: "Gemini embeddings",
        description:
          "The embedding model converts document chunks into vector representations.",
      },
      {
        title: "Qdrant vector database",
        description:
          "The generated vectors are stored in Qdrant for semantic similarity search.",
      },
      {
        title: "Question and retrieval",
        description:
          "A user question is embedded and used to retrieve relevant document context.",
      },
      {
        title: "Prompt and generation",
        description:
          "Retrieved chunks are passed through a prompt builder to Gemini for the final answer.",
      },
    ],

    implementation: [
      {
        title: "Serverless API backend",
        description:
          "The backend is built with TypeScript, Hono and Cloudflare Workers. It exposes APIs for document ingestion, semantic search and conversational question answering.",

        bullets: [
          "REST API built with Hono",
          "Cloudflare Workers runtime",
          "Cloudflare KV bindings for rate limiting and document metadata",
        ],
      },
      {
        title: "Document processing pipeline",
        description:
          "An uploaded file is routed to the appropriate parser. Extracted content is normalized into text, divided into chunks and prepared for embedding generation.",

        bullets: [
          "PDF, DOCX, TXT, CSV and XLSX parsing",
          "Image processing using OCR and Gemini Vision",
          "Semantic chunk generation",
        ],
      },
      {
        title: "Retrieval and response generation",
        description:
          "Gemini embeddings and Qdrant provide the semantic retrieval layer. Retrieved context is combined with the selected chat mode to construct the prompt sent to Gemini.",

        bullets: [
          "Vector storage and similarity search with Qdrant",
          "Document Only and Document + AI response modes",
          "Chat history support",
        ],
      },
      {
        title: "Frontend application",
        description:
          "The companion React application handles document uploads, document management and chat sessions, connecting to the backend API.",

        bullets: [
          "React, TypeScript, Vite and Tailwind CSS",
          "Upload progress and document management",
          "Markdown rendering for assistant responses",
          "Multiple chat sessions per document",
        ],
      },
      {
        title: "Lifecycle and request controls",
        description:
          "The backend includes operational controls to limit request volume and remove expired document data.",

        bullets: [
          "Cloudflare KV-based rate limiting",
          "Cron Trigger for expired-document cleanup",
          "Deletion of expired vectors from Qdrant and associated metadata",
        ],
      },
    ],

    outcomes: [
      "A single application flow for uploading and querying multiple document formats.",
      "Two response modes for strict document-grounded answers or document-led explanations.",
      "A separate serverless API and React client that can be maintained independently.",
      "Automated request limiting and cleanup for document data stored by the application.",
    ],

    gallery: [
      {
        src: ragBackendImage,
        alt: "Multimodal RAG backend project preview",
      },
      {
        src: ragFrontendImage,
        alt: "Multimodal RAG frontend application preview",
      },
    ],

    // Add the actual demo recording later.
    //
    // YouTube:
    // video: {
    //   kind: "youtube",
    //   src: "https://www.youtube.com/embed/YOUR_VIDEO_ID",
    //   title: "Multimodal RAG System demonstration",
    // },
    //
    // MP4:
    // video: {
    //   kind: "mp4",
    //   src: "/videos/multimodal-rag-demo.mp4",
    //   title: "Multimodal RAG System demonstration",
    // },
  },
};
