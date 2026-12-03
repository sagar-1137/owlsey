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
export const SitePage: React.FC<{ id: string; header?: "dark" | "light"; children: React.ReactNode }> = ({
  id,
  header = "dark",
  children,
}) => (
  <div id={id} className="site">
    <SiteMotion rootId={id} />
    <SiteHeader tone={header} />
    <main>{children}</main>
    <SiteFooter />
    <FixedButtons />
  </div>
);
