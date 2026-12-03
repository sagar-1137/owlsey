import React from "react";
import { BLOG_POSTS } from "@/data/blogPosts";
import { SitePage } from "@/components/site/SitePage";
import { LightHero } from "@/components/site/sections/PageHero";
import { PostCard } from "@/components/site/blog/PostCard";
import { HomeTalk } from "@/components/site/home/HomeTalk";

const SITE = "https://owlsey.com";

export default function BlogContent() {
  const [featured, ...rest] = BLOG_POSTS;
  const categories = Array.from(new Set(BLOG_POSTS.map((post) => post.category)));

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Owlsey blog",
    url: `${SITE}/blog`,
    publisher: { "@id": `${SITE}/#organization` },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE}/blog/${post.slug}`,
      datePublished: post.published,
    })),
  };

  return (
    <SitePage id="site-blog" header="light">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LightHero
        title="Custom software insights"
        intro={
          <>
            <p>
              Practical notes from the team at Owlsey on planning, costing and building custom software — what we have
              learned from 28+ projects since 2020, written for the people who run the business.
            </p>
            <ul className="b-topics" aria-label="Topics">
              {categories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </>
        }
      />

      <section className="s-band s-band--paper b-list" aria-label="Articles" data-m-section>
        <PostCard post={featured} featured />
        <p className="b-list-label">All articles</p>
        <div className="b-rows">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <HomeTalk intro="Have a question these articles don't answer? Send a short brief — you'll get a considered reply within three business days." />
    </SitePage>
  );
}
