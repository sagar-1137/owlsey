"use client";

import React, { useEffect, useRef } from "react";
import { CalendarCheck, FileLock2, FileSignature, KeyRound, LifeBuoy, MailCheck, MonitorPlay, Search, type LucideIcon } from "lucide-react";
import { Subtitle } from "../ui";

type Item = { title: string; sub: string; Icon: LucideIcon };

/* Where the reference lists awards, we list what we promise in writing.
   Every line is a confirmed fact (CLAUDE.md → Content honesty). */
const ROWS: Item[][] = [
  [
    { title: "Free discovery", sub: "Before any commitment", Icon: Search },
    { title: "Fixed estimate", sub: "A written scope before build starts", Icon: FileSignature },
    { title: "Weekly demos", sub: "Progress you can see, every week", Icon: MonitorPlay },
    { title: "Code & IP are yours", sub: "Everything is handed over", Icon: KeyRound },
  ],
  [
    { title: "NDA on request", sub: "Signed before details are shared", Icon: FileLock2 },
    { title: "Support after launch", sub: "First months free, per agreement", Icon: LifeBuoy },
    { title: "Replies in three days", sub: "A considered answer, in business days", Icon: MailCheck },
    { title: "Building since 2020", sub: "28+ projects delivered", Icon: CalendarCheck },
  ],
];

/**
 * Two rows of large titles drifting in opposite directions; hovering one
 * pauses its row and shows a dashed icon card that follows the pointer.
 */
export const AboutCommitments: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const area = card.parentElement as HTMLElement;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, active: string | null = null;
    const tick = () => {
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      card.style.transform = `translate(${x}px, ${y}px)`;
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      tx = event.clientX - box.left + 24;
      ty = event.clientY - box.top - 140;
      const item = (event.target as Element).closest<HTMLElement>(".s-cmt-item");
      const key = item?.dataset.key ?? null;
      if (key !== active) {
        active = key;
        area.querySelectorAll(".s-cmt-icon").forEach((el) => el.classList.toggle("is-on", (el as HTMLElement).dataset.key === key));
        card.classList.toggle("is-active", Boolean(key));
        if (key && !frame) {
          x = tx;
          y = ty;
        }
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      active = null;
      card.classList.remove("is-active");
      cancelAnimationFrame(frame);
      frame = 0;
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="s-band s-band--ink s-section s-cmt s-glow-tr" aria-labelledby="cmt-title" data-m-section data-dark>
      <hr className="s-rule" />
      <Subtitle as="h2" className="s-cmt-sub">
        <span id="cmt-title">What you can count on</span>
      </Subtitle>

      <div className="s-cmt-area">
        {ROWS.map((row, r) => (
          <div key={r} className="s-cmt-inner">
            {/* Two copies so the loop is seamless; the copy is hidden from AT. */}
            {[0, 1].map((copy) => (
              <ul key={copy} className={`s-cmt-row ${r ? "s-cmt-row--right" : ""}`} aria-hidden={copy === 1 || undefined}>
                {row.map((item) => (
                  <li key={item.title} className="s-cmt-item" data-key={item.title}>
                    <span className="s-cmt-title">{item.title}</span>
                    <span className="s-cmt-subline">{item.sub}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
        <div ref={cardRef} className="s-cmt-card" aria-hidden="true">
          <div ref={iconRef}>
            {ROWS.flat().map(({ title, Icon }) => (
              <span key={title} className="s-cmt-icon" data-key={title}>
                <Icon />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
