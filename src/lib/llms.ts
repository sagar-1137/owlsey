import { SERVICE_PAGES } from "@/data/servicePages";
import { INDUSTRY_PAGES } from "@/data/industryPages";
import { PROJECT_CASES, type ProjectCase } from "@/data/projectCases";
import { BLOG_POSTS, type BlogBlock } from "@/data/blogPosts";
import { CONTACT_FAQS, HOME_FAQS } from "@/data/faqs";
import { getCaseDetail } from "@/data/case-details";

/**
 * /llms.txt and /llms-full.txt, built from the same data as the pages so
 * they never drift (https://llmstxt.org). Facts here follow CLAUDE.md →
 * Content honesty; NDA work appears only under its generic title.
 */
const SITE = "https://owlsey.com";

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

const KEY_FACTS = [
  "Studio: Amroli, Surat, Gujarat 394107, India. Takes on projects from any country; discovery, weekly demos and reviews run online.",
  "Building software since 2020; 28+ projects delivered.",
  "Team: 7–8 core engineers plus a specialist network. The people who read a brief are the engineers who would build it.",
  "Engagement: free discovery, then a written scope and a fixed estimate before any build work starts.",
  "Delivery: a demo every week; each finished part is tested and handed over for review as it is built.",
  "Ownership: the source code, designs and IP belong to the client. NDA signed on request.",
  "Support: the first months after launch are included at no cost, as set in the agreement.",
  "Technology: chosen per project — commonly Next.js, React and TypeScript on the web, Flutter for mobile, Node.js or NestJS for APIs, PostgreSQL for data; AI features with Claude or OpenAI where they earn their place.",
  "Contact: hello@owlsey.com — replies within three business days. Start a project: https://owlsey.com/contact",
];

// Only say "client" or "own product" where the data says so.
const whoFor = (project: ProjectCase) =>
  project.kind === "product"
    ? "Owlsey's own product"
    : project.confidential
      ? "client work under NDA"
      : project.kind === "client"
        ? "client work"
        : "built by Owlsey";

const uniqueFaqs = () => {
  const seen = new Set<string>();
  return [...HOME_FAQS, ...CONTACT_FAQS].filter(({ q }) => {
    const key = /owns the code/i.test(q) ? "code" : /nda/i.test(q) ? "nda" : q;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const blockText = (block: BlogBlock): string => {
  if ("h2" in block) return `\n### ${block.h2}\n`;
  if ("h3" in block) return `\n#### ${block.h3}\n`;
  if ("p" in block) return plain(block.p);
  if ("ul" in block) return block.ul.map((item) => `- ${plain(item)}`).join("\n");
  if ("ol" in block) return block.ol.map((item, i) => `${i + 1}. ${plain(item)}`).join("\n");
  if ("note" in block) return `> ${block.title ? `${block.title}: ` : ""}${plain(block.note)}`;
  return [`${block.title}:`, ...block.template.map((line) => `  ${line}`)].join("\n");
};

export const buildLlms = (full: boolean) => {
  const products = PROJECT_CASES.filter((project) => project.kind === "product");
  const out: string[] = [];
  const line = (text = "") => out.push(text);

  line("# Owlsey");
  line();
  line(
    "> Owlsey (owlsey.com) is a custom software development studio in Surat, India. It designs, builds and supports web applications, SaaS products, mobile apps, internal tools, integrations and AI features for growing businesses, and runs SaaS products of its own.",
  );
  line();
  if (full) line(`This is the full version of ${SITE}/llms.txt: every service, industry, case study, FAQ and article in plain text.`);
  else line(`A fuller plain-text version with every article and FAQ: ${SITE}/llms-full.txt`);
  line();

  line("## Key facts");
  line();
  KEY_FACTS.forEach((fact) => line(`- ${fact}`));
  line();

  line("## Services");
  line();
  SERVICE_PAGES.forEach((page) => {
    line(`- [${page.name}](${SITE}/services/${page.slug}): ${page.metaDescription}`);
    if (full) {
      line(`  ${page.intro}`);
      page.offers.forEach((offer) => line(`  - ${offer.title}: ${offer.text}`));
      page.faqs.forEach(({ q, a }) => line(`  - Q: ${q} A: ${a}`));
    }
  });
  line();

  line("## Industries");
  line();
  INDUSTRY_PAGES.forEach((page) => {
    line(`- [${page.name}](${SITE}/sectors/${page.slug}): ${page.metaDescription}`);
    if (full) page.faqs.forEach(({ q, a }) => line(`  - Q: ${q} A: ${a}`));
  });
  line(`- [All industries](${SITE}/sectors): e-commerce and retail, fitness, HR and workforce, security, fintech, marketing and data, gaming.`);
  line();

  line("## Owlsey's own products");
  line();
  products.forEach((project) => {
    line(`- [${project.title}](${SITE}/projects/${project.slug}): ${project.summary}${project.url ? ` Live at ${project.url}.` : ""}`);
  });
  line();

  line("## Case studies");
  line();
  PROJECT_CASES.forEach((project) => {
    line(`- [${project.title}](${SITE}/projects/${project.slug}) — ${project.label}, ${whoFor(project)}: ${project.summary}`);
    if (full) {
      line(`  - Challenge: ${project.challenge}`);
      line(`  - What was built: ${project.system}`);
      line(`  - Outcome: ${project.outcome}`);
      line(`  - Scope: ${project.scope.join(", ")}. Stack: ${project.stack.join(", ")}.`);
      const detail = getCaseDetail(project.slug);
      detail?.approach.forEach((step) => line(`  - How it works — ${step.title}: ${step.text}`));
      detail?.decisions.forEach((item) => line(`  - Design choice — ${item.title}: ${item.text}`));
    }
  });
  line();

  line("## Frequently asked questions");
  line();
  uniqueFaqs().forEach(({ q, a }) => line(`- ${q} ${a}`));
  line();

  line("## Articles");
  line();
  BLOG_POSTS.forEach((post) => line(`- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`));
  line();

  if (full) {
    BLOG_POSTS.forEach((post) => {
      line(`## Article: ${post.title}`);
      line();
      line(`URL: ${SITE}/blog/${post.slug} · Published ${post.updated ?? post.published} · ${post.category}`);
      line();
      line("In short:");
      post.summary.forEach((item) => line(`- ${plain(item)}`));
      line();
      post.body.forEach((block) => line(blockText(block)));
      line();
    });
  }

  line("## Pages");
  line();
  [
    ["Home", "/", "what Owlsey builds, how it works, selected work and FAQ"],
    ["Services", "/services", "every service Owlsey offers"],
    ["Projects", "/projects", "case studies and Owlsey's own products"],
    ["About", "/about", "who Owlsey is, where it is based and how it works"],
    ["How we work", "/experience", "how a project runs from brief to release"],
    ["Industries", "/sectors", "industries Owlsey has shipped software for"],
    ["Testimonials", "/testimonials", "what clients say about working with Owlsey"],
    ["Blog", "/blog", "practical articles on cost, planning, SaaS and internal tools"],
    ["FAQ", "/faq", "cost, process, ownership, NDAs, takeovers and support after launch"],
    ["Start a project", "/contact", "send a brief; free discovery"],
  ].forEach(([name, path, text]) => line(`- [${name}](${SITE}${path === "/" ? "/" : path}): ${text}`));
  line();

  line("## Optional");
  line();
  line(`- [Privacy](${SITE}/privacy)`);
  line(`- [Terms](${SITE}/terms)`);
  line(`- [Cookies](${SITE}/cookies)`);
  line(`- [Sitemap](${SITE}/sitemap.xml)`);

  return `${out.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
};
