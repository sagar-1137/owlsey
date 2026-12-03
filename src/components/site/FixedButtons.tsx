"use client";

import React, { useEffect, useState } from "react";
import { FileText, Mail } from "lucide-react";
import Link from "next/link";

/**
 * Bottom-right quick actions: appear after 200px of scroll, step aside once
 * the footer is in view, and flip to white over dark (`[data-dark]`) bands.
 */
export const FixedButtons: React.FC = () => {
  const [active, setActive] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    const darks = Array.from(document.querySelectorAll<HTMLElement>("[data-dark]"));
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const bottom = y + window.innerHeight;
      const footerTop = footer ? footer.getBoundingClientRect().top + y : Infinity;
      setActive(y > 200 && bottom <= footerTop);
      // The buttons sit ~50px above the viewport's bottom edge.
      const probe = window.innerHeight - 50;
      setOnDark(darks.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      }));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className={`s-fixed ${active ? "is-active" : ""} ${onDark ? "is-on-dark" : ""}`} aria-hidden={!active}>
      <a href="mailto:hello@owlsey.com" className="s-btn s-btn--black" tabIndex={active ? 0 : -1}>
        <Mail aria-hidden="true" />
        <span>Email us</span>
      </a>
      <Link href="/contact" className="s-btn s-btn--black" tabIndex={active ? 0 : -1}>
        <FileText aria-hidden="true" />
        <span>Send a brief</span>
      </Link>
    </div>
  );
};
