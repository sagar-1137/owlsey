"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ensureGsap } from "@/lib/gsap";
import { getLenis } from "@/components/common/SmoothScroll";
import { OwlseyLogo } from "@/components/common/OwlseyLogo";

/** Hard ceiling so a slow route can never leave the page covered. */
const MAX_COVER_MS = 4000;
/** Keep the logo on screen at least this long, so the cover never flickers. */
const MIN_HOLD_MS = 450;

/* Curtain shapes in a 100×100 box stretched to the viewport. The leading edge
   bows like the hero's silk: it rises curved, lands flat, leaves curved. */
const IN = {
  hidden: "M0 100 V100 Q50 100 100 100 V100 Z",
  curve: "M0 100 V40 Q50 -5 100 40 V100 Z",
  full: "M0 100 V0 Q50 0 100 0 V100 Z",
};
const OUT = {
  full: "M0 0 V100 Q50 100 100 100 V0 Z",
  curve: "M0 0 V60 Q50 105 100 60 V0 Z",
  hidden: "M0 0 V0 Q50 0 100 0 V0 Z",
};

/**
 * Route change as a curtain: an ink layer and a blue layer sweep up with a
 * curved edge, the Owlsey mark rises in, the route swaps underneath, then the
 * curtain carries on upward and uncovers the new page (whose hero animates in
 * as it appears). Internal link clicks are intercepted; new tabs, modifier
 * clicks, hashes on the same page, external links and downloads are left to
 * the browser. Reduced motion skips it entirely.
 */
export const PageTransition: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const coveringRef = useRef(false);
  const coveredAtRef = useRef(0);
  const failsafeRef = useRef<number | undefined>(undefined);
  const pendingHashRef = useRef("");
  const routeReadyRef = useRef<(() => void) | null>(null);

  const parts = () => {
    const overlay = overlayRef.current!;
    return {
      overlay,
      layers: Array.from(overlay.querySelectorAll<SVGPathElement>("[data-pt-layer]")),
      mark: overlay.querySelector<HTMLElement>("[data-pt-mark]")!,
      line: overlay.querySelector<HTMLElement>("[data-pt-line]")!,
    };
  };

  const reveal = () => {
    const gsap = ensureGsap();
    const { overlay, layers, mark, line } = parts();
    window.clearTimeout(failsafeRef.current);
    // The loading line may still be creeping; it finishes here instead.
    gsap.killTweensOf([mark, line]);
    const tl = gsap.timeline({
      onComplete: () => {
        coveringRef.current = false;
        delete overlay.dataset.active;
        document.documentElement.classList.remove("pt-on");
        gsap.set(layers, { attr: { d: IN.hidden } });
        gsap.set(mark, { yPercent: 110 });
        gsap.set(line, { scaleX: 0, opacity: 1 });
      },
    });
    tl.to(line, { scaleX: 1, duration: 0.2, ease: "power2.out" }, 0)
      .to(mark, { yPercent: -110, duration: 0.35, ease: "power3.in" }, 0.15)
      .to(line, { opacity: 0, duration: 0.2 }, 0.2)
      .set(layers, { attr: { d: OUT.full } }, 0.3);
    // Blue (top layer) lifts first; the ink layer trails just behind it, so
    // only a thin dark edge shows between the curtain and the new page.
    [...layers].reverse().forEach((layer, index) => {
      const at = 0.3 + index * 0.08;
      tl.to(layer, { attr: { d: OUT.curve }, duration: 0.4, ease: "power3.in" }, at).to(
        layer,
        { attr: { d: OUT.hidden }, duration: 0.3, ease: "power2.out" },
        at + 0.4,
      );
    });
  };

  /* The mark starts hidden below its mask. Set by GSAP (not CSS) so its
     transform is never parsed into a stray pixel offset. */
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    const { mark, line } = parts();
    ensureGsap().set(mark, { yPercent: 110 });
    ensureGsap().set(line, { scaleX: 0 });
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gsap = ensureGsap();

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // Same page (or same page + hash): let normal anchor scrolling happen.
      if (url.pathname === window.location.pathname) return;
      event.preventDefault();
      if (coveringRef.current) return;

      coveringRef.current = true;
      pendingHashRef.current = url.hash;
      // The curtain sits outside the page, so it borrows the colours of the
      // page being left: its accent and the dark base of its hero light.
      const site = document.querySelector<HTMLElement>(".site");
      if (site) {
        const style = getComputedStyle(site);
        for (const token of ["--s-blue", "--glow-base"]) {
          const value = style.getPropertyValue(token).trim();
          if (value) overlay.style.setProperty(token, value);
          else overlay.style.removeProperty(token);
        }
      }
      overlay.dataset.active = "true";
      // Tells the next page's hero to wait for the curtain before rising.
      document.documentElement.classList.add("pt-on");
      // Start fetching the next route while the curtain rises.
      router.prefetch(url.pathname);

      const { layers, mark, line } = parts();
      gsap.killTweensOf([...layers, mark, line]);
      gsap.set(layers, { attr: { d: IN.hidden } });
      gsap.set(mark, { yPercent: 110 });
      gsap.set(line, { scaleX: 0, opacity: 1 });

      const tl = gsap.timeline();
      layers.forEach((layer, index) => {
        tl.to(layer, { attr: { d: IN.curve }, duration: 0.35, ease: "power3.in" }, index * 0.08).to(
          layer,
          { attr: { d: IN.full }, duration: 0.25, ease: "power2.out" },
          ">",
        );
      });
      // Swap the route as soon as the screen is covered; the mark and the
      // loading line keep moving while the next page renders.
      tl.call(
        () => {
          coveredAtRef.current = performance.now();
          router.push(url.pathname + url.search + url.hash);
        },
        undefined,
        0.68,
      );
      tl.to(mark, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 0.4).to(
        line,
        { scaleX: 0.7, duration: 1.2, ease: "power1.out" },
        0.5,
      );

      // If the route never resolves, uncover rather than trap the visitor.
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = window.setTimeout(() => {
        if (coveringRef.current) reveal();
      }, MAX_COVER_MS);
    };

    // Capture phase so the curtain starts before Next's <Link> handles the click.
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // The new route has rendered: reset scroll under the cover, then reveal.
  useEffect(() => {
    if (!overlayRef.current || !coveringRef.current) return;

    const hash = pendingHashRef.current;
    pendingHashRef.current = "";
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const top = target ? target.getBoundingClientRect().top + window.scrollY - 100 : 0;
    getLenis()?.scrollTo(top, { immediate: true, force: true });
    window.scrollTo(0, top);

    const wait = Math.max(0, MIN_HOLD_MS - (performance.now() - coveredAtRef.current));
    const id = window.setTimeout(reveal, wait);
    routeReadyRef.current = () => window.clearTimeout(id);
    return () => routeReadyRef.current?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div ref={overlayRef} className="pt" aria-hidden="true">
      <svg className="pt-curtain" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <path data-pt-layer className="pt-layer pt-layer--ink" d={IN.hidden} />
        <path data-pt-layer className="pt-layer pt-layer--blue" d={IN.hidden} />
      </svg>
      <div className="pt-center">
        <div className="pt-mask">
          <div data-pt-mark className="pt-mark">
            <OwlseyLogo title="" />
          </div>
        </div>
        <span className="pt-track">
          <span data-pt-line className="pt-line" />
        </span>
      </div>
    </div>
  );
};
