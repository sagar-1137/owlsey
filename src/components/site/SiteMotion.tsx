"use client";

import { useEffect } from "react";
import { ensureGsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Page motion for the new design:
 * - hero title and copy rise out of their masks on load;
 * - section titles / copy (`[data-m-up]`) rise out of masks as each section nears;
 * - "+" markers (`[data-m-plus]`) grow in;
 * - value bars (`[data-m-load]`) fill while their numbers count up;
 * - image bands (`[data-m-parallax]`) and glow layers (`[data-m-drift]`) move
 *   with the scroll.
 * Reveal and scroll effects run on desktop with a fine pointer only, and not
 * at all under reduced motion — there the page is simply static.
 */
export const SiteMotion: React.FC<{ rootId: string }> = ({ rootId }) => {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    root.classList.add("m-ready");

    const desktop = window.matchMedia(
      "(min-width: 1025px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!desktop) return;

    const gsap = ensureGsap();
    const ctx = gsap.context(() => {
      // Hero, on load.
      // After a page transition the hero waits until the curtain lifts.
      const behindCurtain = document.documentElement.classList.contains("pt-on");
      gsap.from(root.querySelectorAll("[data-m-hero]"), { y: 200, duration: 1.8, ease: "power4.out", delay: behindCurtain ? 0.85 : 0 });

      root.querySelectorAll<HTMLElement>("[data-m-section]").forEach((section) => {
        const trigger = { trigger: section, start: "top 92%" };

        // Titles and text lines stagger on their own counters, as in the
        // reference: title n waits n × 0.15s, text line n waits n × 0.15s.
        const counters = { title: 0, text: 0 };
        section.querySelectorAll<HTMLElement>("[data-m-up]").forEach((el) => {
          if (el.closest("[data-m-hero-wrap]")) return;
          const kind = el.dataset.mUp === "text" ? "text" : "title";
          const index = counters[kind]++;
          gsap.from(el, {
            y: kind === "text" ? 200 : 300,
            duration: 1.8,
            ease: "power4.out",
            delay: Math.min(index, 12) * 0.15,
            scrollTrigger: trigger,
          });
        });

        section.querySelectorAll<HTMLElement>("[data-m-plus]").forEach((el, index) => {
          gsap.from(el, {
            scale: 0.1,
            duration: 1.8,
            ease: "power4.out",
            delay: index * 0.3,
            scrollTrigger: { trigger: section, start: "top 110%" },
          });
        });

        section.querySelectorAll<HTMLElement>("[data-m-load]").forEach((bar, index) => {
          const counter = bar.closest("[data-m-value]")?.querySelector<HTMLElement>("[data-m-count]");
          const target = Number(counter?.dataset.mCount ?? 0);
          const state = { n: 0 };
          gsap
            .timeline({ scrollTrigger: { trigger: section, start: "top 60%" }, delay: index * 0.5 })
            .from(bar, { width: 0, duration: 1.8, ease: "power4.out" }, 0)
            .to(
              state,
              {
                n: target,
                duration: 1.6,
                ease: "power2.out",
                onUpdate: () => {
                  if (counter) counter.textContent = String(Math.round(state.n));
                },
              },
              0,
            );
        });
      });

      root.querySelectorAll<HTMLElement>("[data-m-parallax]").forEach((container) => {
        const image = container.querySelector("[data-m-parallax-img]");
        if (!image) return;
        const movement = container.offsetHeight * 0.15;
        gsap.fromTo(
          image,
          { y: -movement },
          { y: movement, ease: "none", scrollTrigger: { trigger: container, scrub: true, end: "bottom top", invalidateOnRefresh: true } },
        );
      });

      // Collage pictures move at their own speed while their section passes.
      root.querySelectorAll<HTMLElement>("[data-m-speed]").forEach((el) => {
        const speed = Number(el.dataset.mSpeed ?? 0);
        gsap.fromTo(
          el,
          { y: speed * 120 },
          { y: speed * -120, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      root.querySelectorAll<HTMLElement>("[data-m-drift]").forEach((layer) => {
        const section = layer.closest("section, footer") ?? layer;
        gsap.from(layer, {
          y: layer.dataset.mDrift === "bottom" ? 500 : -100,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "top 30%", scrub: 3 },
        });
      });
    }, root);

    // Fonts and images change heights after first layout.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [rootId]);

  return null;
};
