export interface EducationData {
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  location: string;
  gpa: string;
  highlights: string[];
}

export const educationData: EducationData = {
  institution: "BINUS University",
  degree: "Bachelor of Computer Science",
  specialization: "Intelligent Systems",
  period: "September 2024 – September 2028 (Expected)",
  location: "Jakarta, Indonesia",
  gpa: "3.50 / 4.00",
  highlights: [
    "Undergraduate Computer Science student with an academic focus on Intelligent Systems.",
    "Developing practical skills in software engineering, full-stack development, and AI integration.",
    "Exploring machine learning, data processing, database management, and modern application development.",
  ],
};