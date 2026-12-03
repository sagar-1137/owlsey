import type { CaseDetail } from "./types";

export const DETAILS: Record<string, CaseDetail> = {
  "hr-project-workspace": {
    approach: [
      {
        title: "People records first",
        text: "Each employee has one record that holds their role, attendance and leave, and the inputs payroll needs. Everything else in the workspace points back to it.",
      },
      {
        title: "Availability from attendance",
        text: "Attendance and leave feed straight into who is available, so a manager planning work sees absences without checking a second tool.",
      },
      {
        title: "Projects, sprints and boards",
        text: "Projects break into sprints and task boards, and every task is assigned to a person from the same records, so ownership is never a free-text name.",
      },
      {
        title: "Reporting across both",
        text: "Reporting views read people and project data together, showing who owns what, who is free and what is moving, behind one login.",
      },
    ],
    decisions: [
      {
        title: "One system, not a sync",
        text: "Linking two separate tools would have kept two sources of truth. Holding employees and tasks in one operational database means capacity and ownership are read from the same place.",
      },
      {
        title: "Role-aware access",
        text: "HR data and project data have different audiences. A role-based portal lets each person see what their job needs, so people records stay with HR while delivery stays visible to the team.",
      },
      {
        title: "Workflows for leave and tasks",
        text: "Leave requests and task changes follow defined steps through a workflow engine, so approvals and hand-offs happen inside the workspace rather than in messages around it.",
      },
    ],
  },

  "retention-panel": {
    approach: [
      {
        title: "Bring customer data together",
        text: "Purchase and activity data from the store and CRM is pulled into the panel, so each customer is seen with their full buying behaviour.",
      },
      {
        title: "Segment by behaviour and value",
        text: "The segmentation engine groups customers such as loyal, new and slipping, based on what they buy and how they act, rather than treating everyone as one list.",
      },
      {
        title: "Schedule lifecycle campaigns",
        text: "Marketing sets up lifecycle and win-back campaigns for each segment in the admin panel, and email delivery sends them when a customer reaches that point.",
      },
      {
        title: "Report on who returned",
        text: "Campaign analytics tie each campaign to the customers who came back, so the team can see which messages actually work.",
      },
    ],
    decisions: [
      {
        title: "Segments before campaigns",
        text: "The problem was one blast to everyone. Building segments first means every campaign starts from a defined group, so loyal, new and slipping customers each get a message meant for them.",
      },
      {
        title: "Win-back as its own flow",
        text: "Customers who are slipping away need a different approach from new ones. Treating win-back as a separate flow keeps it from being buried inside general campaigns.",
      },
      {
        title: "Measure returns, not sends",
        text: "Retention reports focus on who returned rather than how many emails went out, which is the question a repeat-purchase brand actually needs answered.",
      },
    ],
  },

  "crypto-gateway-docs": {
    approach: [
      {
        title: "Start with the products",
        text: "Product overviews explain the merchant gateway, the companion self-custody wallet and the supported chains before any setup, so merchants know what they are integrating.",
      },
      {
        title: "Follow a getting-started path",
        text: "Getting-started paths and account and treasury guides walk a merchant from opening an account through to checkout, payouts and invoicing.",
      },
      {
        title: "Choose widgets or the API",
        text: "Merchants who want no code use the checkout widgets; developers go to the full API reference. Both routes lead to a working checkout.",
      },
      {
        title: "Ask or search",
        text: "A search index across all pages lets merchants ask or search for an answer, and support can link replies to the same pages.",
      },
    ],
    decisions: [
      {
        title: "Content as MDX",
        text: "Guides and reference pages are written in MDX within a docs framework, so explanations, examples and components sit in one source that is easy to update as the products change.",
      },
      {
        title: "Two routes to integrate",
        text: "Not every merchant has developers. Offering no-code widgets alongside the API reference lets each merchant pick the path that fits, without leaving the docs.",
      },
      {
        title: "One source of truth",
        text: "Knowledge had been spread across PDFs and support chats. Putting it in one structured portal means support answers point to the docs instead of repeating them.",
      },
    ],
  },

  "gaming-operator-guide": {
    approach: [
      {
        title: "Pick your product",
        text: "A product-picker landing page lists the four operator tools — content, back office, CRM and administration — so each team opens its own guide in one click.",
      },
      {
        title: "Dedicated documentation spaces",
        text: "Each product has its own documentation space, so a team reads only what applies to the tool it actually uses.",
      },
      {
        title: "Ask AI search",
        text: "AI-assisted search sits over the guides, letting operators ask a question and find the answer instead of raising a ticket.",
      },
      {
        title: "Language and theme",
        text: "Operators can switch language and move between light and dark mode, so the same guide works for teams reading in different languages.",
      },
    ],
    decisions: [
      {
        title: "Separate spaces, one hub",
        text: "Help content for four products had lived in different places. Keeping each product in its own space, under one shared landing page, gives teams focus without scattering the guides again.",
      },
      {
        title: "Languages built in",
        text: "Content had been split across languages as well as locations. Building language switching into the platform keeps every translation inside the same guide rather than in separate copies.",
      },
      {
        title: "Search that answers",
        text: "The aim was fewer tickets. Search that can answer a question, not just list pages, makes the guide the first place operators go for help.",
      },
    ],
  },

  barrierflow: {
    approach: [
      {
        title: "Ingest barrier punches",
        text: "Punch events arrive from the barrier devices through a device integration and are stored as they happened, forming the original event trail.",
      },
      {
        title: "Apply attendance rules",
        text: "Event processing runs the attendance logic over the raw punches, turning them into daily attendance records.",
      },
      {
        title: "Surface the exceptions",
        text: "Missing punches and records that do not fit the rules appear as exceptions on the admin dashboard, so operations know what needs attention each day.",
      },
      {
        title: "Correct with a trail",
        text: "Admins resolve exceptions through controlled corrections, and audit history records each change alongside the original event.",
      },
    ],
    decisions: [
      {
        title: "Keep the original events",
        text: "Corrections never overwrite the raw punch. Keeping the source event next to every change means attendance can always be traced back to what the barrier actually recorded.",
      },
      {
        title: "Exceptions, not everything",
        text: "Listing every punch would hide the problems. Showing exceptions on their own lets operations spend their time on the records that genuinely need a decision.",
      },
      {
        title: "Controlled corrections",
        text: "Corrections go through the admin dashboard rather than direct edits, so every fix is deliberate, recorded and reviewable.",
      },
    ],
  },
};
