"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="container-custom flex items-center justify-between py-4"
      >
        <Link
          href="/"
          className="font-heading text-xl md:text-2xl font-bold text-primary"
        >
          {siteConfig.name}
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-accent",
                  pathname === item.href ? "text-accent" : "text-primary"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/contact" className="hidden md:inline-flex btn-primary text-sm py-2.5">
          Hire Me <ArrowUpRight size={16} />
        </Link>

        <button
          className="md:hidden text-primary"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-background border-t border-light px-6 pb-6 animate-slide-up"
        >
          <ul className="flex flex-col gap-1 pt-4">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block py-3 text-base font-medium border-b border-light/60",
                    pathname === item.href ? "text-accent" : "text-primary"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-primary w-full mt-4">
            Hire Me <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
