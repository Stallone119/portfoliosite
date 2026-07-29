import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import FaqAccordion from "@/components/FaqAccordion";
import ContactForm from "./ContactForm";
import { faqs } from "@/data/faq";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for freelance and contract software development, machine learning, and digital strategy projects.`,
};

const contactInfo = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Clock, label: "Response Time", value: "Within 1–2 business days" },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-40">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Together"
            description="Have a project, opportunity, or question in mind? Fill out the form and I'll respond within 1–2 business days."
          />

          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            <div className="lg:col-span-2 space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="card-base flex items-start gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-secondary">{label}</p>
                    {href ? (
                      <a href={href} className="text-foreground/80 hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="text-foreground/80">{value}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="card-base p-5 bg-light/60">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-secondary">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  {siteConfig.availability}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light/40">
        <div className="container-custom">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
