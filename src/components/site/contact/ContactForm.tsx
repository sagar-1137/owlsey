"use client";

import React, { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Arrow } from "../ui";
import { NeedPicker } from "../NeedPicker";
import { TurnstileSlot, useTurnstile } from "../Turnstile";


/* Optional qualifiers. "Not sure" is a first-class answer so nobody is blocked. */
/* In US dollars, so a client in any country reads them the same way.
   Roughly the old rupee bands (₹5L / 15L / 40L), rounded. */
const BUDGETS = ["Under $5k", "$5k–15k", "$15k–50k", "$50k+", "Not sure yet"];
const TIMELINES = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"];

/** The Pages Function relays to Owlsey Console using a server-side product key. */
const FORM_ENDPOINT = "/api/contact";
export const CONTACT_EMAIL = "hello@owlsey.com";

type Brief = { name: string; email: string; company: string; direction: string; budget: string; timeline: string; context: string };

const briefText = (brief: Brief) => {
  const lines = [`Name: ${brief.name}`, `Email: ${brief.email}`];
  if (brief.company) lines.push(`Company: ${brief.company}`);
  lines.push(`Direction: ${brief.direction}`);
  if (brief.budget) lines.push(`Budget: ${brief.budget}`);
  if (brief.timeline) lines.push(`Timeline: ${brief.timeline}`);
  lines.push("", "Context:", brief.context);
  return lines.join("\n");
};

const mailtoFor = (brief: Brief) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${brief.name}`)}&body=${encodeURIComponent(briefText(brief))}`;

const Chips: React.FC<{ legend: string; options: string[]; value: string; onChange: (v: string) => void }> = ({ legend, options, value, onChange }) => (
  <fieldset className="c-chips">
    <legend>{legend}</legend>
    <div role="radiogroup" aria-label={legend}>
      {options.map((option) => (
        <button key={option} type="button" role="radio" aria-checked={value === option} onClick={() => onChange(value === option ? "" : option)}>
          {option}
        </button>
      ))}
    </div>
  </fieldset>
);

export const ContactForm: React.FC = () => {
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [contextLength, setContextLength] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "ready">("idle");
  const [brief, setBrief] = useState<Brief | null>(null);
  const [copied, setCopied] = useState(false);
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
      budget,
      timeline,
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
        body: JSON.stringify({ ...next, submissionId: submissionIdRef.current, attribution, turnstileToken }),
      });
      turnstile.reset();
      if (response.ok) {
        setStatus("sent");
        return;
      }
    } catch {
      // Fall through to the hand-off below — the brief must not be lost.
    }
    setStatus("ready");
  };

  const copyBrief = async () => {
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(briefText(brief));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (status === "sent" || status === "ready") {
    return (
      <div className="c-form c-done" role="status" aria-live="polite">
        {status === "sent" ? (
          <>
            <p className="s-h4">Brief received.</p>
            <p>
              Thanks{brief?.name ? `, ${brief.name.split(" ")[0]}` : ""}. You&apos;ll hear back within three business days at{" "}
              {brief?.email}.
            </p>
          </>
        ) : (
          <>
            <p className="s-h4">Your brief is ready.</p>
            <p>We couldn&apos;t send it just now. Send it from your email app, or copy it and send it to {CONTACT_EMAIL}.</p>
            <div className="c-done-actions">
              {brief ? (
                <a href={mailtoFor(brief)} className="s-btn s-btn--blue">
                  <span>Open email app</span>
                  <Arrow />
                </a>
              ) : null}
              <button type="button" onClick={copyBrief} className="s-btn s-btn--black">
                <span>{copied ? "Copied" : "Copy brief"}</span>
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              </button>
            </div>
          </>
        )}
        <button type="button" className="s-textlink" onClick={() => setStatus("idle")}>
          Edit brief
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className="c-form" onSubmit={onSubmit} aria-label="Project brief">
      <NeedPicker tone="paper" />
      <input className="c-field" name="name" placeholder="Name *" autoComplete="name" required maxLength={120} aria-label="Name" />
      <input className="c-field" name="email" type="email" placeholder="Work email *" autoComplete="email" required maxLength={254} aria-label="Work email" />
      <input className="c-field" name="company" placeholder="Company (optional)" autoComplete="organization" maxLength={160} aria-label="Company" />
      <Chips legend="Budget" options={BUDGETS} value={budget} onChange={setBudget} />
      <Chips legend="Timeline" options={TIMELINES} value={timeline} onChange={setTimeline} />
      <div className="c-field-wrap">
        <textarea
          className="c-field"
          name="context"
          placeholder="What should the software improve, replace or make possible? *"
          required
          minLength={20}
          maxLength={2000}
          aria-label="Project context"
          aria-describedby="context-count"
          onChange={(event) => setContextLength(event.target.value.length)}
        />
        <span id="context-count" className="c-field-count">
          {contextLength} / 2000
        </span>
      </div>
      <div className="s-hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <TurnstileSlot ref={slotRef} />
      <div className="c-form-foot">
        <p className="c-form-note">NDA on request · Code &amp; IP are yours · Free discovery</p>
        <button type="submit" className="s-btn s-btn--blue" disabled={status === "sending"}>
          <span>{status === "sending" ? "Sending…" : "Send brief"}</span>
          <Arrow />
        </button>
      </div>
    </form>
  );
};

