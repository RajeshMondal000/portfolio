import type { ProjectCaseStudy } from "../../types";

export const multimodalRagSystem: ProjectCaseStudy = {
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

};
