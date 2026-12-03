import React from "react";
import { HelpCircle, LayoutGrid, RefreshCw, Workflow, Wrench, type LucideIcon } from "lucide-react";

/** The values are what the contact API and the emailed brief receive. */
export const DIRECTIONS: Array<{ value: string; Icon: LucideIcon }> = [
  { value: "Custom platform", Icon: LayoutGrid },
  { value: "Internal tool", Icon: Wrench },
  { value: "Integration / automation", Icon: Workflow },
  { value: "Improve an existing product", Icon: RefreshCw },
  { value: "Not sure yet", Icon: HelpCircle },
];

/**
 * "What do you need?" as a row of pills. Real radio inputs sit inside each
 * pill, so the form, keyboard (arrow keys) and screen readers behave as a
 * normal radio group; only the look changes. `tone` matches the surface:
 * `ink` for the dark Let's talk band, `paper` for the contact page.
 */
export const NeedPicker: React.FC<{ tone?: "ink" | "paper" }> = ({ tone = "ink" }) => (
  <fieldset className={`s-need s-need--${tone}`}>
    <legend className="s-need-legend">What do you need?</legend>
    <div className="s-need-options">
      {DIRECTIONS.map(({ value, Icon }, index) => (
        <label key={value} className="s-need-option">
          <input type="radio" name="direction" value={value} required defaultChecked={index === 0} />
          <Icon className="s-need-icon" aria-hidden="true" />
          <span>{value}</span>
        </label>
      ))}
    </div>
  </fieldset>
);
