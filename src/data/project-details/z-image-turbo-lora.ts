import loraDataset from "../../assets/images/project-gallery/lora-dataset.webp";
import loraOutput from "../../assets/images/project-gallery/lora-output.webp";
import loraSamples from "../../assets/images/project-gallery/lora-validation-samples.webp";
import type { ProjectCaseStudy } from "../../types";

export const zImageTurboLora: ProjectCaseStudy = {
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
};
