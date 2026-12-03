import React from "react";
import { PROJECT_CASES } from "@/data/projectCases";
import { Btn, Mask } from "../ui";

/** Centred close: the products we build and run ourselves. */
export const AboutProducts: React.FC = () => {
  const products = PROJECT_CASES.filter((project) => project.kind === "product");
  return (
    <section className="s-band s-band--paper s-section s-aprod" aria-labelledby="aprod-title" data-m-section>
      <div className="s-aprod-inner">
        <span className="s-plus" data-m-plus aria-hidden="true" />
        <Mask>
          <h2 id="aprod-title" className="s-h2">
            We also build our own products
          </h2>
        </Mask>
        <Mask kind="text">
          <p className="s-aprod-text">
            Alongside client work we build and run SaaS products of our own{products.length ? ` — like ${products.map((p) => p.title).join(" and ")}` : ""}.
            Running our own software keeps us honest about what it takes to keep a system working after launch, not just
            what it takes to ship it.
          </p>
        </Mask>
        <div className="s-statement-actions">
          {products.map((product) => (
            <Btn key={product.slug} href={`/projects/${product.slug}`} tone="blue">
              {`See ${product.title}`}
            </Btn>
          ))}
          <Btn href="/projects" tone="black">
            All projects
          </Btn>
        </div>
      </div>
    </section>
  );
};
