import type { PageAccent } from "@/components/site/SitePage";

/**
 * Blog posts. Written from Owlsey's own work and confirmed facts only
 * (CLAUDE.md → Content honesty): no invented prices, statistics, clients or
 * quotes. NDA projects are referred to by the generic title the site already
 * uses. Inline text supports [link text](/path) and **bold**.
 */
export type BlogBlock =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { note: string; title?: string }
  | { template: string[]; title: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** <title> tag, ≤ 60 characters. */
  seoTitle: string;
  /** Meta description, ~140–160 characters. */
  description: string;
  excerpt: string;
  category: string;
  accent: PageAccent;
  published: string;
  updated?: string;
  keywords: string[];
  /** "In short" box at the top: the answer first, for readers and AI search. */
  summary: string[];
  /** A service page this post supports (slug under /services). */
  service: string;
  /** Case studies the post draws on (slugs under /projects). */
  projects: string[];
  body: BlogBlock[];
};

export const BLOG_AUTHOR = "Owlsey Team";

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "custom-software-cost-india",
    title: "How much does custom software cost in India?",
    seoTitle: "Custom Software Development Cost in India | Owlsey",
    description:
      "What decides the cost of custom software in India — scope, roles, integrations, data and support — and how a fixed estimate is built before any code is written.",
    excerpt:
      "There is no honest single number. There is a short list of things that decide it — and a way to get a fixed price before any build work starts.",
    category: "Cost & planning",
    accent: "blue",
    published: "2026-12-03",
    keywords: [
      "custom software development cost India",
      "software development cost",
      "how much does custom software cost",
      "fixed price software development",
    ],
    summary: [
      "Cost is set by scope: how many kinds of users, how many workflows, which systems it must connect to, and how much existing data has to move.",
      "A good team will not quote from a one-line idea. It runs a short discovery, writes the scope down and then gives a fixed estimate.",
      "The cheapest way to start is a first usable release that solves one painful workflow well, then grows in stages.",
    ],
    service: "custom-software-development",
    projects: ["gymnexora", "owlsey-console"],
    body: [
      { p: "It is the first question almost every brief asks, and it is a fair one. The honest answer is that the price of custom software depends on what it has to do — but that does not mean it has to stay vague. The things that move the number are well known, and once they are written down a team can give you a **fixed estimate** instead of an hourly meter." },
      { p: "This guide walks through what drives the cost, how to keep it under control, and how we arrive at a price at Owlsey. The examples come from projects built in India, but the same things set the price wherever your business is — and we work with clients anywhere." },

      { h2: "Why nobody can quote from one line" },
      { p: "“An app for our gyms” can mean a member list with a renewal reminder, or a multi-branch product with biometric check-ins, GST billing and an owner dashboard. Both are reasonable. They are not the same size of project." },
      { p: "Any quote given before those details are known is either padded to cover the unknowns, or low and certain to grow. Neither helps you plan. That is why we start every project with a free discovery and only price the work once the scope is on paper." },

      { h2: "The six things that decide the cost" },
      { h3: "1. Who uses it, and what each of them can do" },
      { p: "Every kind of user — owner, manager, front desk, customer — brings its own screens, permissions and edge cases. A tool used by one team in one way is far smaller than a system with five roles that see different data." },
      { h3: "2. How many workflows it covers" },
      { p: "A workflow is a job from start to finish: taking an order, approving leave, renewing a membership. Counting the workflows, not the pages, is the most reliable way to size a project." },
      { h3: "3. What it has to connect to" },
      { p: "Payment gateways, accounting software, attendance devices, WhatsApp or email, an existing ERP. Each integration needs to be built, tested and kept working when the other side changes. In [GymNexora](/projects/gymnexora), for example, the biometric attendance devices were a piece of work of their own." },
      { h3: "4. The data you already have" },
      { p: "Moving years of spreadsheets or an old database into a new system means cleaning, mapping and checking records. It is often underestimated, and it is the part that decides whether people trust the new system on day one." },
      { h3: "5. Where it runs" },
      { p: "A web application that works well on phones covers most business needs. Separate iOS and Android apps, offline use or hardware access add to the scope — worth it when the work truly happens away from a desk." },
      { h3: "6. What happens after launch" },
      { p: "Hosting, monitoring, fixes and new features are part of the real cost of software. Ask how support works before you sign, not after. At Owlsey the first months of support after launch are included at no cost, as set in the agreement." },

      { h2: "How to keep the cost under control" },
      { ul: [
        "**Start with the most painful workflow.** Build that first and well. Real use will tell you what the second release should be.",
        "**Buy what is not special.** Email delivery, payments and maps are solved problems; connect to a good service instead of rebuilding it.",
        "**Decide who owns decisions.** One person on your side who can say yes or no keeps weeks from slipping.",
        "**Look at progress every week.** A demo each week catches a misunderstanding while it is still cheap to fix.",
        "**Write the brief down.** Even a few lines saves a round of calls. Here is [how to write a software brief](/blog/how-to-write-a-software-brief).",
      ] },

      { h2: "How we price a project at Owlsey" },
      { ol: [
        "**You send a brief.** A few lines on the goal, who will use it and any date you are working towards. We reply within three business days.",
        "**Free discovery.** We learn how the business runs today and what success would look like.",
        "**Written scope and fixed estimate.** What you get, when, and for how much — agreed before any build work begins.",
        "**Weekly demos while we build.** If something needs to change, the change is scoped and agreed, not quietly added to the bill.",
      ] },
      { p: "The code, designs and IP belong to you, and we sign an NDA on request before you share anything sensitive." },

      { note: "Our brief form asks for a rough budget band. It is not a commitment — it lets us propose a first release that fits, instead of a plan you would have to cut down later.", title: "Why we ask for a budget band" },

      { h2: "Questions to ask any development team" },
      { ul: [
        "Will I get a written scope and a fixed price before work starts?",
        "How often will I see working software?",
        "Who owns the code, and where does the repository live?",
        "What happens after launch, and what does support cost?",
        "Who will actually build it — and can I talk to them?",
      ] },
      { p: "If the answers are clear, you are talking to a team you can plan with. If you would like to put these questions to us, [start a project](/contact) — discovery is free." },
    ],
  },

  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom software vs off-the-shelf: how to decide",
    seoTitle: "Custom Software vs Off-the-Shelf: How to Decide | Owlsey",
    description:
      "When a ready-made tool is the right call, the signs your business has outgrown it, and the middle path of extending what you already use — a practical guide.",
    excerpt:
      "Ready-made tools are often the right answer. Here is how to tell when they stop being one — and why replacing everything is rarely the first step.",
    category: "Strategy",
    accent: "blue",
    published: "2026-12-03",
    keywords: [
      "custom software vs off the shelf",
      "build vs buy software",
      "when to build custom software",
      "off-the-shelf software limitations",
    ],
    summary: [
      "Off-the-shelf wins when your process is standard, the team is small and you need it working this week.",
      "Custom software earns its place when spreadsheets and copy-paste fill the gaps between tools, or when the way you work is your advantage.",
      "There is a middle path: keep the tools that work and build only the missing piece or the connection between them.",
    ],
    service: "custom-software-development",
    projects: ["hr-project-workspace", "gymnexora"],
    body: [
      { p: "We build custom software for a living, so it may be surprising that our first question is often: does this need to be built at all? Plenty of businesses are well served by a good ready-made tool. The skill is knowing when that stops being true." },

      { h2: "When off-the-shelf is the right choice" },
      { ul: [
        "Your process is close to how everyone in your industry works.",
        "A small team will use it, and the tool covers most of what they do.",
        "You need it working this week, not in a few months.",
        "The subscription cost is small compared to what the work is worth.",
      ] },
      { p: "In these cases, buy. Spend the money you save on using the tool well." },

      { h2: "Signs you have outgrown it" },
      { ul: [
        "**Spreadsheets fill the gaps.** The tool holds part of the job and Excel holds the rest.",
        "**The same data is typed twice.** Orders entered in one system and again in another; staff copy numbers between screens.",
        "**You pay for several tools that do not talk.** Each one is fine; together they do not give you one picture.",
        "**The team works around the tool.** Fields used for the wrong thing, notes that carry the real information.",
        "**Reports need a person.** Someone spends a day each month stitching exports together.",
      ] },
      { p: "None of these alone means you need custom software. Several together usually mean the business is paying a hidden cost every day." },

      { h2: "A real example" },
      { p: "One team we worked with ran people — records, attendance, leave — in one product, and projects, sprints and tasks in another. Both tools were good. But nobody could see who was available and who owned what in one place. We built a single [HR and project workspace](/projects/hr-project-workspace) where managers see both from one login." },
      { p: "Our own product [GymNexora](/projects/gymnexora) came from the same pattern: gyms were juggling paper registers, Excel sheets and chat groups, and renewals slipped through the gaps." },

      { h2: "The middle path: extend, don't replace" },
      { p: "Replacing everything is rarely the right first step. Often the better move is to keep the tools that work and build only what is missing:" },
      { ul: [
        "**A connection** that moves data between two systems so nobody re-types it.",
        "**A small internal tool** for the one workflow the ready-made product handles badly.",
        "**A dashboard** that reads from the tools you already use and shows one picture.",
      ] },
      { p: "This costs less, ships sooner and leaves room to replace a tool later if it still holds you back. Our [integrations and internal tools](/services/internal-tools-development) work often starts here." },

      { h2: "A quick way to decide" },
      { ol: [
        "Write down the three jobs that take your team the most time each week.",
        "For each, note which tool is used and where a spreadsheet or copy-paste steps in.",
        "If the gaps are small, configure or change the tool. If they are the core of how you make money, that is where custom software pays back.",
      ] },

      { h2: "What owning your software means" },
      { p: "With custom software the code, designs and data belong to you. There is no per-seat price that grows with your team, and no roadmap you cannot influence. The trade-off is that you need a team to keep it running — which is why we include the first months of support after launch, and hand everything over with documentation if you would rather run it yourself." },
      { p: "Not sure which side of the line you are on? [Send us a short brief](/contact). We will tell you honestly if a ready-made tool would serve you better." },
    ],
  },

  {
    slug: "saas-product-after-launch",
    title: "Building a SaaS product: what it takes after launch",
    seoTitle: "Building a SaaS Product: What It Takes After Launch | Owlsey",
    description:
      "Launch is the start of a SaaS product. Lessons from running our own — onboarding, subscriptions, multi-branch data, integrations, releases and support.",
    excerpt:
      "Launch day is the easy part. What we learned running SaaS products of our own about subscriptions, data, integrations and the work that never stops.",
    category: "SaaS",
    accent: "magenta",
    published: "2026-12-03",
    keywords: [
      "SaaS product development",
      "build a SaaS product",
      "SaaS development company India",
      "SaaS after launch",
    ],
    summary: [
      "A SaaS product is a service you run, not a project you finish. Plan for onboarding, billing, support and releases from the first sprint.",
      "Design the data for many customers — and for customers with several branches or teams — before the first one signs up.",
      "Integrations with devices and other services need monitoring, because the other side will change.",
    ],
    service: "saas-development",
    projects: ["gymnexora", "owlsey-console"],
    body: [
      { p: "Alongside client work we build and run SaaS products of our own. That changes how you think about launch. A client project can end with a handover; a SaaS product starts earning its keep only after launch, and it has to keep working every day for every customer." },
      { p: "These are the things we plan for from the first sprint, learned from products like [GymNexora](/projects/gymnexora) and from the SaaS back-office work behind them." },

      { h2: "1. Onboarding is a feature" },
      { p: "A new customer has to get from sign-up to real value without a call with you. That means sensible defaults, a way to import existing data, and an empty state that tells people what to do next. If onboarding needs a person, growth will need more people." },

      { h2: "2. Subscriptions, trials and renewals" },
      { p: "Billing is rarely a single payment button. There are trials that end, plans that change mid-month, renewals that fail and invoices that must carry the right tax details — GST in India. Once there is more than one product, it gets harder: in the [Owlsey Console](/projects/owlsey-console) project, each SaaS product collected its own demo requests and trials, and the same business showed up in several places. The console now keeps each business once, with every product it uses, and flags renewals before they are missed." },

      { h2: "3. Data built for many customers" },
      { p: "Every record has to belong to the right customer, and no customer may ever see another's data. Many businesses also have branches or teams inside them: GymNexora had to show owners each branch on its own and all branches together. Getting this model right early is far cheaper than changing it with live customers on it." },

      { h2: "4. Integrations will break — plan for it" },
      { p: "GymNexora reads check-ins from eSSL and ZKTeco biometric devices. Devices go offline, firmware changes and networks drop. A SaaS product needs to queue what it cannot send, retry, and show clearly when something is out of sync, so the customer is not the first to notice." },

      { h2: "5. Releases without downtime" },
      { p: "Customers use the product during your working hours and theirs. Ship small changes often, test them before they reach everyone, and keep a way to switch a new feature off without a new release." },

      { h2: "6. Support and monitoring" },
      { p: "Errors should reach your team before a support ticket does. Logs, uptime checks and alerts are part of the product, not an extra. So is a simple way for customers to report a problem from inside the app." },

      { h2: "What to build first" },
      { p: "A first release does not need every feature. It needs one complete loop for one kind of customer: sign up, set up, do the main job, pay. For GymNexora that loop was members, renewals, check-ins and billing. Everything else can follow real use." },

      { note: "Before you build, list what a customer must be able to do in their first week, and what you must be able to do to support them. If either list is missing, the scope is not finished yet.", title: "A simple test for your first release" },

      { h2: "Building a SaaS product with Owlsey" },
      { p: "We build SaaS as a team that runs one: multi-customer data from day one, billing and renewals, the admin tools your team needs, and a release process that keeps customers working. See our [SaaS development service](/services/saas-development), or [send a brief](/contact) — you get a written scope and a fixed estimate before any build work begins." },
    ],
  },

  {
    slug: "replace-spreadsheets-with-internal-tool",
    title: "Replacing spreadsheets with an internal tool: where to start",
    seoTitle: "Replace Spreadsheets With an Internal Tool | Owlsey",
    description:
      "How to move a team off spreadsheets without stopping the business: pick one workflow, keep the original records, set roles, migrate in stages and run in parallel.",
    excerpt:
      "Spreadsheets are how most good businesses start. Here is how to move one workflow at a time into a proper tool — without stopping the work.",
    category: "Internal tools",
    accent: "green",
    published: "2026-12-03",
    keywords: [
      "replace spreadsheets with software",
      "internal tool development",
      "custom ERP development",
      "excel to web app",
    ],
    summary: [
      "Start with one workflow that hurts, not the whole company.",
      "Keep the original records and make every correction traceable — that is what earns the team's trust.",
      "Migrate in stages and run the old and new side by side until the numbers match.",
    ],
    service: "internal-tools-development",
    projects: ["barrierflow", "hr-project-workspace"],
    body: [
      { p: "Spreadsheets are flexible, free and everyone knows them. That is why so many businesses run on them — and why they become a problem quietly. Versions multiply, formulas break, and one person ends up as the only one who understands the file." },
      { p: "Moving to an internal tool does not have to be a big-bang project. This is the order we follow." },

      { h2: "Signs the spreadsheet has become the system" },
      { ul: [
        "Several copies of the same file, and arguments about which is right.",
        "Numbers are re-typed from one sheet, app or chat into another.",
        "Only one or two people can safely change the file.",
        "Nobody can tell who changed a value, or why.",
        "Month-end reporting takes days of manual work.",
      ] },

      { h2: "Step 1: Pick one workflow" },
      { p: "Choose the job that costs the most time or causes the most mistakes — attendance, approvals, stock, renewals. Write down who starts it, who checks it and where it ends. One well-built workflow that people use is worth more than a half-finished system that tries to do everything." },

      { h2: "Step 2: Map the data before the screens" },
      { p: "Look at the columns people really use, the ones they ignore, and the notes they keep in comments. That tells you the records the tool needs and the rules between them. Screens are easy to change later; a wrong data model is not." },

      { h2: "Step 3: Keep the original trail" },
      { p: "In [BarrierFlow](/projects/barrierflow), raw punches from access barriers had to become dependable attendance records. The tool keeps every original punch event, applies the attendance rules on top, shows the exceptions and lets an admin correct them — without ever losing what actually happened. That audit trail is what made operations trust the numbers." },
      { p: "The same idea applies to any tool: corrections should be visible and reversible, not overwrites." },

      { h2: "Step 4: Decide who can see and change what" },
      { p: "A spreadsheet is usually all-or-nothing. An internal tool can give each role exactly what it needs: staff enter, managers approve, owners see everything. Our [HR and project workspace](/projects/hr-project-workspace) is role-aware for this reason — the same system, different views." },

      { h2: "Step 5: Migrate in stages and run in parallel" },
      { ol: [
        "Import the existing data and check it with the people who own it.",
        "Run the new tool alongside the spreadsheet for a short period.",
        "Compare the results; fix the rules where they differ.",
        "Switch over when the numbers match, and archive the old file read-only.",
      ] },

      { h2: "Step 6: Connect, then expand" },
      { p: "Once the first workflow is trusted, connect it to the tools around it — accounting, payroll inputs, messaging — and move the next workflow in. Over time the internal tool becomes the system the business runs on, built in the order that paid back first." },

      { note: "Bring the spreadsheet itself to the first call. The columns, colours and comments tell us more about how the work really runs than any document.", title: "The best brief for an internal tool" },

      { p: "See our [internal tools and ERP service](/services/internal-tools-development), or [send a short brief](/contact). We sign an NDA on request before you share any files." },
    ],
  },

  {
    slug: "how-to-write-a-software-brief",
    title: "How to write a software brief (with a template)",
    seoTitle: "How to Write a Software Brief, With a Template | Owlsey",
    description:
      "A software brief does not need to be a specification. The four things to include, what to leave out, and a short template you can copy and send today.",
    excerpt:
      "You don't need a specification to start. Four short answers are enough — here is what to include, what to leave out, and a template to copy.",
    category: "Getting started",
    accent: "cyan",
    published: "2026-12-03",
    keywords: [
      "how to write a software brief",
      "software project brief template",
      "software requirements brief",
      "brief for app development",
    ],
    summary: [
      "A brief is not a specification. It explains the problem; the detail is worked out together in discovery.",
      "Cover four things: what you want to build, fix or replace; who will use it; the tools or data it must work with; and any date you are working towards.",
      "A few honest lines are better than a long feature list.",
    ],
    service: "custom-software-development",
    projects: [],
    body: [
      { p: "Many projects stall before they start because the brief feels like a big document to write. It does not have to be. A good brief is short and describes the problem, not the solution. The detail — screens, features, edge cases — is what discovery is for." },

      { h2: "What a brief is not" },
      { ul: [
        "**Not a specification.** You do not need to list every screen or field.",
        "**Not a technology choice.** Unless you have a reason, let the team propose the stack.",
        "**Not a commitment.** Sending a brief starts a conversation; nothing is agreed until the scope is written down.",
      ] },

      { h2: "The four things to include" },
      { h3: "1. What you want to build, fix or replace" },
      { p: "Describe the job the software should do and why now. “Our renewals are tracked in Excel and we miss about one in ten” tells a team far more than “we need a CRM”." },
      { h3: "2. Who will use it" },
      { p: "Which roles — staff, managers, customers — and roughly how many people. Mention where they use it: at a desk, on a phone, on a shop floor." },
      { h3: "3. The tools or data it has to work with" },
      { p: "Existing software, spreadsheets, payment gateways, devices, an accounting package. Integrations are often the biggest part of the work, so name them early." },
      { h3: "4. Any date you are working towards" },
      { p: "A launch, a season, a funding round, the end of a contract. If there is no fixed date, say so — that is useful too." },

      { h2: "Helpful extras" },
      { ul: [
        "A rough budget band, so the first release can be shaped to fit.",
        "Screenshots of what you use today, or of a product you like.",
        "Who on your side will make decisions.",
        "Anything confidential — so an NDA can be signed before you share it.",
      ] },

      { h2: "What to leave out" },
      { p: "Long feature wish-lists, guesses about the database, and design details you are not sure about. They are easier to work out together, and putting them in early can hide the real problem." },

      { h2: "A template you can copy" },
      {
        title: "Software brief",
        template: [
          "Company and what it does:",
          "What we want to build, fix or replace:",
          "Why now / what it costs us today:",
          "Who will use it (roles, roughly how many, where):",
          "Tools or data it has to work with:",
          "Date we are working towards (if any):",
          "Rough budget band (optional):",
          "Who decides on our side:",
          "NDA needed before details? Yes / No",
        ],
      },

      { h2: "What happens after you send it" },
      { p: "At Owlsey you get a considered reply within three business days, from the people who would build it. If it looks like a fit, the next step is a free discovery call, then a written scope and a fixed estimate before any build work begins. Not sure what it might cost? Read [what decides the cost of custom software](/blog/custom-software-cost-india)." },
      { p: "Ready? [Send your brief](/contact) — a few lines is enough." },
    ],
  },
];

export const getBlogPost = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);

/** Minutes to read at ~220 words a minute, rounded up. */
export const readingMinutes = (post: BlogPost) => {
  const text = post.body
    .flatMap((block) => Object.values(block).flat())
    .concat(post.summary)
    .join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
};

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
