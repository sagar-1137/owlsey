"use client";

import React, { useCallback, useEffect, useRef } from "react";

/* Cloudflare Turnstile for the brief forms. The script loads only once the visitor starts
   filling the form (focus inside it), so it never weighs on page load. "interaction-only":
   most visitors never see it; a suspicious one gets a check in place. Without
   NEXT_PUBLIC_TURNSTILE_SITE_KEY nothing loads and forms post without a token. */

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let scriptPromise: Promise<void> | null = null;
const loadScript = () => {
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    if (window.turnstile) return resolve();
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("turnstile"));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
};

/** Renders the widget into `slot` on first focus inside `form`; `token()` waits up to 8 s for it. */
export const useTurnstile = (formRef: React.RefObject<HTMLFormElement | null>, slotRef: React.RefObject<HTMLDivElement | null>) => {
  const widgetRef = useRef<string | null>(null);
  const tokenRef = useRef("");
  const waitersRef = useRef<((token: string) => void)[]>([]);

  const start = useCallback(async () => {
    if (!TURNSTILE_SITE_KEY || widgetRef.current || !slotRef.current) return;
    try {
      await loadScript();
    } catch {
      return;
    }
    if (widgetRef.current || !slotRef.current || !window.turnstile) return;
    widgetRef.current = window.turnstile.render(slotRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      appearance: "interaction-only",
      action: "brief",
      callback: (token: string) => {
        tokenRef.current = token;
        waitersRef.current.splice(0).forEach((resolve) => resolve(token));
      },
      "expired-callback": () => {
        tokenRef.current = "";
      },
      "error-callback": () => {
        tokenRef.current = "";
      },
    });
  }, [slotRef]);

  useEffect(() => {
    const form = formRef.current;
    if (!form || !TURNSTILE_SITE_KEY) return;
    const onFocus = () => void start();
    form.addEventListener("focusin", onFocus, { once: true });
    return () => form.removeEventListener("focusin", onFocus);
  }, [formRef, start]);

  useEffect(
    () => () => {
      if (widgetRef.current) window.turnstile?.remove(widgetRef.current);
    },
    [],
  );

  /** The current token, or "" if none arrives in time (the server then refuses and the brief falls back to email). */
  const token = useCallback(async (): Promise<string> => {
    if (!TURNSTILE_SITE_KEY) return "";
    void start();
    if (tokenRef.current) return tokenRef.current;
    return new Promise<string>((resolve) => {
      waitersRef.current.push(resolve);
      window.setTimeout(() => resolve(tokenRef.current), 8000);
    });
  }, [start]);

  /** A token is single-use: get a fresh one after every submit. */
  const reset = useCallback(() => {
    tokenRef.current = "";
    if (widgetRef.current) window.turnstile?.reset(widgetRef.current);
  }, []);

  return { token, reset };
};

export const TurnstileSlot = React.forwardRef<HTMLDivElement>(function TurnstileSlot(_, ref) {
  return TURNSTILE_SITE_KEY ? <div ref={ref} className="s-turnstile" /> : null;
});
