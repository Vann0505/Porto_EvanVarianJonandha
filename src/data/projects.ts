export type ProjectCategory =
  | "Full-Stack & Backend"
  | "AI & RAG Systems"
  | "Data & ML Engineering";

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  highlightMetric?: string;
  roleNote?: string;
  description: string;
  image: string;
  images?: string[];
  technologies: string[];
  github: string;
  demo?: string;
  details: string;

  implementation?: {
    title: string;
    description: string;
  }[];

  features?: string[];
}

export function hasValidGithubUrl(github?: string): boolean {
  if (!github) return false;
  if (github === "-") return false;
  if (github.includes("YOUR_USERNAME") || github.includes("YOUR_REPOSITORY")) {
    return false;
  }
  return github.startsWith("http");
}

export const projects: Project[] = [
  {
    id: 1,
    title: "LearningHub",
    category: "Full-Stack & Backend",
    featured: true,
    highlightMetric:
      "Next.js App Router SaaS • Prisma + PostgreSQL • Gemini Function Calling & Google OAuth 2.0",
    description:
      "A full-stack academic productivity SaaS platform built with Next.js (App Router), TypeScript, Node.js, and PostgreSQL, integrating a Gemini AI agent with Google Calendar and Google Drive APIs.",
    image: "/Picture/1.jpeg",
    images: [
      "/Picture/1.jpeg",
      "/Picture/1-1.jpeg",
      "/Picture/1-2.jpeg",
      "/Picture/1-3.jpeg",
      "/Picture/1-4.jpeg",
      "/Picture/1-5.jpeg",
      "/Picture/1-6.jpeg",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "Gemini API",
      "Google Calendar & Drive API",
    ],
    github: "https://github.com/Vann0505/LearningHub",
    details:
      "Developed a full-stack academic productivity SaaS platform using Next.js (App Router), TypeScript, and Tailwind CSS with secure session authentication (bcryptjs, Google OAuth 2.0) and strict per-user data isolation. Built type-safe RESTful API route handlers with Zod validation and relational PostgreSQL schemas via Prisma ORM for assignments, courses, activity logs, and AI conversation history—paired with a Google Gemini function-calling agent and automatic OAuth token refresh for Google Calendar and Google Drive.",
    implementation: [
      {
        title: "Full-Stack SaaS & Secure Session Auth",
        description:
          "Developed the platform with Next.js (App Router), TypeScript, and Tailwind CSS featuring secure session authentication using bcryptjs and Google OAuth 2.0 with strict per-user data isolation.",
      },
      {
        title: "Type-Safe RESTful APIs & Prisma Schemas",
        description:
          "Built RESTful API route handlers validated with Zod and designed normalized PostgreSQL schemas via Prisma ORM covering assignments, courses, activity logs, and AI conversation history.",
      },
      {
        title: "Gemini Function Calling & Draft Confirmation",
        description:
          "Integrated the Google Gemini API with function calling and a token-verified draft-confirmation workflow for AI-powered study planning and safe calendar scheduling.",
      },
      {
        title: "Google Calendar & Google Drive OAuth Sync",
        description:
          "Connected Google Calendar and Google Drive APIs with automatic OAuth token refresh to sync assignment deadlines, manage study events, and browse academic files.",
      },
    ],
  },
  {
    id: 10,
    title: "Computer Peripheral Inventory Management System",
    category: "Full-Stack & Backend",
    featured: true,
    highlightMetric:
      "Clean Architecture .NET 8 Web API • Flutter (Android & Windows) • 27 Automated E2E Tests",
    description:
      "A cross-platform inventory management application (Android & Windows Desktop) backed by a Clean Architecture ASP.NET Core (.NET 8) Web API, PostgreSQL, Entity Framework Core, and Docker.",
    image: "/Picture/peripheral-inventory.svg",
    images: ["/Picture/peripheral-inventory.svg"],
    technologies: [
      "C#",
      ".NET 8 (ASP.NET Core Web API)",
      "PostgreSQL",
      "Entity Framework Core",
      "Flutter",
      "Docker",
      "JWT Auth",
      "FluentValidation",
      "xUnit",
    ],
    github: "-",
    details:
      "Developed a cross-platform inventory management application for Android and Windows Desktop backed by a Clean Architecture ASP.NET Core Web API in .NET 8 to track computer peripherals, stock levels, low-stock alerts, and dashboard analytics. Engineered for strict concurrency safety and transactional integrity using PostgreSQL row-level locking, SHA-256 refresh token rotation, and 27 automated xUnit and Flutter end-to-end tests.",
    implementation: [
      {
        title: "Clean Architecture & Cross-Platform Clients",
        description:
          "Developed Android and Windows Desktop clients in Flutter connected to a Clean Architecture ASP.NET Core (.NET 8) Web API tracking peripheral catalogs, stock levels, low-stock alerts, and dashboard analytics.",
      },
      {
        title: "JWT Security & Atomic Stock Operations",
        description:
          "Built secure RESTful API endpoints in .NET 8 with JWT authentication, SHA-256 refresh token rotation, CRUD catalog management, and atomic Stock In/Out operations.",
      },
      {
        title: "Normalized PostgreSQL & Concurrency Locking",
        description:
          "Designed normalized PostgreSQL schemas via Entity Framework Core migrations with decimal pricing precision, owner-scoped SKU uniqueness, soft-delete audit preservation, and row-level locking (FOR UPDATE) to prevent negative or inconsistent stock.",
      },
      {
        title: "Validation & 27 Automated E2E Tests",
        description:
          "Implemented centralized exception handling, FluentValidation rules, and 27 automated xUnit and Flutter end-to-end tests guaranteeing inventory data integrity across concurrent transactions.",
      },
    ],
  },
  {
    id: 3,
    title: "TaskWeaver",
    category: "Full-Stack & Backend",
    featured: true,
    highlightMetric:
      "React Component Library • Socket-Based Real-Time Chat • Supabase Integration",
    description:
      "An AI-powered team project management platform focused on fair task distribution, team accountability, reusable React UI components, and socket-based real-time chat.",
    image: "/Picture/3.jpeg",
    images: ["/Picture/3.jpeg", "/Picture/3-2.jpeg", "/Picture/3-3.jpeg"],
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Socket-based Real-time Chat",
      "Supabase",
    ],
    github: "https://github.com/rfvvel/TaskWeaver",
    details:
      "Built an AI-powered project management platform focused on fair task distribution and team accountability so group workloads stay balanced. Designed and developed React frontend interfaces with a consistent dark mode and reusable component library, implemented real-time team chat using socket-based communication, and contributed to backend development and Supabase integration.",
    implementation: [
      {
        title: "React Frontend & Dark Mode System",
        description:
          "Designed and developed React frontend interfaces including a consistent dark mode theme across all application workflows.",
      },
      {
        title: "Reusable Component Library",
        description:
          "Built shared UI components reused across pages, accelerating feature delivery and keeping visual consistency across the team.",
      },
      {
        title: "Socket-Based Real-Time Team Chat",
        description:
          "Implemented real-time team chat using socket-based communication so project members collaborate and sync messages instantaneously.",
      },
      {
        title: "Backend & Supabase Integration",
        description:
          "Contributed to backend development and Supabase integration, connecting frontend components to backend services and resolving integration bugs.",
      },
    ],
  },
  {
    id: 2,
    title: "AI Study Assistant (RAG)",
    category: "AI & RAG Systems",
    highlightMetric:
      "FastAPI + ChromaDB Semantic Search • Sentence Transformers + Gemini LLM",
    description:
      "Document question-answering application built with Retrieval-Augmented Generation (RAG), combining Sentence Transformers, ChromaDB semantic search, FastAPI, and Gemini API.",
    image: "/Picture/2.jpeg",
    images: [
      "/Picture/2.jpeg",
      "/Picture/2-1.jpeg",
      "/Picture/2-2.png",
      "/Picture/2-3.jpeg",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "ChromaDB",
      "Sentence Transformers",
      "Gemini API",
      "LLM API",
    ],
    github: "-",
    details:
      "Developed a document question-answering application that returns context-aware answers from uploaded PDF, DOCX, and TXT documents. Implemented document processing, text chunking, and 384-dimensional vector embedding generation with Sentence Transformers, stored embeddings in ChromaDB for semantic similarity search, and built FastAPI endpoints integrated with the Gemini API for grounded response generation.",
    implementation: [
      {
        title: "Document Processing & Chunking",
        description:
          "Implemented document ingestion, preprocessing, and text chunking across uploaded study materials to prepare context windows for embedding.",
      },
      {
        title: "Vector Embeddings & ChromaDB Retrieval",
        description:
          "Generated vector embeddings with Sentence Transformers and stored them in ChromaDB to perform semantic similarity search.",
      },
      {
        title: "FastAPI Endpoints & Gemini Grounding",
        description:
          "Built FastAPI endpoints for document upload, question answering, and health monitoring, using the Gemini API to generate responses grounded in retrieved document chunks.",
      },
    ],
  },
  {
    id: 5,
    title: "Used Car Intelligence Platform",
    category: "Data & ML Engineering",
    highlightMetric:
      "39,000+ Vehicle Listings ETL • PostgreSQL Caching • Random Forest R² = 0.85",
    description:
      "End-to-end data engineering and ML platform processing ~39,000 Indonesian used car listings via Python & Pandas ETL into PostgreSQL, with a Random Forest price model reaching R² = 0.85.",
    image: "/Picture/5.png",
    images: ["/Picture/5.png"],
    technologies: [
      "Python",
      "Pandas",
      "PostgreSQL",
      "Scikit-learn",
      "FastAPI",
      "React",
      "SQL",
    ],
    github: "-",
    details:
      "Built Python and Pandas ETL pipelines to clean, transform, and load approximately 39,000 Indonesian used car listings into PostgreSQL. Designed relational database schemas and analytical SQL queries for data quality monitoring and market trend analysis, trained a Random Forest regression model achieving an R² of 0.85 for vehicle price prediction, and implemented automatic vehicle image retrieval with PostgreSQL caching to reduce repeated external API calls.",
    implementation: [
      {
        title: "39,000-Listing Python & Pandas ETL Pipeline",
        description:
          "Built automated ETL pipelines in Python and Pandas to clean, standardize, transform, and load ~39,000 Indonesian used car listings into PostgreSQL.",
      },
      {
        title: "PostgreSQL Schemas & Data Quality SQL",
        description:
          "Designed structured schemas and SQL queries for ongoing data quality monitoring, market analytics, and PostgreSQL image caching.",
      },
      {
        title: "Random Forest Price Regression (R² = 0.85)",
        description:
          "Trained and evaluated a Scikit-learn Random Forest regression model predicting used car prices from brand, model, year, location, and mileage, reaching an R² score of 0.85.",
      },
    ],
  },
  {
    id: 11,
    title: "Measles Incidence Prediction (Research Paper)",
    category: "Data & ML Engineering",
    highlightMetric:
      "Research Lead • Random Forest vs. Gradient Boosting vs. ARIMA (RMSE, MAE, R²)",
    description:
      "Machine learning research paper predicting measles incidence in tropical countries, benchmarking Random Forest, Gradient Boosting, and ARIMA models across RMSE, MAE, and R² metrics.",
    image: "/Picture/measles-research.svg",
    images: ["/Picture/measles-research.svg"],
    technologies: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Gradient Boosting",
      "ARIMA",
      "Pandas & NumPy",
    ],
    github: "-",
    details:
      "Led academic machine learning research on predicting measles incidence in tropical countries, directing task distribution, dataset preparation, feature modeling, experiments, and paper writing. Conducted a rigorous comparative benchmark of Random Forest, Gradient Boosting, and ARIMA models evaluated via RMSE, MAE, and R², establishing Random Forest as the best-performing approach overall.",
    implementation: [
      {
        title: "Research Coordination & Dataset Preparation",
        description:
          "Led the research workflow covering task distribution, epidemiological dataset cleaning, feature preparation, and experimental design.",
      },
      {
        title: "Multi-Model Benchmarking (RF, GBM, ARIMA)",
        description:
          "Trained and compared Random Forest, Gradient Boosting, and ARIMA models using RMSE, MAE, and R² metrics, with Random Forest achieving the strongest predictive accuracy.",
      },
    ],
  },
  {
    id: 4,
    title: "Obesity Predictor",
    category: "Data & ML Engineering",
    highlightMetric: "95.27% Random Forest Accuracy • Live Streamlit Web App",
    description:
      "Interactive machine learning web app built with Streamlit classifying obesity risk across 7 categories from physical attributes and daily habits.",
    image: "/Picture/4.png",
    images: ["/Picture/4.png", "/Picture/4-2.jpeg", "/Picture/4-3.jpeg"],
    technologies: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "XGBoost",
      "SMOTE",
      "Pandas & NumPy",
    ],
    github: "https://github.com/Vann0505/ObesityPredictor",
    demo: "https://obesitypredictor-7spq9qsudewot5b85edf5i.streamlit.app/",
    details:
      "An interactive Streamlit machine learning application trained on 2,111 records across 16 features to classify obesity levels into 7 categories. Applied RobustScaler and SMOTE class balancing, benchmarked Random Forest (95.27%), XGBoost (95.51%), and Logistic Regression (83.92%), and deployed live on Streamlit Community Cloud.",
  },
  {
    id: 6,
    title: "Face Mask Detection",
    category: "AI & RAG Systems",
    highlightMetric: "90.02% Precision • 84.80% mAP@50 • YOLO11n + OpenCV",
    description:
      "Computer vision application using YOLO11n, PyTorch, OpenCV, and Streamlit for real-time webcam and image face mask classification.",
    image: "/Picture/6.jpeg",
    images: ["/Picture/6.jpeg", "/Picture/6-2.jpeg"],
    technologies: [
      "Python",
      "YOLO11",
      "PyTorch",
      "OpenCV",
      "Streamlit",
    ],
    github: "https://github.com/Vann0505/Face-Mask-Detection",
    details:
      "Trained a YOLO11n object detection model for 50 epochs on 2,204 images across three classes (with mask, without mask, mask worn incorrectly), achieving 90.02% Precision and 84.80% mAP@50 with live OpenCV webcam and Streamlit inference.",
  },
  {
    id: 9,
    title: "AI APP - Plastic Waste",
    category: "AI & RAG Systems",
    highlightMetric: "React Native + LLM Assistant & Image Classification • Live Demo",
    description:
      "AI-powered React Native web application supporting plastic waste classification, collection schedules, and an LLM recycling assistant.",
    image: "/Picture/9.png",
    images: ["/Picture/9.png"],
    technologies: [
      "React Native",
      "LLM API",
      "ChatGPT API",
      "AI Image Classification",
    ],
    github: "https://github.com/Vann0505/AI-APP---Plastic-Waste",
    demo: "https://recycling-ai-app.pages.dev/",
    details:
      "Built to support SDG 12 (Responsible Consumption and Production), combining waste collection schedules, an LLM chatbot for recycling guidance, and AI image classification to identify recyclable materials.",
  },
  {
    id: 7,
    title: "NoiseCore",
    category: "Full-Stack & Backend",
    highlightMetric: "Responsive Multi-Page Audio Storefront • HTML, CSS & JS",
    description:
      "Modern responsive e-commerce website for audio peripherals featuring product catalogs, exclusive deals, and membership flows.",
    image: "/Picture/7.png",
    images: ["/Picture/7.png"],
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Vann0505/NoiseCore---Website",
    details:
      "Built from scratch using semantic HTML, CSS, and JavaScript across 5 responsive pages (Home, Product, About NC, Deals, and Join Member) for browsing headphones, earphones, and audio accessories.",
  },
  {
    id: 8,
    title: "Data Analytics (Used Car Price)",
    category: "Data & ML Engineering",
    highlightMetric: "4,009 Vehicle Listings • Python EDA & SQLite CTEs/Views",
    description:
      "Exploratory data and SQL analytics on 4,009 used car listings uncovering pricing patterns across brand, model year, mileage, and accident history.",
    image: "/Picture/8.png",
    images: ["/Picture/8.png"],
    technologies: ["Python", "SQL", "Pandas", "SQLite"],
    github: "https://github.com/Vann0505/used-car-price-analysis",
    details:
      "Analyzed 4,009 vehicle listings using Python (Pandas, NumPy, Matplotlib, Seaborn) and SQLite (aggregations, CASE WHEN, CTEs, and reusable SQL views) to evaluate depreciation and accident history impact.",
  },
];
