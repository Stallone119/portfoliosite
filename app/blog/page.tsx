import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import BlogCard from "@/components/BlogCard";
import { getAllBlogPosts } from "@/lib/mdx";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description: `Articles on software development, machine learning, and digital strategy by ${siteConfig.name}.`,
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <section className="pt-32 pb-20 md:pt-40">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Blog"
          title="Writing & Insights"
          description="Thoughts on software development, machine learning, and digital strategy — written to be useful, not just interesting."
        />
        {posts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-center text-foreground/60">No posts published yet. Check back soon.</p>
        )}
      </div>
    </section>
  );
}
