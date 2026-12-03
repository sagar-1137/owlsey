import React from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Arrow } from "../ui";

export type CardItem = { href: string; title: string; Icon: LucideIcon; note?: string };

/** Dashed category cards with the gradient + corner-fold hover (as on Home). */
/** `level` keeps the outline valid: h2 when the grid sits right under the
    page's h1 (in a hero), h3 inside a section that has its own h2. */
export const CardGrid: React.FC<{ items: CardItem[]; className?: string; level?: 2 | 3 }> = ({
  items,
  className = "",
  level = 3,
}) => {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className={`s-cards ${className}`}>
      {items.map(({ href, title, Icon, note }) => (
        <Link key={href + title} href={href} className="s-card">
          <Icon className="s-card-icon" aria-hidden="true" />
          <span className="s-card-text">
            <Heading className="s-h4 s-card-name">{title}</Heading>
            {note ? <span className="s-card-note">{note}</span> : null}
          </span>
          <Arrow className="s-card-arrow" />
          <span className="s-card-bg" aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
};
