import React from "react";
import { Mask, Subtitle } from "../ui";

/* A drawing of how a project is staffed: the project at the centre, the core
   team around it, the specialist network further out (dashed = joins when
   needed). Deterministic SVG, decorative only. */
const TeamDiagram: React.FC = () => {
  const core = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    return { x: 300 + Math.cos(a) * 130, y: 300 + Math.sin(a) * 130 };
  });
  const network = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 - Math.PI / 2 + 0.22;
    return { x: 300 + Math.cos(a) * 250, y: 300 + Math.sin(a) * 250 };
  });
  return (
    <svg viewBox="0 0 600 600" className="s-team-diagram" aria-hidden="true" focusable="false">
      <circle cx="300" cy="300" r="250" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 7" />
      <circle cx="300" cy="300" r="130" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="4 6" />
      {core.map((p, i) => (
        <line key={`l${i}`} x1="300" y1="300" x2={p.x} y2={p.y} stroke="var(--s-blue)" strokeOpacity="0.45" />
      ))}
      {network.map((p, i) => (
        <circle key={`n${i}`} cx={p.x} cy={p.y} r="7" fill="var(--s-paper)" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="2 3" />
      ))}
      {core.map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r="13" fill={i === 7 ? "var(--s-paper)" : "var(--s-blue)"} stroke="var(--s-blue)" strokeWidth="2" />
      ))}
      <circle cx="300" cy="300" r="46" fill="var(--s-ink)" />
      <path d="M284 300h32M300 284v32" stroke="#fff" strokeWidth="2" />
      <g className="s-team-legend" fontSize="15" fill="currentColor">
        <circle cx="30" cy="560" r="7" fill="var(--s-blue)" />
        <text x="46" y="565">Core engineers (7–8)</text>
        <circle cx="250" cy="560" r="7" fill="none" stroke="currentColor" strokeDasharray="2 3" />
        <text x="266" y="565">Specialist network</text>
      </g>
    </svg>
  );
};

const NOTES = [
  "Every project is carried by our core engineers — from free discovery to support after launch.",
  "When a project needs a specialist, they join from our network under the same scope and the same weekly demos.",
  "You see the team's work every week, in a demo — not in a status report.",
];

export const AboutTeam: React.FC = () => (
  <section className="s-band s-band--paper s-section s-team" aria-labelledby="team-title" data-m-section>
    <Subtitle as="p">The team</Subtitle>
    <div className="s-team-grid">
      <div className="s-team-head">
        <Mask>
          <h2 id="team-title" className="s-h2">
            A small, senior team. The people you meet are the people who build.
          </h2>
        </Mask>
      </div>
      <div className="s-team-visual">
        <TeamDiagram />
      </div>
      <ul className="s-team-notes">
        {NOTES.map((note) => (
          <li key={note}>
            <span className="s-plus" data-m-plus aria-hidden="true" />
            <Mask kind="text">
              <p>{note}</p>
            </Mask>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
