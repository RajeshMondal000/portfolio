import attendifyMenu from "../../assets/images/project-gallery/attendify-menu.webp";
import attendifyRecognition from "../../assets/images/project-gallery/attendify-recognition.webp";
import attendifyLive from "../../assets/images/project-gallery/attendify-live.webp";
import type { ProjectCaseStudy } from "../../types";

export const attendifySmartAttendance: ProjectCaseStudy = {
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
};
