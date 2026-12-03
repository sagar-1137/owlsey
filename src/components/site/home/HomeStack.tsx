"use client";

import React, { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { SiCloudflare, SiDocker, SiFlutter, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiRedis, SiTypescript } from "react-icons/si";
import { Sparkles } from "lucide-react";
import { Subtitle } from "../ui";

type Tool = { name: string; use: string; Icon: IconType | typeof Sparkles };

/** The stack we actually ship with (same list as the old StackStrip). */
const rows: Tool[][] = [
  [
    { name: "Next.js", use: "Web frontends", Icon: SiNextdotjs },
    { name: "React", use: "Interfaces", Icon: SiReact },
    { name: "Flutter", use: "iOS & Android apps", Icon: SiFlutter },
    { name: "TypeScript", use: "End-to-end typing", Icon: SiTypescript },
    { name: "Node.js", use: "APIs & services", Icon: SiNodedotjs },
    { name: "NestJS", use: "Structured backends", Icon: SiNestjs },
  ],
  [
    { name: "PostgreSQL", use: "Relational data", Icon: SiPostgresql },
    { name: "Redis", use: "Caching & queues", Icon: SiRedis },
    { name: "Docker", use: "Repeatable deploys", Icon: SiDocker },
    { name: "Cloudflare", use: "Edge & hosting", Icon: SiCloudflare },
    { name: "Python", use: "Data & scripting", Icon: SiPython },
    { name: "Claude & OpenAI", use: "AI features", Icon: Sparkles },
  ],
];

const byName = new Map(rows.flat().map((tool) => [tool.name, tool]));

/**
 * Big marquee titles. Hovering one shows its mark in a blue badge that eases
 * after the cursor.
 */
export const HomeStack: React.FC = () => {
  const areaRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef(0);
  const shown = useRef<string | null>(null);
  const [tool, setTool] = useState<Tool | null>(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // The rows keep moving under a still cursor, so the hovered title is read
  // from the point under the pointer every frame, not from enter/leave events.
  const loop = () => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (rect && badgeRef.current) {
      const tx = pointer.current.x - rect.left;
      const ty = pointer.current.y - rect.top;
      current.current.x += (tx - current.current.x) * 0.12;
      current.current.y += (ty - current.current.y) * 0.12;
      badgeRef.current.style.transform = `translate(${current.current.x}px, ${current.current.y}px)`;
    }
    const hit = document.elementFromPoint(pointer.current.x, pointer.current.y)?.closest<HTMLElement>(".s-stack-item");
    const name = hit?.dataset.tool ?? null;
    if (name && name !== shown.current) {
      shown.current = name;
      setTool(byName.get(name) ?? null);
    }
    frame.current = requestAnimationFrame(loop);
  };

  const onEnter = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = areaRef.current?.getBoundingClientRect();
    pointer.current = { x: event.clientX, y: event.clientY };
    if (rect) current.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(loop);
  };

  const onMove = (event: React.PointerEvent) => {
    pointer.current = { x: event.clientX, y: event.clientY };
    if (!frame.current) onEnter(event);
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    shown.current = null;
    setTool(null);
  };

  const Icon = tool?.Icon;

  return (
    <section id="stack" className="s-band s-band--paper s-stack" aria-labelledby="stack-title" data-m-section>
      <hr className="s-rule" />
      <Subtitle as="h2" className="s-stack-sub">
        <span id="stack-title">Our stack</span>
      </Subtitle>

      <div ref={areaRef} className="s-stack-rows" onPointerEnter={onEnter} onPointerMove={onMove} onPointerLeave={onLeave}>
        {rows.map((items, i) => (
          <div key={i} className={`s-marquee ${i % 2 ? "s-marquee--reverse" : ""}`} style={{ "--s-marquee-speed": "60s" } as React.CSSProperties}>
            {[0, 1].map((copy) => (
              <div key={copy} className="s-facts" aria-hidden={copy === 1 || undefined}>
                {items.map((item) => (
                  <div key={item.name} className="s-stack-item" data-tool={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.use}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
        <div ref={badgeRef} className={`s-stack-badge ${tool ? "is-active" : ""}`} aria-hidden="true">
          {Icon ? <Icon /> : null}
        </div>
      </div>
    </section>
  );
};
