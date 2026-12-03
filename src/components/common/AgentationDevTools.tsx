"use client";

import dynamic from "next/dynamic";

/* Dev-only feedback tool. Loaded through a dynamic import inside a
   NODE_ENV check, so production builds drop it entirely — a static import
   shipped ~90 KB to every visitor and injected its styles on load. */
const Agentation =
  process.env.NODE_ENV === "development"
    ? dynamic(() => import("agentation").then((m) => m.Agentation), { ssr: false })
    : () => null;

export function AgentationDevTools() {
  return <Agentation />;
}
