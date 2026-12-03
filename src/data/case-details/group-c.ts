import type { CaseDetail } from "./types";

export const DETAILS: Record<string, CaseDetail> = {
  "sentinel-monitor": {
    approach: [
      {
        title: "Collect health signals",
        text: "Signal collectors gather health and failure information from the services that were previously only visible in separate logs and tools.",
      },
      {
        title: "Organise the events",
        text: "Incoming signals are kept as event history, so each failure sits alongside what happened before it rather than as an isolated line in a log.",
      },
      {
        title: "Route meaningful alerts",
        text: "Alert rules decide which events need attention and send those on, so the team hears about the failures that matter instead of every signal.",
      },
      {
        title: "Show it in one console",
        text: "The monitoring console brings service health, active alerts and recent events into one view, giving the team a clear starting point for investigation.",
      },
    ],
    decisions: [
      {
        title: "Rules before notifications",
        text: "The problem was not a lack of signals but too many scattered ones. Putting alert rules between collection and notification keeps the alerts actionable rather than adding another stream to scan.",
      },
      {
        title: "Keep the event history",
        text: "Seeing an alert is only the first step. Keeping events in order next to the alert lets the team understand an active issue without going back to disconnected tools.",
      },
      {
        title: "One focused view",
        text: "A single operational dashboard replaces checking several places, which is what delayed a clear picture of active issues in the first place.",
      },
    ],
  },
  "commerce-sidecar": {
    approach: [
      {
        title: "Read the active page",
        text: "Content scripts read the store or marketplace page the operator already has open, so the tools know what they are looking at.",
      },
      {
        title: "Offer page-aware actions",
        text: "A side panel sits next to the page and shows the actions that fit it, instead of sending the operator to another tab or internal tool.",
      },
      {
        title: "Capture structured data",
        text: "Details that used to be copied by hand are captured from the page into a consistent structure, so each operator's inputs look the same.",
      },
      {
        title: "Hand off to the backend",
        text: "The extension connects directly to the supporting workflow through a backend integration, so a captured record or action lands where the team needs it.",
      },
    ],
    decisions: [
      {
        title: "A side panel, not a new app",
        text: "The daily work already happened in the browser. Putting the tools in a Chrome side panel beside the active page removes the tab switching rather than moving it somewhere else.",
      },
      {
        title: "Capture instead of copy",
        text: "Repeated copying is slow and inconsistent. Reading values from the page into structured fields gives the backend cleaner inputs and spares the operator a manual step.",
      },
      {
        title: "Actions follow the page",
        text: "Showing only the actions that apply to the current page keeps the panel small and useful, rather than a long menu the operator has to search.",
      },
    ],
  },
  flowforge: {
    approach: [
      {
        title: "Start from a clear trigger",
        text: "Each workflow begins on a defined event: a webhook from another tool, a schedule, or a business event, so it is obvious why a run started.",
      },
      {
        title: "Transform the data",
        text: "Data from the trigger is reshaped into the form the next tool expects, replacing the manual transfers teams had been repeating.",
      },
      {
        title: "Call the connected tools",
        text: "REST API connections carry out the transfers and follow-ups across tools, each as a visible step in an n8n workflow rather than a hidden script.",
      },
      {
        title: "Route failures to people",
        text: "When a step fails, an error route hands it to the team at a set point, so problems are seen instead of silently stopping the process.",
      },
    ],
    decisions: [
      {
        title: "Visual workflows over scripts",
        text: "Isolated scripts are hard for anyone but their author to follow. Building in n8n keeps each process visible, so the team can understand and adjust it themselves.",
      },
      {
        title: "Modular pieces",
        text: "Splitting work into modular workflows with their own triggers keeps each one small enough to change without unsettling the others.",
      },
      {
        title: "Failure routes from the start",
        text: "The original pain included not knowing when a step failed. Designing error routes and handoff points into every workflow answers that directly, rather than adding monitoring later.",
      },
    ],
  },
  "telegram-ops": {
    approach: [
      {
        title: "Receive the command",
        text: "A team member sends a command to the Telegram bot, and the message reaches a webhook service that works out what is being asked.",
      },
      {
        title: "Run the backend action",
        text: "The automation layer carries out the supported action in the existing digital process, instead of someone doing it by hand after a message.",
      },
      {
        title: "Reply with structure",
        text: "The bot answers with a structured response, so the person sees clearly what happened and what, if anything, comes next.",
      },
      {
        title: "Push updates out",
        text: "When something changes in the backend workflow, the bot sends an automated alert to the right people in Telegram without anyone writing it.",
      },
    ],
    decisions: [
      {
        title: "Use the familiar interface",
        text: "Putting actions inside a familiar messaging interface means people do not have to learn another tool or open an admin panel for small, frequent tasks.",
      },
      {
        title: "Two-way, not just alerts",
        text: "Treating Telegram only as a notification channel would leave the manual steps in place. Commands that trigger backend actions let the bot take part in the workflow itself.",
      },
      {
        title: "Supported actions only",
        text: "Each command maps to a defined backend action with a structured reply, which keeps what the bot can do clear and predictable rather than open-ended.",
      },
    ],
  },
  guidestack: {
    approach: [
      {
        title: "Write in the panel",
        text: "The team writes and organises guidance in an admin panel as structured documents, rather than editing it inside the website's code.",
      },
      {
        title: "Publish deliberately",
        text: "A publishing workflow moves content from draft to live, so changes to guidance are deliberate and controlled.",
      },
      {
        title: "Serve through an API",
        text: "Published guidance is made available through a content API, which the website reads instead of carrying the text itself.",
      },
      {
        title: "Show it in context",
        text: "The website integration places each piece of guidance in the part of the product it relates to, so users find help where they need it.",
      },
    ],
    decisions: [
      {
        title: "Content out of the code",
        text: "Guidance had to keep up with a changing product. Managing it in a panel means updates no longer wait on a code change and release.",
      },
      {
        title: "Structured, not free text",
        text: "Storing guidance as structured documents makes it easier to organise and to deliver to the right place, which is where the old content had struggled.",
      },
      {
        title: "A publishing step",
        text: "A workflow between writing and going live keeps the team in control of what users see, rather than every edit appearing in the product at once.",
      },
    ],
  },
};
