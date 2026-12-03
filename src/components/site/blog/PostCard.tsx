import React from "react";
import Link from "next/link";
import { type BlogPost, formatDate, readingMinutes } from "@/data/blogPosts";

/** A post in a list. It wears its own post's accent (`.s-accent`), so the
    blog index shows the same colours the posts open in. */
export const PostCard: React.FC<{ post: BlogPost; featured?: boolean; headingLevel?: "h2" | "h3" }> = ({
  post,
  featured,
  headingLevel = "h2",
}) => {
  const Heading = headingLevel;
  return (
    <article className={`b-card s-accent ${featured ? "b-card--featured" : ""}`} data-accent={post.accent}>
      <Link href={`/blog/${post.slug}`} className="b-card-link">
        <span className="b-card-art" aria-hidden="true">
          <span className="b-card-shape" />
        </span>
        <span className="b-card-text">
          <span className="b-chip">{post.category}</span>
          <Heading className="b-card-title">{post.title}</Heading>
          <span className="b-card-excerpt">{post.excerpt}</span>
          <span className="b-meta">
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingMinutes(post)} min read</span>
          </span>
        </span>
      </Link>
    </article>
  );
};
