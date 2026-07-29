"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site-config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-light/60 blur-3xl" aria-hidden="true" />
      <div className="absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />

      <div className="container-custom relative grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-light px-4 py-2 text-sm font-medium text-secondary">
            <Sparkles size={16} className="text-accent" />
            {siteConfig.availability}
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-primary">
            Hi, I&apos;m {siteConfig.name.split(" ")[0]} —{" "}
            <span className="text-accent">building software</span> that solves real problems.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-foreground/70">
            {siteConfig.tagline} I combine full-stack development, applied machine learning, and digital strategy to help startups, SMEs, and communities ship things that matter.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Start a Project <ArrowUpRight size={18} />
            </Link>
            <a href={siteConfig.resumeUrl} className="btn-secondary" download>
              Download Resume <Download size={18} />
            </a>
          </div>

          <div className="mt-10 flex gap-8 border-t border-light pt-8">
            <div>
              <p className="text-2xl font-bold text-primary">25+</p>
              <p className="text-sm text-foreground/60">Projects Delivered</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">12</p>
              <p className="text-sm text-foreground/60">Happy Clients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">800+</p>
              <p className="text-sm text-foreground/60">Students Trained</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-4 rounded-2xl bg-accent/20" />
          <div className="relative h-full w-full overflow-hidden rounded-2xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&q=80"
              alt={`Portrait of ${siteConfig.name}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 450px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
