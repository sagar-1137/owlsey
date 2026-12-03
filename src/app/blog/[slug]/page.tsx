import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostContent from "@/components/page/BlogPostContent";
import { BLOG_AUTHOR, BLOG_POSTS, getBlogPost } from "@/data/blogPosts";
import { pageMeta } from "@/lib/seo";

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: { absolute: "Article not found | Owlsey" } };
  const meta = pageMeta({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    imageAlt: post.title,
  });
  return {
    ...meta,
    authors: [{ name: BLOG_AUTHOR, url: "https://owlsey.com/about" }],
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
      section: post.category,
      tags: post.keywords,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return <BlogPostContent post={post} />;
}
