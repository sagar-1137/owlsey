#!/usr/bin/env node
// Refuses a commit that would put secrets in git. Run by .githooks/pre-commit (enabled by
// `npm install` through the "prepare" script); `npm run check:secrets` checks what is staged.
//
// Blocks: env files other than .env.example, key/credential files, and added lines that look
// like a real secret (provider key formats, private keys, or SECRET/TOKEN/PASSWORD/KEY = value).
// NEXT_PUBLIC_* values are public by design and allowed. A false alarm on one line can be
// waved through with an inline "allow-secret" comment on that line.
import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const files = git("diff", "--cached", "--name-only", "--diff-filter=ACMR").split("\n").filter(Boolean);

const BLOCKED_FILES = [
  [/(^|\/)\.env(?!\.example$)(\..+)?$/, "env file (keep it local; document keys in .env.example)"],
  [/(^|\/)\.dev\.vars/, "Wrangler local secrets"],
  [/\.(pem|key|p12|pfx|jks)$/, "key file"],
  [/(^|\/)(credentials|service-account)[^/]*\.json$/, "credentials file"],
];

const PATTERNS = [
  [/re_[A-Za-z0-9]{8,}_[A-Za-z0-9]{8,}/, "Resend API key"],
  [/\b\d{8,10}:AA[A-Za-z0-9_-]{30,}/, "Telegram bot token"],
  [/\b(sk|rk)_(live|test)_[A-Za-z0-9]{10,}/, "Stripe key"],
  [/\brzp_(live|test)_[A-Za-z0-9]{8,}/, "Razorpay key"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\b(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}/, "GitHub token"],
  [/\bglpat-[A-Za-z0-9_-]{20,}/, "GitLab token"],
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}/, "Slack token"],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, "Google API key"],
  // Turnstile site keys (public) are 24 characters; secrets are longer.
  [/\b0x4[A-Za-z0-9_-]{30,}\b/, "Cloudflare Turnstile secret"],
  [/\b(?!NEXT_PUBLIC_)[A-Z0-9_]*(SECRET|TOKEN|PASSWORD|PASSWD|PRIVATE_KEY|API_KEY|PRODUCT_KEY|ACCESS_KEY)[A-Z0-9_]*\s*[:=]\s*["']?[A-Za-z0-9_\-+/=.]{16,}/, "secret-looking assignment"],
];

const problems = [];
for (const file of files) {
  const blocked = BLOCKED_FILES.find(([re]) => re.test(file));
  if (blocked) {
    problems.push(`${file}: ${blocked[1]}`);
    continue;
  }
  let diff = "";
  try {
    diff = git("diff", "--cached", "-U0", "--no-color", "--", file);
  } catch {
    continue;
  }
  let line = 0;
  for (const text of diff.split("\n")) {
    const hunk = text.match(/^@@ -\d+(?:,\d+)? \+(\d+)/);
    if (hunk) { line = Number(hunk[1]); continue; }
    if (!text.startsWith("+") || text.startsWith("+++")) continue;
    if (!text.includes("allow-secret")) {
      const hit = PATTERNS.find(([re]) => re.test(text));
      if (hit) problems.push(`${file}:${line}: looks like a ${hit[1]}`);
    }
    line++;
  }
}

if (problems.length) {
  console.error("\n✋ Commit stopped: this would put secrets in git.\n");
  for (const p of problems) console.error(`  • ${p}`);
  console.error("\nKeep real values in .env.local / .env.production / .dev.vars (git-ignored) or in Cloudflare");
  console.error("Pages secrets, then unstage:  git restore --staged <file>\n");
  process.exit(1);
}
