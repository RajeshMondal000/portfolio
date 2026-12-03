import type { Certification } from "../types";

import nasscomCertificate from "../assets/images/certifications/nasscom.png";
import computingPythonCertificate from "../assets/images/certifications/computing_using_python.png";
import ibmCertificate from "../assets/images/certifications/IBM_SkillsBuild.png";
import aiEntrepreneurshipCertificate from "../assets/images/certifications/AI_for_Entrepreneurship.png";
import sih2024Certificate from "../assets/images/certifications/sih_2024.png";
import sih2025Certificate from "../assets/images/certifications/sih_2025.png";

import { certificationsContent } from "../../shared/portfolioContent";

const certificationImages: Record<number, string> = {
  1: ibmCertificate,
  2: nasscomCertificate,
  3: computingPythonCertificate,
  4: aiEntrepreneurshipCertificate,
  5: sih2024Certificate,
  6: sih2025Certificate,
};

export const certifications: Certification[] =
  certificationsContent.map((certification) => {
    const image = certificationImages[certification.id];

    if (!image) {
      throw new Error(
        `Missing certificate image for ID: ${certification.id}`,
      );
    }

    return {
      ...certification,
      image,
    };
  });
