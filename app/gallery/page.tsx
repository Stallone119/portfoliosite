import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import GalleryLightbox from "@/components/GalleryLightbox";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos from workshops, conferences, and community projects by ${siteConfig.name}.`,
};

export default function GalleryPage() {
  return (
    <section className="pt-32 pb-20 md:pt-40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments Along the Way"
          description="A look at workshops, conferences, and community projects I've been part of."
        />
        <GalleryLightbox />
      </div>
    </section>
  );
}
