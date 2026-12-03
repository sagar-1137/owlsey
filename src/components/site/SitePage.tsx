import React from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SiteMotion } from "./SiteMotion";
import { FixedButtons } from "./FixedButtons";

/**
 * The shell every page in the new design shares: header, motion layer,
 * footer and the bottom-right quick actions. `header="light"` is for pages
 * that open on a white hero (dark header text until the bar turns blue).
 */
export type PageAccent = "blue" | "cyan" | "green" | "magenta" | "orange";

export const SitePage: React.FC<{
  id: string;
  header?: "dark" | "light";
  /** The page's colour from the logo; re-tints header bar, blue bands and buttons. */
  accent?: PageAccent;
  children: React.ReactNode;
}> = ({ id, header = "dark", accent = "blue", children }) => (
  <div id={id} className="site" data-accent={accent === "blue" ? undefined : accent}>
    <SiteMotion rootId={id} />
    <SiteHeader tone={header} />
    <main>{children}</main>
    <SiteFooter />
    <FixedButtons />
  </div>
);
