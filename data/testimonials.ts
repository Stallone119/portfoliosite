export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Ama Serwaa",
    role: "Student",
    quote:
      "Mr. Addae helped me pass my BECE with confidence. His teaching style made difficult topics easy, and he genuinely cared about my progress.",
    avatar: "/images/testimonials/ama-serwaa.jpg",
    rating: 5,
  },
  {
    name: "Michael Boateng",
    role: "Event Director, Nova Summit",
    quote:
      "His digital strategy for Nova Summit was outstanding. Engagement skyrocketed, and our brand presence improved dramatically.",
    avatar: "/images/testimonials/michael-boateng.jpg",
    rating: 5,
  },
  {
    name: "Linda Owusu",
    role: "Startup Founder",
    quote:
      "He transformed our online identity completely. The branding and content strategy he designed gave us a clear voice and attracted new customers.",
    avatar: "/images/testimonials/linda-owusu.jpg",
    rating: 5,
  },
  {
    name: "Kwabena Asante",
    role: "University Colleague",
    quote:
      "Organizing weekend tutorials with him was a game-changer. He creates environments where everyone learns and grows together.",
    avatar: "/images/testimonials/kwabena-asante.jpg",
    rating: 5,
  },
];
