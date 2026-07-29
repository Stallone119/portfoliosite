import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/mdx";
import { formatDate, readingTime } from "@/lib/utils";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card-base group block overflow-hidden">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={post.frontmatter.coverImage}
          alt={post.frontmatter.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {post.frontmatter.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-light px-3 py-1 text-xs font-medium text-secondary">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="mt-3 text-lg font-bold text-primary line-clamp-2">
          {post.frontmatter.title}
        </h3>
        <p className="mt-2 text-sm text-foreground/70 line-clamp-2">{post.frontmatter.excerpt}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-foreground/50">
          <span className="flex items-center gap-1">
            <CalendarDays size={14} /> {formatDate(post.frontmatter.date)}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} /> {readingTime(post.content)} min read
          </span>
        </div>
      </div>
    </Link>
  );
}
