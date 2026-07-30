import Link from "next/link";
import { Github, Linkedin, Instagram, Mail, X as XIcon } from "lucide-react";
import { siteConfig } from "@/data/site-config";

const socialLinks = [
  { icon: Github, href: siteConfig.social.github, label: "GitHub" },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: XIcon, href: siteConfig.social.twitter, label: "X (Twitter)" },
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-custom py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-heading text-2xl font-bold text-white">
            {siteConfig.name}
          </h3>
          <p className="mt-4 max-w-sm text-white/70">{siteConfig.description}</p>
          <div className="mt-6 flex gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-accent hover:text-primary"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-accent">Navigate</h4>
          <ul className="space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-accent">Get in Touch</h4>
          <ul className="space-y-3 text-white/70">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-accent shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.location}</li>
            <li className="pt-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                {siteConfig.availability}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-white/60">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
