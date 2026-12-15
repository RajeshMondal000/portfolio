import videoMainInterface from "../../assets/images/project-gallery/vtc3.webp";
import videoCodec from "../../assets/images/project-gallery/vtc4.webp";
import videoBatch from "../../assets/images/project-gallery/vtc2.webp";
import type { ProjectCaseStudy } from "../../types";

export const ffmpegVideoProcessor: ProjectCaseStudy = {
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
};
