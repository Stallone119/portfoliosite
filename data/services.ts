// services.ts
import type { LucideIcon } from "lucide-react";
import {
  Globe,
  LayoutTemplate,
  UserCircle,
  Boxes,
  BrainCircuit,
  GraduationCap,
  Share2,
  Sparkles,
  PenTool,
  Palette,
  FileBarChart,
  FileText,
  Search,
  Users,
  BookOpen,
  Laptop,
  Compass,
  Layers,
  TestTubeDiagonal,
  Rocket,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  deliverables: string[];
  startingPrice: string;
}

export const services: Service[] = [
  {
    icon: Globe,
    title: "Website Design & Development",
    description: "Custom, professional websites built to represent your brand and convert visitors.",
    deliverables: [
      "Custom design tailored to your brand",
      "Responsive for all devices",
      "SEO optimization",
      "Contact forms and integrations",
      "Fast loading performance",
      "Content management system (CMS)",
      "Analytics setup"
    ],
    startingPrice: "From $2,500"
  },
  {
    icon: LayoutTemplate,
    title: "Responsive Web Applications",
    description: "Full-featured web apps that work beautifully across desktop, tablet, and mobile.",
    deliverables: [
      "Full-stack development",
      "Responsive UI/UX",
      "Database integration",
      "User authentication",
      "API development",
      "Real-time updates",
      "Performance optimization"
    ],
    startingPrice: "From $4,000"
  },
  {
    icon: UserCircle,
    title: "Portfolio Website Development",
    description: "Personal or professional portfolio sites designed to showcase your work and attract opportunities.",
    deliverables: [
      "Custom portfolio design",
      "Project showcase",
      "About and contact pages",
      "Blog or news section",
      "Social media integration",
      "Resume/CV download",
      "Analytics dashboard"
    ],
    startingPrice: "From $1,500"
  },
  {
    icon: Boxes,
    title: "Software Solution Design",
    description: "End-to-end software architecture and system design for custom business needs.",
    deliverables: [
      "System architecture design",
      "Technical specifications",
      "Database schema design",
      "API design",
      "Security planning",
      "Scalability planning",
      "Technology stack recommendations"
    ],
    startingPrice: "From $3,000"
  },
  {
    icon: BrainCircuit,
    title: "Machine Learning Solutions",
    description: "Practical ML features — classification, prediction, and recommendation — built for real use cases.",
    deliverables: [
      "Data preprocessing pipeline",
      "Model selection and training",
      "Model evaluation and tuning",
      "API for predictions",
      "Technical documentation",
      "Performance monitoring",
      "Model retraining pipeline"
    ],
    startingPrice: "From $5,000"
  },
  {
    icon: GraduationCap,
    title: "Educational Technology Solutions",
    description: "Learning platforms and tools designed for classrooms, bootcamps, and community programs.",
    deliverables: [
      "Learning Management System (LMS)",
      "Interactive quizzes and assessments",
      "Student progress tracking",
      "Content management",
      "User analytics",
      "Course creation tools",
      "Certificate generation"
    ],
    startingPrice: "From $3,500"
  },
  {
    icon: Share2,
    title: "Social Media Strategy",
    description: "Platform-specific strategy and content planning to grow engagement and reach.",
    deliverables: [
      "Social media audit",
      "Content calendar",
      "Platform-specific strategies",
      "Engagement optimization",
      "Analytics tracking",
      "Competitor analysis",
      "Growth recommendations"
    ],
    startingPrice: "From $800"
  },
  {
    icon: Sparkles,
    title: "Digital Branding",
    description: "Cohesive brand identity and voice across your digital presence.",
    deliverables: [
      "Brand voice and tone guidelines",
      "Visual identity recommendations",
      "Messaging framework",
      "Content templates",
      "Brand style guide",
      "Logo usage guidelines",
      "Color palette and typography"
    ],
    startingPrice: "From $1,200"
  },
  {
    icon: PenTool,
    title: "Content Strategy",
    description: "Editorial planning and messaging frameworks that keep your content purposeful and consistent.",
    deliverables: [
      "Content audit",
      "Content calendar",
      "SEO content strategy",
      "Messaging framework",
      "Performance tracking",
      "Content gap analysis",
      "Editorial guidelines"
    ],
    startingPrice: "From $900"
  },
  {
    icon: Palette,
    title: "Canva Graphic Design",
    description: "Clean, on-brand visual assets for social media, marketing, and presentations.",
    deliverables: [
      "Social media graphics",
      "Marketing materials",
      "Presentation templates",
      "Branded visual assets",
      "Infographics",
      "Flyers and posters",
      "Brand templates"
    ],
    startingPrice: "From $200"
  },
  {
    icon: FileBarChart,
    title: "Professional PowerPoint Presentation Design",
    description: "Polished, persuasive slide decks for pitches, reports, and conferences.",
    deliverables: [
      "Custom slide design",
      "Data visualization",
      "Animations and transitions",
      "Template creation",
      "Speaker notes",
      "Custom graphics and icons",
      "Consistent branding"
    ],
    startingPrice: "From $300"
  },
  {
    icon: FileText,
    title: "Technical Documentation",
    description: "Clear documentation for software projects, APIs, and internal processes.",
    deliverables: [
      "API documentation",
      "User guides",
      "Technical specs",
      "System documentation",
      "Internal process docs",
      "Code comments and README files",
      "Maintenance guides"
    ],
    startingPrice: "From $500"
  },
  {
    icon: Search,
    title: "Research Support",
    description: "Structured research assistance for academic, technical, or market research needs.",
    deliverables: [
      "Literature reviews",
      "Data collection",
      "Data analysis",
      "Research reports",
      "Citation management",
      "Research methodology guidance",
      "Statistical analysis"
    ],
    startingPrice: "From $400"
  },
  {
    icon: Users,
    title: "Academic Mentorship",
    description: "Guided mentorship for students navigating technical coursework and career decisions.",
    deliverables: [
      "One-on-one sessions",
      "Career guidance",
      "Technical skill development",
      "Portfolio review",
      "Job application support",
      "Interview preparation",
      "Networking strategies"
    ],
    startingPrice: "From $60/hour"
  },
  {
    icon: BookOpen,
    title: "Private Tutoring",
    description: "One-on-one tutoring in technical and academic subjects, tailored to how you learn best.",
    deliverables: [
      "Personalized lesson plans",
      "Homework support",
      "Exam preparation",
      "Project assistance",
      "Progress tracking",
      "Concept clarification",
      "Practice exercises"
    ],
    startingPrice: "From $50/hour"
  },
  {
    icon: Laptop,
    title: "IT Consultation",
    description: "Practical technology advice to help individuals and small businesses make sound IT decisions.",
    deliverables: [
      "IT needs assessment",
      "Technology recommendations",
      "Project planning",
      "Budget optimization",
      "Implementation roadmap",
      "Vendor evaluation",
      "Security assessment"
    ],
    startingPrice: "From $150/hour"
  },
];

export interface ProcessStep {
  step: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    icon: Compass,
    title: "Discovery & Strategy",
    description: "We clarify your goals, constraints, and audience to define a clear, achievable scope.",
  },
  {
    step: 2,
    icon: Layers,
    title: "Design & Prototype",
    description: "I map out the structure and design direction, giving you something concrete to react to early.",
  },
  {
    step: 3,
    icon: TestTubeDiagonal,
    title: "Development & Testing",
    description: "I build in focused sprints with regular check-ins, testing thoroughly along the way.",
  },
  {
    step: 4,
    icon: Rocket,
    title: "Launch & Support",
    description: "We ship it together, and I stay available afterward for support, fixes, and refinements.",
  },
];