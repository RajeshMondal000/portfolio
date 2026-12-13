import type { ProjectCaseStudy } from "../../types";
import { multimodalRagSystem } from "./multimodal-rag-system";
import { attendifySmartAttendance } from "./attendify-smart-attendance";
import { movieHunt } from "./movie-hunt";
import { zImageTurboLora } from "./z-image-turbo-lora";
import { ffmpegVideoProcessor } from "./ffmpeg-video-processor";
import { portfolioWebsite } from "./portfolio-website";
import { pdfRagGemini } from "./pdf-rag-gemini";
import { macroAutomationRecorder } from "./macro-automation-recorder";
import { modelopsPlatform } from "./modelops-platform";
import { spatialSketch } from "./spatial-sketch";

/** Case studies keyed by project slug. Add one file per new project. */
export const projectDetails: Partial<Record<string, ProjectCaseStudy>> = {
  "multimodal-rag-system": multimodalRagSystem,
  "attendify-smart-attendance": attendifySmartAttendance,
  "movie-hunt": movieHunt,
  "spatial-sketch": spatialSketch,
  "z-image-turbo-lora": zImageTurboLora,
  "ffmpeg-video-processor": ffmpegVideoProcessor,
  "portfolio-website": portfolioWebsite,
  "pdf-rag-gemini": pdfRagGemini,
  "macro-automation-recorder": macroAutomationRecorder,
  "modelops-platform": modelopsPlatform,
};
