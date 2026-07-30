export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "Projects" | "Events" | "Portraits";
}

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/gallery/g1.jpg", alt: "Working on the Fake News Detection System", category: "Projects" },
  { id: "g2", src: "/images/gallery/g2.jpg", alt: "AI Mental Health Companion interface", category: "Projects" },
  { id: "g3", src: "/images/gallery/g3.jpg", alt: "Speaking at Nova Summit", category: "Events" },
  { id: "g4", src: "/images/gallery/g4.jpg", alt: "University tech expo showcase", category: "Events" },
  { id: "g5", src: "/images/gallery/g5.jpg", alt: "Weekend tutorial session with students", category: "Events" },
  { id: "g6", src: "/images/gallery/g6.jpg", alt: "Professional portrait", category: "Portraits" },
  { id: "g7", src: "/images/gallery/g7.jpg", alt: "Portrait at a conference", category: "Portraits" },
  { id: "g8", src: "/images/gallery/g8.jpg", alt: "School Management System dashboard demo", category: "Projects" },
  { id: "g9", src: "/images/gallery/g9.jpg", alt: "Mentorship session", category: "Events" },
];

export const galleryCategories = ["All", "Projects", "Events", "Portraits"] as const;
