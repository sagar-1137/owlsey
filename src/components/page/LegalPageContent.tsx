"use client";

import React from "react";
import { OPEN_COOKIE_SETTINGS } from "@/components/common/CookieConsent";
import { SitePage } from "@/components/site/SitePage";
import { Arrow, Btn } from "@/components/site/ui";
import { LightHero } from "@/components/site/sections/PageHero";
import { RowsSection } from "@/components/site/sections/Rows";

type LegalClause = { title: string; body: string };

type LegalPageContentProps = {
  kind: "privacy" | "terms" | "cookies";
  eyebrow: string;
  title: string;
  accent: string;
  summary: string;
  updated: string;
  primaryNote: string;
  supportNote: string;
  clauses: LegalClause[];
};

/** Privacy, terms and cookies share one plain, readable layout. */
export function LegalPageContent({ kind, eyebrow, summary, updated, primaryNote, supportNote, clauses }: LegalPageContentProps) {
  return (
    <SitePage id={`site-${kind}`} header="light">
      <LightHero
        title={eyebrow}
        intro={
          <>
            <p>{summary}</p>
            <p className="s-legal-date">Last updated: {updated}</p>
          </>
        }
        side={
          <div className="s-legal-note">
            <p>{primaryNote}</p>
            <p className="s-legal-support">{supportNote}</p>
            {kind === "cookies" ? (
              <button type="button" className="s-btn s-btn--black" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
                <span>Manage cookie settings</span>
                <Arrow />
              </button>
            ) : (
              <Btn href="/contact" tone="black">
                Ask us a question
              </Btn>
            )}
          </div>
        }
      />

      <RowsSection label="Document details" rows={clauses.map(({ title, body }) => ({ title, body: <p>{body}</p> }))} numbered />
    </SitePage>
  );
}
