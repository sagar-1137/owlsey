import React from "react";
import { Btn, Mask, Subtitle } from "../ui";

const VALUES = [
  {
    text: "Since 2020 we have delivered 28+ projects for growing businesses in India — client systems, and SaaS products we build and run ourselves.",
    count: 28,
    unit: "+",
    label: "projects delivered since 2020",
  },
  {
    text: "The core team is 7–8 engineers, joined by a specialist network when a project needs it. The people you meet in discovery are the people who build.",
    count: 8,
    prefix: "7–",
    label: "core engineers, plus a specialist network",
  },
];

/** Blue band: statement, two short paragraphs each over a counted value, coda. */
export const AboutNumbers: React.FC = () => (
  <section className="s-band s-band--blue s-section s-anum" aria-labelledby="anum-title" data-m-section data-dark>
    <hr className="s-rule" />
    <Subtitle as="p" className="s-numbers-sub">
      Owlsey in numbers
    </Subtitle>
    <Mask>
      <h2 id="anum-title" className="s-statement s-anum-statement">
        A small, senior studio — close enough that you talk to the people who build your software, every week.
      </h2>
    </Mask>

    <div className="s-anum-cols">
      {VALUES.map((value) => (
        <div key={value.label} className="s-anum-col" data-m-value>
          <Mask kind="text">
            <p className="s-anum-text">{value.text}</p>
          </Mask>
          <div className="s-value">
            <div className="s-value-head">
              <span className="s-value-num">
                {value.prefix}
                <span data-m-count={value.count}>{value.count}</span>
                {value.unit ? <small>{value.unit}</small> : null}
              </span>
              <p>{value.label}</p>
            </div>
            <div className="s-value-bar" aria-hidden="true">
              <span className="s-value-load" data-m-load style={{ "--load": "100%" } as React.CSSProperties} />
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="s-numbers-coda">
      <span className="s-plus" data-m-plus aria-hidden="true" />
      <Mask>
        <p className="s-h3">See how a project runs — from free discovery to support after launch.</p>
      </Mask>
      <Btn href="/experience">How we work</Btn>
    </div>
  </section>
);
