export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "I offer web and software development, machine learning solutions, digital branding and strategy, content and presentation design, and academic tutoring and mentorship. See the Services page for the full list.",
  },
  {
    question: "What is your typical project timeline?",
    answer:
      "Most web projects take 4–10 weeks depending on scope, while smaller design or strategy engagements can be completed in 1–3 weeks. I'll give you a clear estimate after our discovery call.",
  },
  {
    question: "Do you offer remote tutoring?",
    answer:
      "Yes — I tutor students remotely as well as in person, covering technical subjects and general academic mentorship, with flexible scheduling to fit your timezone.",
  },
  {
    question: "What technologies do you specialise in?",
    answer:
      "I work primarily with Python, JavaScript/TypeScript, React and Next.js, Django and Node.js, and machine learning tools like scikit-learn and NLP libraries — see the About page for the full skill set.",
  },
  {
    question: "How can I hire you for a project?",
    answer:
      "Send a message through the contact form or book a discovery call directly using the Calendly link on this page, and we'll go from there.",
  },
  {
    question: "Do you provide post-launch support?",
    answer:
      "Yes, I offer post-launch support and maintenance so your project keeps running smoothly after it ships, with fixes and updates as needed.",
  },
];
