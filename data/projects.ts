export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  features: string[];
  results: string[];
  timeline: string;
  stack: string[];
  image: string;
  gallery: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "fake-news-detection",
    title: "Fake News Detection System",
    category: "Machine Learning / Web App",
    summary:
      "A web-based system using NLP and machine learning classifiers to analyze news articles and predict truthfulness.",
    description:
      "Misinformation spreads rapidly online, and manual fact-checking simply can't keep pace. The Fake News Detection System analyzes the text of a news article and returns a truthfulness prediction with a confidence score, giving readers and moderators a fast first line of defense against misinformation.",
    problem:
      "Misinformation spreads rapidly online, and manual fact-checking is slow, resource-intensive, and can't scale to the volume of content published every day.",
    solution:
      "I built a web-based system using natural language processing and machine learning classifiers to analyze news articles and predict truthfulness, trained on a labeled dataset of real and fake news samples using classic NLP feature extraction (TF-IDF) feeding into a scikit-learn classifier.",
    role: "Full-stack developer — handled data preprocessing, model training and integration, and the Django web application end to end.",
    features: [
      "Real-time article analysis from pasted text or URL",
      "Confidence score shown alongside each prediction",
      "User dashboard to track analysis history",
      "Downloadable report generation for each analysis",
    ],
    results: [
      "Achieved 85% accuracy on a held-out test dataset",
      "Demonstrated live at the university tech expo to strong reception",
      "Used as a teaching example in a peer NLP workshop",
    ],
    timeline: "10 weeks (Final-Year Project)",
    stack: ["Python", "Django", "scikit-learn", "NLTK", "HTML/CSS"],
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1200&q=80",
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80",
    ],
    repoUrl: "https://github.com/johndoe/fake-news-detection",
    featured: true,
  },
  {
    slug: "ai-mental-health",
    title: "AI Mental Health Companion",
    category: "AI / Conversational Interface",
    summary:
      "An empathetic AI chatbot offering wellness tips, mood tracking, and a bridge to professional mental health support.",
    description:
      "Access to mental health support remains limited by cost, stigma, and availability, especially for students. The AI Mental Health Companion is a conversational chatbot designed to offer a low-friction, judgment-free first step: empathetic conversation, practical wellness guidance, and a clear path toward professional help when it's needed.",
    problem:
      "Limited access to mental health support, social stigma around seeking help, and the high cost of professional care leave many people — especially students — without anywhere to turn in the moment they need it most.",
    solution:
      "I designed the conversational architecture and trained an intent-recognition model using Rasa and NLP techniques to hold supportive, empathetic conversations, paired with a simple, calming web interface built to feel safe and private.",
    role: "Designed the system architecture, trained the intent-recognition model, and built the front-end web interface.",
    features: [
      "Fully anonymous conversation, no account required",
      "Mood tracking over time with gentle check-ins",
      "Curated wellness resource recommendations",
      "Automatic escalation pathway to professional help in crisis language scenarios",
    ],
    results: [
      "Piloted with 50 students in a controlled campus trial",
      "Received strong positive feedback on accessibility and comfort of use",
      "Informed a follow-up proposal for campus counseling services integration",
    ],
    timeline: "12 weeks (Capstone Project)",
    stack: ["Python", "Flask", "Rasa", "NLP", "HTML/CSS"],
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80",
    ],
    repoUrl: "https://github.com/johndoe/ai-mental-health-companion",
    featured: true,
  },
  {
    slug: "school-management",
    title: "School Management System",
    category: "Full-Stack Web App",
    summary:
      "A centralized platform for managing student records, attendance, grading, and communication for a secondary school.",
    description:
      "A full-stack platform built to replace paper-based and spreadsheet record-keeping for a secondary school, covering student records, attendance, grading, and parent communication in one place.",
    problem:
      "The school relied on scattered spreadsheets and paper records for attendance and grading, making reporting slow and error-prone.",
    solution:
      "Built a role-based web application (admin, teacher, parent views) with centralized student records, digital attendance capture, and automated grade-report generation.",
    role: "Lead developer — database design, back-end API, and front-end implementation.",
    features: [
      "Role-based dashboards for admins, teachers, and parents",
      "Digital attendance capture with class-level summaries",
      "Automated grade sheets and printable report cards",
      "In-app announcements and parent messaging",
    ],
    results: [
      "Deployed for a pilot cohort of 5 classes",
      "Cut report-card preparation time by an estimated 60%",
      "Positive feedback from teaching staff on ease of use",
    ],
    timeline: "8 weeks",
    stack: ["React.js", "Node.js", "Express", "MySQL"],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80"],
    repoUrl: "https://github.com/johndoe/school-management-system",
    featured: true,
  },
  {
    slug: "adaptive-elearning",
    title: "Adaptive E-Learning Platform",
    category: "EdTech",
    summary:
      "A course platform that adapts quiz difficulty and content pacing based on individual learner performance.",
    description:
      "An e-learning platform that adjusts quiz difficulty and lesson pacing in response to each learner's performance, aiming to keep students appropriately challenged rather than bored or overwhelmed.",
    problem:
      "Fixed-pace course content leaves faster learners under-challenged and slower learners left behind.",
    solution:
      "Implemented a simple adaptive-difficulty algorithm that adjusts subsequent quiz question difficulty based on recent performance, layered on top of a standard course/lesson content model.",
    role: "Solo developer — designed the adaptive logic and built the platform end to end.",
    features: [
      "Performance-based adaptive quiz difficulty",
      "Progress dashboard per learner",
      "Instructor content authoring tools",
    ],
    results: [
      "Tested with a small cohort of 20 learners",
      "Learners reported feeling more appropriately challenged than in fixed-pace courses",
    ],
    timeline: "6 weeks",
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"],
    repoUrl: "https://github.com/johndoe/adaptive-elearning",
    featured: false,
  },
  {
    slug: "blockchain-medicine",
    title: "Blockchain Medicine Verification",
    category: "Blockchain / Prototype",
    summary:
      "A proof-of-concept using blockchain to verify pharmaceutical supply chain authenticity and combat counterfeit drugs.",
    description:
      "A prototype exploring how blockchain's tamper-evident ledger could help verify that medicines moving through a supply chain are authentic, addressing the real problem of counterfeit pharmaceuticals.",
    problem:
      "Counterfeit medicines are a serious public health risk, and existing supply-chain tracking is fragmented and easy to falsify.",
    solution:
      "Built a proof-of-concept smart contract system that records each supply-chain checkpoint for a medicine batch on-chain, allowing verification via a QR code lookup.",
    role: "Developer — smart contract design and front-end verification interface.",
    features: [
      "Smart contract recording supply-chain checkpoints",
      "QR-code based batch verification lookup",
      "Simple web interface for supply-chain actors",
    ],
    results: [
      "Successfully demonstrated end-to-end verification flow in a test environment",
      "Presented as a proof-of-concept at a university innovation showcase",
    ],
    timeline: "5 weeks (Hackathon → Prototype)",
    stack: ["Solidity", "Ethereum (Testnet)", "React.js"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80"],
    repoUrl: "https://github.com/johndoe/blockchain-medicine-verification",
    featured: false,
  },
  {
    slug: "personalized-recommendation",
    title: "Personalized Recommendation Engine",
    category: "Machine Learning",
    summary:
      "A recommendation engine for an e-commerce catalog using collaborative filtering to personalize product suggestions.",
    description:
      "A recommendation engine built for a small e-commerce catalog, using collaborative filtering to surface products a shopper is likely to want based on browsing and purchase patterns.",
    problem:
      "The client's storefront showed the same generic 'popular products' list to every visitor, missing an opportunity to personalize and increase conversion.",
    solution:
      "Implemented a collaborative-filtering recommendation model trained on historical browsing and purchase data, served via a lightweight API integrated into the storefront's product pages.",
    role: "ML developer — model design, training pipeline, and API integration.",
    features: [
      "Personalized 'recommended for you' product carousel",
      "Cold-start fallback to trending items for new visitors",
      "Lightweight API designed for low-latency page loads",
    ],
    results: [
      "12% increase in click-through rate on recommended products in A/B testing",
      "Successfully integrated into the client's existing storefront",
    ],
    timeline: "4 weeks",
    stack: ["Python", "scikit-learn", "FastAPI"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    gallery: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"],
    repoUrl: "https://github.com/johndoe/personalized-recommendation-engine",
    featured: false,
  },
];

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
