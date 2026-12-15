import pdfRagIngest from "../../assets/images/project-gallery/ingest.webp";
import pdfRagChat from "../../assets/images/project-gallery/streamlit.webp";
import pdfRagQuery from "../../assets/images/project-gallery/query.webp";
import type { ProjectCaseStudy } from "../../types";

export const pdfRagGemini: ProjectCaseStudy = {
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
};
