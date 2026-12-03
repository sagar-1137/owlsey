/**
 * Extra depth for a case study page (/projects/[slug]). Written only from
 * what the case already states in projectCases.ts — scope, system, stack,
 * challenge, outcome — never new facts: no numbers, dates, durations, team
 * sizes, client names, tools or results that the case data does not contain.
 */
export type CaseDetail = {
  /** "How it works": 3–4 steps through the system, in the order work flows. */
  approach: Array<{ title: string; text: string }>;
  /** "Choices that mattered": 2–3 design decisions and why they fit the problem. */
  decisions: Array<{ title: string; text: string }>;
};
