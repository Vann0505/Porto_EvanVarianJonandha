export interface FocusPillar {
  id: string;
  title: string;
  summary: string;
}

export const profile = {
  name: "Evan Varian Jonandha",
  logoInitials: "EV",
  badgeHandle: "EVAN VARIAN",
  role: "Software Engineer & Full-Stack Developer",
  headlineRole: "Software Engineer • Full-Stack Developer",
  avatar: "/Picture/profile-evan.jpg",

  description:
    "Third-year Computer Science student at BINUS University focused on Software Engineering and Full-Stack Development—building end-to-end applications, scalable RESTful APIs, relational database systems, and AI-powered features.",

  about: [
    "A third-year Computer Science undergraduate at BINUS University with a strong interest in Software Engineering and Full-Stack Development. Experienced in designing and developing end-to-end applications, building RESTful APIs, implementing relational database systems, and integrating third-party services and AI-powered features.",
    "Proficient in technologies such as React, Next.js, Node.js, FastAPI, C#/.NET 8, Flutter, and PostgreSQL, with hands-on experience building scalable backend services, responsive user interfaces, and practical software solutions.",
  ],

  university: "BINUS University",
  campus: "Jakarta, Indonesia",
  degree: "Bachelor of Computer Science",
  yearLevel: "3rd-Year Undergraduate",
  location: "Bekasi / Jakarta, Indonesia",

  languages: ["Indonesian (Native)", "English (Intermediate)"],
  interests: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "Backend & RESTful APIs",
  ],

  focusPillars: [
    {
      id: "software-fullstack",
      title: "Full-Stack & Cross-Platform Applications",
      summary:
        "Designing and shipping end-to-end web and cross-platform products using Next.js (App Router), React, TypeScript, Tailwind CSS, and Flutter (Android & Windows Desktop) grounded in clean, maintainable architecture.",
    },
    {
      id: "backend-apis",
      title: "Scalable Backend APIs & Relational Databases",
      summary:
        "Building Clean Architecture RESTful APIs with ASP.NET Core (.NET 8), FastAPI, and Node.js—featuring JWT & OAuth 2.0 security, Prisma & Entity Framework Core migrations, row-level PostgreSQL locking, and automated testing.",
    },
    {
      id: "ai-data-pipelines",
      title: "AI Feature Integration, RAG & ETL Pipelines",
      summary:
        "Integrating Gemini LLM function-calling agents, ChromaDB & Sentence Transformers semantic retrieval (RAG), and Python/Pandas ETL pipelines processing 39,000+ records.",
    },
  ] as FocusPillar[],

  email: "evanvarianjo@gmail.com",
  linkedin: "https://www.linkedin.com/in/evan-varian-jonandha-691323299/",
  github: "https://github.com/Vann0505",
  contact: "https://wa.me/6281213561265",
  phoneDisplay: "+62 812-1356-1265",
  portfolioUrl: "https://portofolio-vann.vercel.app",
  cvUrl: "/CV_Evan_Varian_Jonandha.pdf",
};