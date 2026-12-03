import React from "react";
import Link from "next/link";
import { BLOG_AUTHOR, BLOG_POSTS, type BlogBlock, type BlogPost, formatDate, readingMinutes, slugify } from "@/data/blogPosts";
import { getServicePage } from "@/data/servicePages";
import { getProjectCase } from "@/data/projectCases";
import { SitePage } from "@/components/site/SitePage";
import { LightHero } from "@/components/site/sections/PageHero";
import { Arrow, Btn } from "@/components/site/ui";
import { PostCard } from "@/components/site/blog/PostCard";
import { RichText, plainText } from "@/components/site/blog/RichText";
import { HomeTalk } from "@/components/site/home/HomeTalk";

const SITE = "https://owlsey.com";

const Block: React.FC<{ block: BlogBlock }> = ({ block }) => {
  if ("h2" in block) return <h2 id={slugify(block.h2)}>{block.h2}</h2>;
  if ("h3" in block) return <h3>{block.h3}</h3>;
  if ("p" in block) return <p><RichText text={block.p} /></p>;
  if ("ul" in block)
    return (
      <ul>
        {block.ul.map((item) => (
          <li key={item}><RichText text={item} /></li>
        ))}
      </ul>
    );
  if ("ol" in block)
    return (
      <ol>
        {block.ol.map((item) => (
          <li key={item}><RichText text={item} /></li>
        ))}
      </ol>
    );
  if ("note" in block)
    return (
      <aside className="b-note">
        {block.title ? <p className="b-note-title">{block.title}</p> : null}
        <p><RichText text={block.note} /></p>
      </aside>
    );
  return (
    <figure className="b-template">
      <figcaption>{block.title}</figcaption>
      <pre>{block.template.join("\n")}</pre>
    </figure>
  );
};

export default function BlogPostContent({ post }: { post: BlogPost }) {
  const toc = post.body.flatMap((block) => ("h2" in block ? [block.h2] : []));
  const service = getServicePage(post.service);
  const cases = post.projects.map(getProjectCase).filter((item) => item !== undefined);
  const more = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);
  const minutes = readingMinutes(post);
  const url = `${SITE}/blog/${post.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      datePublished: post.published,
      dateModified: post.updated ?? post.published,
      inLanguage: "en",
      articleSection: post.category,
      keywords: post.keywords.join(", "),
      wordCount: post.body.flatMap((b) => Object.values(b).flat()).join(" ").split(/\s+/).length,
      abstract: post.summary.map(plainText).join(" "),
      image: `${SITE}/opengraph-image`,
      author: { "@type": "Organization", name: BLOG_AUTHOR, url: `${SITE}/about` },
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <SitePage id="site-blog-post" header="light" accent={post.accent}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LightHero
        title={post.title}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.category },
        ]}
        intro={
          <>
            <p className="b-lead">{post.excerpt}</p>
            <p className="b-meta">
              <span>{BLOG_AUTHOR}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.published}>{formatDate(post.published)}</time>
              <span aria-hidden="true">·</span>
              <span>{minutes} min read</span>
            </p>
          </>
        }
      />

      <section className="s-band s-band--paper b-post" aria-label="Article">
        <aside className="b-side">
          <nav className="b-toc" aria-label="On this page">
            <p className="b-side-label">On this page</p>
            <ol>
              {toc.map((heading) => (
                <li key={heading}>
                  <a href={`#${slugify(heading)}`}>{heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          {service ? (
            <Link href={`/services/${service.slug}`} className="b-side-service">
              <span className="b-side-label">Related service</span>
              <span className="b-side-name">{service.name}</span>
              <Arrow />
            </Link>
          ) : null}
        </aside>

        <article className="b-article">
          <div className="b-summary">
            <p className="b-summary-title">In short</p>
            <ul>
              {post.summary.map((item) => (
                <li key={item}><RichText text={item} /></li>
              ))}
            </ul>
          </div>
          {post.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}

          {cases.length ? (
            <div className="b-cases">
              <p className="b-side-label">From our work</p>
              <ul>
                {cases.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/projects/${item.slug}`}>
                      <span className="b-case-label">{item.label}</span>
                      <span className="b-case-title">{item.title}</span>
                      <span className="b-case-text">{item.summary}</span>
                      <Arrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="b-end">
            <Btn href="/contact" tone="black">
              Send a brief
            </Btn>
            <Btn href="/blog" tone="white">
              All articles
            </Btn>
          </div>
        </article>
      </section>

      <section className="s-band s-band--paper b-more" aria-labelledby="more-title">
        <h2 id="more-title" className="s-h3">
          Keep reading
        </h2>
        <div className="b-grid">
          {more.map((item) => (
            <PostCard key={item.slug} post={item} headingLevel="h3" />
          ))}
        </div>
      </section>

      <HomeTalk intro="Planning something like this? Tell us what you want to build or fix. We reply within three business days — and sign an NDA first if you need one." />
    </SitePage>
  );
}
