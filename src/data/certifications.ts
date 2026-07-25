import type { Certification } from "../types";

import nasscomCertificate from "../assets/images/certifications/nasscom.png";
import computingPythonCertificate from "../assets/images/certifications/computing_using_python.png";
import ibmCertificate from "../assets/images/certifications/IBM_SkillsBuild.png";
import aiEntrepreneurshipCertificate from "../assets/images/certifications/AI_for_Entrepreneurship.png";
import sih2024Certificate from "../assets/images/certifications/sih_2024.png";
import sih2025Certificate from "../assets/images/certifications/sih_2025.png";

export const certifications: Certification[] = [
  {
    id: 1,
    title: "AICTE IBM SkillsBuild Gen AI & Cloud Computing Internship",
    issuer: "IBM SkillsBuild & AICTE",
    year: "2026",
    image: ibmCertificate,
    credentialUrl: "",
    skills: [
      "Generative AI",
      "Cloud Computing",
      "IBM SkillsBuild",
      "AICTE",
    ],
  },

  {
    id: 2,
    title: "Software Programmer – Python",
    issuer: "NASSCOM FutureSkills Prime",
    year: "2025",
    image: nasscomCertificate,
    credentialUrl: "",
    skills: [
      "Python",
      "Programming",
      "Software Development",
    ],
  },

  {
    id: 3,
    title: "Computing using Python",
    issuer: "RCC Institute of Information Technology (MeitY)",
    year: "2024",
    image: computingPythonCertificate,
    credentialUrl: "",
    skills: [
      "Python",
      "Programming",
      "Problem Solving",
    ],
  },

  {
    id: 4,
    title: "AI for Entrepreneurship",
    issuer: "Intel Technology India & Skill India Digital Hub",
    year: "2025",
    image: aiEntrepreneurshipCertificate,
    credentialUrl: "",
    skills: [
      "Artificial Intelligence",
      "Innovation",
      "Entrepreneurship",
    ],
  },

  {
    id: 5,
    title: "Internal Smart India Hackathon 2024",
    issuer: "RCC Institute of Information Technology",
    year: "2024",
    image: sih2024Certificate,
    credentialUrl: "",
    skills: [
      "Hackathon",
      "Problem Solving",
      "Teamwork",
      "Innovation",
    ],
  },

  {
    id: 6,
    title: "Smart India Hackathon Participation",
    issuer: "Institution's Innovation Council, RCCIIT",
    year: "2025",
    image: sih2025Certificate,
    credentialUrl: "",
    skills: [
      "Hackathon",
      "Innovation",
      "Team Collaboration",
    ],
  },
];