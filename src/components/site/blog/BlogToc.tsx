"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * "On this page" that follows the reader: the section being read is
 * highlighted, and the rail fills with reading progress. Plain links without
 * JavaScript; no animation under reduced motion (only the state changes).
 */
export const BlogToc: React.FC<{ items: Array<{ id: string; label: string }> }> = ({ items }) => {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const railRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = items.map(({ id }) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const article = document.querySelector<HTMLElement>(".b-article");
    if (!headings.length || !article) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // The current section is the last heading that has passed ~35% of the viewport.
      const line = window.innerHeight * 0.35;
      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
      }
      setActive(current);

      const box = article.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (line - box.top) / Math.max(1, box.height)));
      railRef.current?.style.setProperty("--toc-progress", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav className="b-toc" aria-label="On this page">
      <p className="b-side-label">On this page</p>
      <ol ref={railRef}>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "is-active" : undefined} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};
