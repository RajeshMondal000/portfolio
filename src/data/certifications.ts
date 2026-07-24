import type { Certification } from "../types";
import oracleCertificate from "@/assets/images/certifications/cer1.png";
export const certifications: Certification[] = [
  {
    id: 1,

    title:
      "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",

    issuer: "Oracle",

    year: "2026",

    image: oracleCertificate,

    credentialUrl: "",

    skills: [
      "AI",
      "Cloud",
      "OCI",
    ],
  },

  {
    id: 2,

    title: "Python for Data Science",

    issuer: "NPTEL",

    year: "2025",

    image: "oracleCertificate",

    credentialUrl: "",

    skills: [
      "Python",
      "Data Science",
    ],
  },

  {
    id: 3,

    title: "Computing using Python",

    issuer: "NIC (MeitY)",

    year: "2025",

    image: oracleCertificate,

    credentialUrl: "",

    skills: [
      "Python",
    ],
  },
];