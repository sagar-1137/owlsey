import React from "react";
import type { Metadata } from "next";
import { SitePage } from "@/components/site/SitePage";
import { Btn } from "@/components/site/ui";
import { LightHero } from "@/components/site/sections/PageHero";

// Own title, no canonical: a missing page must not claim to be the home page.
export const metadata: Metadata = {
  title: { absolute: "Page not found | Owlsey" },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <SitePage id="site-404" header="light">
      <LightHero
        title="Page not found"
        intro={
          <>
            <p>The page you were looking for has moved or never existed. These will get you back on track.</p>
            <div className="s-statement-actions">
              <Btn href="/" tone="blue">
                Back to home
              </Btn>
              <Btn href="/projects" tone="black">
                See our work
              </Btn>
              <Btn href="/contact" tone="black">
                Contact us
              </Btn>
            </div>
          </>
        }
      />
    </SitePage>
  );
}
