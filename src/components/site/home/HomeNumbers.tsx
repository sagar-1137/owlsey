import React from "react";
import { Btn, Mask, Subtitle } from "../ui";

const FOUNDED = 2020;

type Value = {
  /** The number the counter runs to. */
  count: number;
  /** Shown before / after the counted number. */
  prefix?: string;
  unit?: string;
  label: string;
};

/**
 * The bars fill as the numbers count up. They are a motion accent, not a
 * chart: every bar fills completely, so no bar implies a ratio we can't back.
 */
export const HomeNumbers: React.FC<{ cta?: { href: string; label: string } | null }> = ({
  cta = { href: "/about", label: "About Owlsey" },
}) => {
  const years = new Date().getFullYear() - FOUNDED;
  const values: Value[] = [
    { count: 28, unit: "+", label: "projects delivered for growing businesses" },
    { count: years, unit: "yrs", label: `building custom software, since ${FOUNDED}` },
    { count: 8, prefix: "7–", label: "core engineers, plus a specialist network" },
    { count: 3, unit: "days", label: "at most for a considered reply (business days)" },
  ];

  return (
    <section id="numbers" className="s-band s-band--blue s-section" aria-labelledby="numbers-title" data-m-section data-dark>
      <hr className="s-rule" />
      <Subtitle as="p" className="s-numbers-sub">
        Owlsey in numbers
      </Subtitle>

      <Mask>
        <h2 id="numbers-title" className="s-statement s-numbers-statement">
          A small, senior studio — close enough that you talk to the people who build your software, every week.
        </h2>
      </Mask>

      <div className="s-values">
        {values.map((value) => (
          <div key={value.label} className="s-value" data-m-value>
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
        ))}
      </div>

      <div className="s-numbers-coda">
        <span className="s-plus" data-m-plus aria-hidden="true" />
        <Mask kind="text">
          <p className="s-lead">
            We also build and run SaaS products of our own — so we know what keeps software working long after launch, not
            just what it takes to ship it.
          </p>
        </Mask>
        {cta ? <Btn href={cta.href}>{cta.label}</Btn> : null}
      </div>
    </section>
  );
};
