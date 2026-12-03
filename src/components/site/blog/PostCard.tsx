import React from "react";
import Link from "next/link";
import { type BlogPost, formatDate, readingMinutes } from "@/data/blogPosts";
import { Arrow } from "@/components/site/ui";

/** A post in a list. It wears its own post's accent (`.s-accent`), so lists
    show the colours the posts open in — as a small mark, not a big image,
    so the titles stay the thing you read first. */
export const PostCard: React.FC<{ post: BlogPost; featured?: boolean; headingLevel?: "h2" | "h3" }> = ({
  post,
  featured,
  headingLevel = "h2",
}) => {
  const Heading = headingLevel;
  const meta = (
    <span className="b-meta">
      <time dateTime={post.published}>{formatDate(post.published)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingMinutes(post)} min read</span>
    </span>
  );

  if (featured) {
    return (
      <article className="b-feature s-accent" data-accent={post.accent}>
        <Link href={`/blog/${post.slug}`} className="b-feature-link">
          <span className="b-feature-art" aria-hidden="true">
            <span className="b-card-shape" />
          </span>
          <span className="b-feature-text">
            <span className="b-feature-top">
              <span className="b-chip">{post.category}</span>
              <span className="b-feature-tag">Start here</span>
            </span>
            <Heading className="b-feature-title">{post.title}</Heading>
            <span className="b-feature-excerpt">{post.excerpt}</span>
            <span className="b-feature-foot">
              {meta}
              <span className="b-read">
                Read the article <Arrow />
              </span>
            </span>
          </span>
        </Link>
      </article>
    );
  }

  return (
    <article className="b-row s-accent" data-accent={post.accent}>
      <Link href={`/blog/${post.slug}`} className="b-row-link">
        <span className="b-row-tile" aria-hidden="true">
          <span className="b-card-shape" />
        </span>
        <span className="b-row-main">
          <span className="b-chip">{post.category}</span>
          <Heading className="b-row-title">{post.title}</Heading>
          <span className="b-row-excerpt">{post.excerpt}</span>
        </span>
        <span className="b-row-side">
          {meta}
          <Arrow className="b-row-arrow" />
        </span>
      </Link>
    </article>
  );
};
