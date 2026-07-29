"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages, galleryCategories, type GalleryImage } from "@/data/gallery";

export default function GalleryLightbox() {
  const [activeCategory, setActiveCategory] = useState<(typeof galleryCategories)[number]>("All");
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openImage = (img: GalleryImage) => setSelected(img);
  const closeImage = () => setSelected(null);

  const navigate = (direction: 1 | -1) => {
    if (!selected) return;
    const currentIndex = filtered.findIndex((img) => img.id === selected.id);
    const nextIndex = (currentIndex + direction + filtered.length) % filtered.length;
    setSelected(filtered[nextIndex]);
  };

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Gallery filters">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeCategory === cat
                ? "bg-accent text-primary"
                : "bg-light text-secondary hover:bg-accent/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {filtered.map((img) => (
          <button
            key={img.id}
            onClick={() => openImage(img)}
            className="block w-full overflow-hidden rounded-xl shadow-soft transition-transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={500}
              height={500}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
            onClick={closeImage}
          >
            <button
              onClick={closeImage}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 text-white transition-colors hover:text-accent"
            >
              <X size={32} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 text-white transition-colors hover:text-accent"
            >
              <ChevronLeft size={36} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[80vh] max-w-4xl overflow-hidden rounded-xl"
            >
              <Image
                src={selected.src}
                alt={selected.alt}
                width={1200}
                height={900}
                className="max-h-[80vh] w-auto object-contain"
              />
              <p className="bg-primary/80 p-3 text-center text-sm text-white">{selected.alt}</p>
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-8 text-white transition-colors hover:text-accent"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
