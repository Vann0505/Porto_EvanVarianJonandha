export interface CertificationItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  credentialUrl: string;
}

export interface SoftSkillItem {
  id: string;
  label: string;
  icon:
    | "problem-solving"
    | "communication"
    | "accountability"
    | "collaboration"
    | "user-centric"
    | "agile";
}

export const certifications: CertificationItem[] = [
  {
    id: "rad-llm",
    year: "2026",
    title: "Rapid Application Development with Large Language Models",
    subtitle: "Large Language Models • Verified Certificate",
    credentialUrl:
      "https://drive.google.com/file/d/1K_RYbzahYUa4UsxVuJqiztgEiqx2PJI2/view?usp=sharing",
  },
];

export const softSkillsList: SoftSkillItem[] = [
  {
    id: "problem-solving",
    label: "Strategic & Analytical Problem Solving",
    icon: "problem-solving",
  },
  {
    id: "communication",
    label: "Technical & Stakeholder Communication",
    icon: "communication",
  },
  {
    id: "accountability",
    label: "Product Ownership & Accountability",
    icon: "accountability",
  },
  {
    id: "collaboration",
    label: "Cross-Functional Collaboration",
    icon: "collaboration",
  },
  {
    id: "user-centric",
    label: "User-Centric Mindset",
    icon: "user-centric",
  },
  {
    id: "agile",
    label: "Agile & Prioritization Ownership",
    icon: "agile",
  },
];
