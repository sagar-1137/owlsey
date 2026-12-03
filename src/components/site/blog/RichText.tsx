import React from "react";
import Link from "next/link";

/** Renders the small inline syntax used in blog posts: [text](/href) and **bold**. */
export const RichText: React.FC<{ text: string }> = ({ text }) => {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1]) {
      const href = match[2];
      parts.push(
        href.startsWith("http") ? (
          <a key={match.index} href={href} target="_blank" rel="noopener noreferrer">
            {match[1]}
          </a>
        ) : (
          <Link key={match.index} href={href}>
            {match[1]}
          </Link>
        ),
      );
    } else {
      parts.push(<strong key={match.index}>{match[3]}</strong>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
};

/** Plain text of the same syntax, for structured data and word counts. */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
