export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "JavaScript", "PHP", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["HTML5", "CSS3", "React.js", "Responsive Web Design"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Django", "RESTful API"],
  },
  {
    category: "Database",
    skills: ["MySQL", "Database Design", "SQL Optimization"],
  },
  {
    category: "AI / ML",
    skills: ["ML Fundamentals", "NLP", "Data Analysis", "AI Solution Design"],
  },
  {
    category: "UI / Presentation",
    skills: ["Canva", "PowerPoint", "Visual Storytelling"],
  },
  {
    category: "Tools",
    skills: ["GitHub", "VS Code", "Docker"],
  },
  {
    category: "Professional Skills",
    skills: [
      "Problem Solving",
      "Leadership",
      "Communication",
      "Public Speaking",
      "Project Management",
      "Critical Thinking",
      "Team Collaboration",
      "Mentorship",
      "Research",
      "Technical Documentation",
      "Content Strategy",
      "Digital Marketing",
    ],
  },
];

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: "work" | "education" | "leadership";
}

export const experience: ExperienceItem[] = [
  {
    title: "IT Intern",
    organization: "Catholic University Library",
    period: "2021 — 2022",
    description:
      "Supported the digitization of library records and maintained internal systems, gaining hands-on experience with real-world IT infrastructure and database management under a small, mission-driven team.",
    type: "work",
  },
  {
    title: "Social Media Strategist",
    organization: "Nova Summit",
    period: "2022 — 2023",
    description:
      "Designed and executed the social media strategy for Nova Summit's annual event, growing engagement significantly and shaping the event's public-facing brand voice across platforms.",
    type: "work",
  },
  {
    title: "Digital Content & Brand Strategy Consultant",
    organization: "Independent / Freelance",
    period: "2023 — Present",
    description:
      "Partner with startups and small businesses to define brand voice, content strategy, and digital presence — turning scattered online activity into a clear, consistent identity that attracts customers.",
    type: "work",
  },
  {
    title: "Tutor & Academic Mentor",
    organization: "Independent",
    period: "8+ Years — Present",
    description:
      "Tutored students across secondary and university levels for over eight years, specializing in making difficult technical and academic subjects approachable, with a track record of helping students build both competence and confidence.",
    type: "leadership",
  },
];
