import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services, processSteps } from "@/data/services";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Services",
  description: `Freelance and contract services offered by ${siteConfig.name}: web development, machine learning, digital strategy, and training.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-40">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Services"
            title="How I Can Help"
            description="From building your product to teaching your team, here's what I offer — clear scopes, fair pricing, and quality delivery."
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light/40">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Process"
            title="How We'll Work Together"
            description="A simple, transparent process from first conversation to launch."
          />
          <div className="grid gap-8 md:grid-cols-5">
            {processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent font-heading text-xl font-bold text-primary">
                  {step.step}
                </div>
                <h3 className="mt-4 font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="rounded-2xl bg-primary px-8 py-16 text-center md:px-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to start your project?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Book a free discovery call and let&apos;s scope out what success looks like for you.
            </p>
            <Link href="/contact" className="btn-primary mt-8 inline-flex">
              Book a Discovery Call <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
