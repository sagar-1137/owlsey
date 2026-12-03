import React from "react";
import Link from "next/link";

export type HeroStat = { value: string; label: string };
export type HeroRow = { label: string; value?: string; href?: string; /** 0–1, draws a bar */ share?: number };

/**
 * The data card in a page hero, so each hero shows something of its own
 * (the reference gives every page hero a unique detail). Feed it real data
 * only — counts from src/data, confirmed facts (CLAUDE.md → Content honesty).
 * Bars are true shares of the numbers shown, never decoration.
 */
export const HeroPanel: React.FC<{
  label: string;
  stats?: HeroStat[];
  rows?: HeroRow[];
  rowsLabel?: string;
  steps?: string[];
  chips?: string[];
}> = ({ label, stats, rows, rowsLabel, steps, chips }) => (
  <aside className="s-hpanel" aria-label={label}>
    <p className="s-hpanel-label">
      <span className="s-hpanel-dot" aria-hidden="true" />
      {label}
    </p>

    {stats?.length ? (
      <dl className="s-hpanel-stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dd>{stat.value}</dd>
            <dt>{stat.label}</dt>
          </div>
        ))}
      </dl>
    ) : null}

    {rows?.length ? (
      <div className="s-hpanel-block">
        {rowsLabel ? <p className="s-hpanel-sub">{rowsLabel}</p> : null}
        <ul className="s-hpanel-rows">
          {rows.map((row) => {
            const body = (
              <>
                <span className="s-hpanel-row-name">{row.label}</span>
                {row.value ? <span className="s-hpanel-row-value">{row.value}</span> : null}
                {row.share !== undefined ? (
                  <span className="s-hpanel-bar" aria-hidden="true">
                    <span style={{ "--share": `${Math.round(row.share * 100)}%` } as React.CSSProperties} />
                  </span>
                ) : null}
              </>
            );
            return (
              <li key={row.label}>
                {row.href ? (
                  <Link href={row.href} className="s-hpanel-row">
                    {body}
                  </Link>
                ) : (
                  <div className="s-hpanel-row">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    ) : null}

    {steps?.length ? (
      <ol className="s-hpanel-steps">
        {steps.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {step}
          </li>
        ))}
      </ol>
    ) : null}

    {chips?.length ? (
      <ul className="s-hpanel-chips">
        {chips.map((chip) => (
          <li key={chip}>{chip}</li>
        ))}
      </ul>
    ) : null}
  </aside>
);
