import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, User } from "lucide-react";
import { getAllBlogSlugs, getBlogPostBySlug, getAllBlogPosts } from "@/lib/mdx";
import { formatDate, readingTime } from "@/lib/utils";
import BlogCard from "@/components/BlogCard";

interface BlogPostPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
      images: [post.frontmatter.coverImage],
      type: "article",
      publishedTime: post.frontmatter.date,
    },
  };
}

function renderContent(content: string) {
  // Simple MDX-like rendering for headings, paragraphs, lists, and links
  const lines = content.split("\n");
  const elements: JSX.Element[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (line === "") {
      i++;
      continue;
    }

    // Headings
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} className="mt-10 mb-4 text-2xl font-bold text-primary">
          {line.replace("## ", "")}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} className="mt-8 mb-3 text-xl font-bold text-primary">
          {line.replace("### ", "")}
        </h3>
      );
      i++;
      continue;
    }

    // Unordered list items
    if (line.startsWith("- ")) {
      const listItems: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        listItems.push(lines[i].trim().replace("- ", ""));
        i++;
      }
      elements.push(
        <ul key={i} className="mb-4 ml-6 list-disc space-y-2 text-foreground/80">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Regular paragraph
    elements.push(
      <p key={i} className="mb-4 leading-relaxed text-foreground/80">
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return elements;
}

function renderInline(text: string): React.ReactNode {
  // Bold: **text**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    // Inline code: `text`
    const codeParts = part.split(/(`[^`]+`)/g);
    return codeParts.map((codePart, j) => {
      if (codePart.startsWith("`") && codePart.endsWith("`")) {
        return (
          <code key={`${i}-${j}`} className="rounded bg-light px-1.5 py-0.5 text-sm text-secondary">
            {codePart.slice(1, -1)}
          </code>
        );
      }
      // Links: [text](url)
      const linkParts = codePart.split(/(\[[^\]]+\]\([^)]+\))/g);
      return linkParts.map((linkPart, k) => {
        const match = linkPart.match(/\[([^\]]+)\]\(([^)]+)\)/);
        if (match) {
          return (
            <a
              key={`${i}-${j}-${k}`}
              href={match[2]}
              className="text-accent underline hover:text-secondary"
            >
              {match[1]}
            </a>
          );
        }
        return linkPart;
      });
    });
  });
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = getAllBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <article className="pt-32 pb-20 md:pt-40">
        <div className="container-custom max-w-3xl">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <div className="flex flex-wrap gap-2">
            {post.frontmatter.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-light px-3 py-1 text-xs font-medium text-secondary">
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-4 text-3xl md:text-4xl font-bold text-primary">
            {post.frontmatter.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-foreground/60">
            <span className="flex items-center gap-1.5">
              <User size={15} /> {post.frontmatter.author}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays size={15} /> {formatDate(post.frontmatter.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={15} /> {readingTime(post.content)} min read
            </span>
          </div>

          <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl shadow-card">
            <Image
              src={post.frontmatter.coverImage}
              alt={post.frontmatter.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg mt-10 max-w-none">
            {renderContent(post.content)}
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="section-padding bg-light/40">
          <div className="container-custom">
            <h2 className="mb-8 text-2xl md:text-3xl font-bold text-primary">Related Posts</h2>
            <div className="grid gap-8 sm:grid-cols-2">
              {relatedPosts.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}