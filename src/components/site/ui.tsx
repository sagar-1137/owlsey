import React from "react";
import Link from "next/link";

/** The small arrow used inside pill buttons. */
export const Arrow: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 11 12" fill="none" aria-hidden="true" className={className}>
    <path d="M0 6h9.2M5.4 1.8 9.6 6l-4.2 4.2" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

type BtnProps = {
  href: string;
  children: React.ReactNode;
  tone?: "white" | "blue" | "black" | "ghost";
  arrow?: boolean;
  /** Arrow tilted up-right, for links that leave the page. */
  external?: boolean;
  className?: string;
  onClick?: () => void;
  tabIndex?: number;
};

/** Pill button with the rising elliptical fill on hover. */
export const Btn: React.FC<BtnProps> = ({ href, children, tone = "white", arrow = true, external, className = "", onClick, tabIndex }) => {
  const cls = `s-btn s-btn--${tone} ${external ? "s-btn--rot" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </>
  );
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} onClick={onClick} tabIndex={tabIndex} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick} tabIndex={tabIndex}>
      {inner}
    </Link>
  );
};

/** Clipping wrapper for the masked slide-up reveal. */
export const Mask: React.FC<{ children: React.ReactNode; className?: string; kind?: "title" | "text" }> = ({ children, className = "", kind = "title" }) => (
  <div className={`s-mask ${className}`}>
    <div data-m-up={kind}>{children}</div>
  </div>
);

/** Section index tab: the logo's corner triangle, the section's number on
    the page (a CSS counter, so it never goes stale) and its label. `right`
    is kept for existing callers but no longer draws anything. */
export const Subtitle: React.FC<{ children: React.ReactNode; right?: boolean; className?: string; as?: "p" | "h2" }> = ({
  children,
  className = "",
  as: Tag = "p",
}) => (
  <Tag className={`s-subtitle s-label ${className}`}>
    <span className="s-pluses" aria-hidden="true">
      <span className="s-plus" data-m-plus />
    </span>
    <span className="s-mask">
      <span data-m-up="text" style={{ display: "block" }}>
        {children}
      </span>
    </span>
  </Tag>
);
