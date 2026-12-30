export interface TechSkillItem {
  name: string;
  icon:
    | "python"
    | "javascript"
    | "html"
    | "css"
    | "react"
    | "fastapi"
    | "postgresql"
    | "mongodb"
    | "chromadb"
    | "tensorflow"
    | "scikitlearn"
    | "gemini";
}

export interface TechCardGroup {
  id: string;
  title: string;
  position: "left-upper" | "right-upper" | "left-lower";
  side: "left" | "right";
  columns: 1 | 2;
  cubeAnchorAngleDeg: number;
  travelDurationSec: number;
  items: TechSkillItem[];
}

// Preserves all 12 existing technologies arranged in the 3 floating constellation cards
export const techCardGroups: TechCardGroup[] = [
  {
    id: "frontend-web",
    title: "Frontend & Web",
    position: "left-upper",
    side: "left",
    columns: 2,
    cubeAnchorAngleDeg: 146,
    travelDurationSec: 3.8,
    items: [
      { name: "React", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    id: "backend-database",
    title: "Backend & Database",
    position: "right-upper",
    side: "right",
    columns: 2,
    cubeAnchorAngleDeg: 28,
    travelDurationSec: 4.3,
    items: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "ChromaDB", icon: "chromadb" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    position: "left-lower",
    side: "left",
    columns: 1,
    cubeAnchorAngleDeg: 214,
    travelDurationSec: 4.0,
    items: [
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "Scikit-learn", icon: "scikitlearn" },
      { name: "Gemini API", icon: "gemini" },
    ],
  },
];