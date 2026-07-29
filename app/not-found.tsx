import Link from "next/link";
import { Home, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-custom flex min-h-[70vh] flex-col items-center justify-center text-center py-24">
      <p className="font-heading text-8xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">Page not found</h1>
      <p className="mt-3 max-w-md text-foreground/70">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn-primary">
          <Home size={18} /> Back to Home
        </Link>
        <Link href="/contact" className="btn-secondary">
          Contact Me <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
