export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  category: "Organizational" | "Project & Research Leadership";
  location?: string;
  highlights: string[];
}

export interface AchievementEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badgeType: "Leadership" | "Research" | "Recognition";
  description: string;
}

export const organizationalExperiences: ExperienceEntry[] = [
  {
    id: "techfest-2025",
    organization: "HIMTI BINUS University — Techfest 2025 (Technology Festival)",
    role: "Sponsorship Coordinator (Activist)",
    period: "2025 – Present",
    category: "Organizational",
    location: "Jakarta, Indonesia",
    highlights: [
      "Led the sponsorship team for Techfest, a national technology festival featuring TechTalk sessions and IT competitions for university students across Indonesia.",
      "Successfully secured multiple industry partnerships through sponsor prospecting, outreach, and negotiation.",
      "Managed sponsor communication, negotiation, and partnership coordination with external stakeholders.",
      "Collaborated with internal divisions to align sponsorship benefits and ensure successful sponsor deliverables throughout the event.",
    ],
  },
  {
    id: "himti-workshop-2025",
    organization: "HIMTI BINUS University — HIMTI Workshop 2025",
    role: "Technical Coordinator (Activist)",
    period: "2025 – Present",
    category: "Organizational",
    location: "Jakarta, Indonesia",
    highlights: [
      "Coordinated technical and logistical preparations to ensure smooth event execution.",
      "Managed venue booking, equipment planning, and procurement based on event requirements.",
      "Coordinated with internal divisions to ensure the availability and readiness of facilities, equipment, and materials.",
    ],
  },
  {
    id: "measles-research-lead",
    organization: "BINUS University — Machine Learning Research Paper",
    role: "Research Lead — Measles Incidence Prediction",
    period: "2025 – 2026",
    category: "Project & Research Leadership",
    location: "Jakarta, Indonesia",
    highlights: [
      "Led the research on predicting measles incidence in tropical countries, covering task distribution, dataset preparation, modeling, experiments, and paper writing.",
      "Compared Random Forest, Gradient Boosting, and ARIMA using RMSE, MAE, and R², establishing Random Forest as the top-performing model overall.",
    ],
  },
  {
    id: "entrepreneurship-ceo",
    organization: "BINUS University — Entrepreneurship Course",
    role: "Entrepreneurship Course Project Leader (CEO)",
    period: "2025",
    category: "Project & Research Leadership",
    location: "Jakarta, Indonesia",
    highlights: [
      "Led a team project in a 2nd-semester entrepreneurship course, focusing on business planning and execution.",
      "Achieved an A grade for project performance and overall course.",
    ],
  },
];

export const achievementsData: AchievementEntry[] = [
  {
    id: "techfest-sponsorship",
    title: "National Technology Festival Sponsorship Coordinator",
    issuer: "HIMTI BINUS University • Techfest 2025",
    year: "2025",
    badgeType: "Leadership",
    description:
      "Led the sponsorship team for Techfest 2025 and secured multiple industry partnerships supporting national TechTalk sessions and university IT competitions across Indonesia.",
  },
  {
    id: "grade-a-ceo",
    title: "Grade 'A' Distinction — Entrepreneurship Project Leader (CEO)",
    issuer: "BINUS University • Entrepreneurship Venture",
    year: "2025",
    badgeType: "Recognition",
    description:
      "Led a 2nd-semester team project focusing on business planning and execution, earning an A grade for both project performance and the overall course.",
  },
  {
    id: "tropical-ml-research",
    title: "Research Lead — Measles Incidence Prediction Paper",
    issuer: "BINUS University • Python & Scikit-learn Research",
    year: "2025 – 2026",
    badgeType: "Research",
    description:
      "Directed dataset preparation, modeling experiments, and paper writing comparing Random Forest, Gradient Boosting, and ARIMA across RMSE, MAE, and R².",
  },
];
