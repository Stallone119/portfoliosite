export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "Projects" | "Events" | "Portraits";
}

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "https://picsum.photos/seed/proj1/800/1000", alt: "Working on the Fake News Detection System", category: "Projects" },
  { id: "g2", src: "https://picsum.photos/seed/proj2/800/600", alt: "AI Mental Health Companion interface", category: "Projects" },
  { id: "g3", src: "https://picsum.photos/seed/event1/800/1000", alt: "Speaking at Nova Summit", category: "Events" },
  { id: "g4", src: "https://picsum.photos/seed/event2/800/600", alt: "University tech expo showcase", category: "Events" },
  { id: "g5", src: "https://picsum.photos/seed/event3/800/900", alt: "Weekend tutorial session with students", category: "Events" },
  { id: "g6", src: "https://picsum.photos/seed/portrait1/800/1000", alt: "Professional portrait", category: "Portraits" },
  { id: "g7", src: "https://picsum.photos/seed/portrait2/800/900", alt: "Portrait at a conference", category: "Portraits" },
  { id: "g8", src: "https://picsum.photos/seed/proj3/800/700", alt: "School Management System dashboard demo", category: "Projects" },
  { id: "g9", src: "https://picsum.photos/seed/event4/800/1000", alt: "Mentorship session", category: "Events" },
];

export const galleryCategories = ["All", "Projects", "Events", "Portraits"] as const;
