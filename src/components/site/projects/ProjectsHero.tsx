import React from "react";

/** Blue full-height hero as on the reference case-study list: title, then a short stacked lead. */
export const ProjectsHero: React.FC<{ title: string; lead: string[] }> = ({ title, lead }) => (
  <section className="s-phero p-hero" aria-labelledby="page-title" data-dark>
    <div className="s-hero-bg s-hero-bg--still" aria-hidden="true">
      <span />
    </div>
    <div className="s-phero-inner">
      <div className="s-phero-title">
        <span className="s-plus" aria-hidden="true" />
        <div className="s-mask">
          <h1 id="page-title" className="s-h2" data-m-hero>
            {title}
          </h1>
        </div>
      </div>
      <div className="p-hero-row">
        <div className="p-hero-lead">
          {lead.map((text) => (
            <div key={text} className="s-mask">
              <p data-m-hero>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
