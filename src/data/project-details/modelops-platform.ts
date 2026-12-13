import type { ProjectCaseStudy } from "../../types";

export const modelopsPlatform: ProjectCaseStudy = {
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
};
