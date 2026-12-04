"use client";

import React, { useRef, useState } from "react";
import { Arrow, Mask } from "../ui";
import { NeedPicker } from "../NeedPicker";
import { TurnstileSlot, useTurnstile } from "../Turnstile";

/** Same Pages Function and payload as the /contact page form. */
const FORM_ENDPOINT = "/api/contact";
const CONTACT_EMAIL = "hello@owlsey.com";

type Brief = { name: string; email: string; company: string; direction: string; context: string };

const mailtoFor = (brief: Brief) => {
  const lines = [`Name: ${brief.name}`, `Email: ${brief.email}`];
  if (brief.company) lines.push(`Company: ${brief.company}`);
  lines.push(`Direction: ${brief.direction}`, "", brief.context);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${brief.name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
};

export const HomeTalk: React.FC<{ intro?: string }> = ({
  intro = "Tell us what you need to build or fix. We reply within three business days with a considered answer — and we sign an NDA first if you need one.",
}) => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [brief, setBrief] = useState<Brief | null>(null);
  const submissionIdRef = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const turnstile = useTurnstile(formRef, slotRef);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    // Honeypot: real visitors never see or fill this field.
    if (String(form.get("website") ?? "")) return;

    const next: Brief = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      company: String(form.get("company") ?? "").trim(),
      direction: String(form.get("direction") ?? ""),
      context: String(form.get("context") ?? "").trim(),
    };
    setBrief(next);
    setStatus("sending");

    try {
      submissionIdRef.current ??= crypto.randomUUID();
      const params = new URLSearchParams(window.location.search);
      const attribution = Object.fromEntries(
        ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
          .map((key) => [key, params.get(key)?.slice(0, 100) ?? ""])
          .filter(([, value]) => value),
      );
      const turnstileToken = await turnstile.token();
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...next, budget: "", timeline: "", submissionId: submissionIdRef.current, attribution, turnstileToken }),
      });
      if (!response.ok) turnstile.reset();
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      // The brief must not be lost: offer the email hand-off below.
      turnstile.reset();
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="s-band s-band--ink s-section s-glow-bl" aria-labelledby="talk-title" data-m-section data-dark>
      <div className="s-talk">
        <div className="s-talk-intro">
          <Mask>
            <h2 id="talk-title" className="s-h2">
              Let&apos;s talk
            </h2>
          </Mask>
          <p className="s-p6">{intro}</p>
          <div className="s-talk-links">
            <a href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL} <Arrow className="-rotate-45" />
            </a>
            <span style={{ color: "var(--s-muted)" }}>Surat, Gujarat, India</span>
          </div>
        </div>

        {status === "sent" ? (
          <div className="s-form-status" role="status">
            Thank you{brief?.name ? `, ${brief.name}` : ""} — your brief is in. We will reply within three business days.
          </div>
        ) : (
          <form ref={formRef} className="s-form" onSubmit={onSubmit}>
            <NeedPicker tone="ink" />
            <input className="s-field" name="name" placeholder="Name" autoComplete="name" required maxLength={120} aria-label="Name" />
            <input className="s-field" name="email" type="email" placeholder="Email" autoComplete="email" required maxLength={254} aria-label="Email" />
            <input className="s-field" name="company" placeholder="Company (optional)" autoComplete="organization" maxLength={160} aria-label="Company" />
            <textarea className="s-field" name="context" placeholder="What do you want to build or improve?" required maxLength={2000} aria-label="Project details" />
            <div className="s-hp" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <TurnstileSlot ref={slotRef} />

            {status === "failed" && brief ? (
              <div className="s-form-status" role="alert">
                We couldn&apos;t send that just now. Your brief is not lost —{" "}
                <a href={mailtoFor(brief)}>send it by email instead</a>, or try again.
              </div>
            ) : null}

            <div className="s-form-foot">
              <p className="s-form-note">Free discovery. A written scope and fixed estimate before any build work begins.</p>
              <button type="submit" className="s-btn s-btn--blue" disabled={status === "sending"}>
                <span>{status === "sending" ? "Sending…" : "Send brief"}</span>
                <Arrow />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
