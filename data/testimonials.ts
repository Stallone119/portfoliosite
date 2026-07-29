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
      "Mr. Doe helped me pass my BECE with confidence. His teaching style made difficult topics easy, and he genuinely cared about my progress.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    rating: 5,
  },
  {
    name: "Michael Boateng",
    role: "Event Director, Nova Summit",
    quote:
      "His digital strategy for Nova Summit was outstanding. Engagement skyrocketed, and our brand presence improved dramatically.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    rating: 5,
  },
  {
    name: "Linda Owusu",
    role: "Startup Founder",
    quote:
      "He transformed our online identity completely. The branding and content strategy he designed gave us a clear voice and attracted new customers.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    rating: 5,
  },
  {
    name: "Kwabena Asante",
    role: "University Colleague",
    quote:
      "Organizing weekend tutorials with him was a game-changer. He creates environments where everyone learns and grows together.",
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80",
    rating: 5,
  },
];
