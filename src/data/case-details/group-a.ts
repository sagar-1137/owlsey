import type { CaseDetail } from "./types";

export const DETAILS: Record<string, CaseDetail> = {
  "jewellery-commerce-os": {
    approach: [
      {
        title: "Products entered once",
        text: "Each jewellery piece and its variants are set up in the admin console, so the catalogue starts from the same record the team manages.",
      },
      {
        title: "Stock kept alongside",
        text: "Inventory sits in the operational database next to the product data, so what the catalogue shows follows what the business actually holds.",
      },
      {
        title: "One API in between",
        text: "The commerce frontend and the admin console read and write through the same API layer, so neither side keeps its own copy of the catalogue.",
      },
      {
        title: "Admin work in one place",
        text: "Day-to-day catalogue and operational tasks run through a purpose-built administration panel rather than being spread across separate tools.",
      },
    ],
    decisions: [
      {
        title: "Variants as first-class data",
        text: "Jewellery comes in many variants, so each one is modelled properly with its own stock information instead of being folded into a single product description.",
      },
      {
        title: "Storefront and back office connected",
        text: "Keeping the customer-facing catalogue and internal operations on one control layer means a change made by the team reaches customers without a second update.",
      },
      {
        title: "An admin panel built for the trade",
        text: "A generic back office would not fit jewellery workflows, so the administration panel was designed around how this business manages its catalogue and operations.",
      },
    ],
  },

  gymnexora: {
    approach: [
      {
        title: "Members and memberships",
        text: "The front desk registers each member and their membership in the workspace, replacing the paper registers and spreadsheets gyms relied on.",
      },
      {
        title: "Check-ins from the device",
        text: "eSSL and ZKTeco biometric devices feed attendance straight into the member record, so nobody has to copy check-ins across by hand.",
      },
      {
        title: "Billing and renewals",
        text: "GST invoices are raised for cash, UPI and card payments, and upcoming expiries become renewal follow-ups instead of being remembered in chat groups.",
      },
      {
        title: "Owners see every branch",
        text: "One dashboard shows active members, today's check-ins, collections and upcoming expiries, branch by branch, from the same data the front desk works in.",
      },
    ],
    decisions: [
      {
        title: "Renewals as a tracked task",
        text: "Renewals slipped when they lived in registers and chat groups, so we made expiries drive a follow-up list the front desk works through.",
      },
      {
        title: "Use the devices gyms already have",
        text: "We integrated eSSL and ZKTeco biometric attendance rather than asking gyms to change hardware, so check-ins land in the system automatically.",
      },
      {
        title: "Branches in one data set",
        text: "Branch numbers never matched when each kept its own records, so we keep every branch in one multi-branch data set and report on it per branch.",
      },
    ],
  },

  "owlsey-console": {
    approach: [
      {
        title: "Enquiries arrive by webhook",
        text: "Each product site sends its demo requests and enquiries to the console through webhooks, so they land in one queue instead of several.",
      },
      {
        title: "Matched to one client",
        text: "Each enquiry is tied to a single client record, and that record lists every product the business uses.",
      },
      {
        title: "Subscriptions tracked",
        text: "The subscription engine follows each client's trials, renewals and expiries per product, and raises renewal alerts before they are missed.",
      },
      {
        title: "Sales works the queue",
        text: "The sales team works one queue, with role-based access deciding who sees what, and opens each client's full product footprint before a call.",
      },
    ],
    decisions: [
      {
        title: "One record per business",
        text: "The same business used to appear in several products' lists, so the console keeps it once and attaches every product to that record.",
      },
      {
        title: "Products push, the console listens",
        text: "Webhooks from each product feed the console, so a new enquiry or trial shows up without anyone copying it across from a product's own admin.",
      },
      {
        title: "Renewals raised, not remembered",
        text: "Because renewals were easy to miss across separate products, the console tracks expiries itself and alerts the team rather than relying on someone checking each product.",
      },
    ],
  },

  netdrill: {
    approach: [
      {
        title: "Request comes in",
        text: "The product sends the session's network details to the detection service through its API when an access decision is needed.",
      },
      {
        title: "Signals evaluated",
        text: "The service checks the network signals against network intelligence to tell whether the traffic is coming through a VPN or Tor.",
      },
      {
        title: "Traffic classified",
        text: "The result is turned into a clear risk classification rather than a raw list of signals, so the product does not need to interpret them.",
      },
      {
        title: "Product acts, events kept",
        text: "The product layer uses the result for review, rules or extra verification, and each check is recorded in the event log.",
      },
    ],
    decisions: [
      {
        title: "A signal, not a block",
        text: "Masked traffic is not always bad, so the service returns a classification and leaves the product to decide between review, a rule or additional verification.",
      },
      {
        title: "One decision API",
        text: "Exposing detection through a single API gives every access flow the same consistent risk signal instead of each one building its own checks.",
      },
      {
        title: "Log every check",
        text: "Recording each detection as an event means edge cases can be looked back on without turning every one into a manual investigation at the time.",
      },
    ],
  },

  maildrill: {
    approach: [
      {
        title: "Address submitted",
        text: "A form, import or automation flow sends an email address to the validation API before committing it to the next step.",
      },
      {
        title: "Structure checked first",
        text: "The validation engine starts with syntax checks, so badly formed addresses are caught before any network lookups are made.",
      },
      {
        title: "Domain and mailbox",
        text: "Addresses that pass then go through DNS and mailbox checks to read domain signals and delivery readiness.",
      },
      {
        title: "Clear result returned",
        text: "The API returns one validation result with quality signals the calling system can act on, and the dashboard gives a view of the checks.",
      },
    ],
    decisions: [
      {
        title: "Stages, cheapest first",
        text: "Running syntax checks before domain and mailbox checks means obviously invalid addresses stop early, and the slower lookups are spent only on addresses worth checking.",
      },
      {
        title: "One interface for every source",
        text: "Forms, imports and automation flows all call the same API, so contact data is judged by the same rules wherever it enters.",
      },
      {
        title: "Check before committing",
        text: "Validating at the point of entry stops unreliable addresses from becoming contact records at all, instead of cleaning them up after deliveries fail.",
      },
    ],
  },
};
