// achievements.ts
export interface Achievement {
  value: number;
  suffix: string;
  label: string;
}

export const achievements: Achievement[] = [
  { value: 10, suffix: "+", label: "Years of Experience" },
  { value: 6, suffix: "+", label: "Projects Delivered" },
  { value: 100, suffix: "+", label: "Students Mentored" },
  { value: 3, suffix: "", label: "Conferences Spoken At" },
];

export interface Award {
  title: string;
  description: string;
  issuer?: string; // Adding optional fields to match your page
  year?: string;
}

export const awards: Award[] = [
  {
    title: "Final-Year Project Showcase Recognition",
    description: "Fake News Detection System recognized as a standout project at the university tech expo.",
    issuer: "University Tech Expo",
    year: "2023",
  },
  {
    title: "Successful AI Companion Pilot",
    description: "Led a 50-student pilot of the AI Mental Health Companion with strong positive feedback.",
    issuer: "AI Health Initiative",
    year: "2023",
  },
  {
    title: "8+ Years of Consistent Tutoring Impact",
    description: "Built a long track record helping students build confidence in technical and academic subjects.",
    issuer: "Independent",
    year: "2016-2024",
  },
  {
    title: "Nova Summit Engagement Growth",
    description: "Digital strategy work drove a measurable increase in event engagement and brand visibility.",
    issuer: "Nova Summit",
    year: "2023",
  },
  {
    title: "Conference Speaking Engagements",
    description: "Presented on technology, education, and digital strategy at 3 conferences and showcases.",
    issuer: "Various Conferences",
    year: "2022-2024",
  },
  {
    title: "Community Weekend Tutorial Program",
    description: "Co-organized peer-led weekend tutorials that became a model for collaborative learning.",
    issuer: "Community Tech Hub",
    year: "2023",
  },
];