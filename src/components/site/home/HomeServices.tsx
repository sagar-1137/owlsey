import React from "react";
import Link from "next/link";
import { AppWindow, Boxes, BrainCircuit, Layers, LayoutDashboard, ShoppingBag, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { Arrow, Mask } from "../ui";

/** The first four have their own service pages; the rest live on /services. */
export const SERVICE_CARDS: Array<{ title: string; text: string; href: string; Icon: LucideIcon }> = [
  { title: "Custom software", text: "Systems shaped around how your business already works.", href: "/services/custom-software-development", Icon: Boxes },
  { title: "Web applications", text: "Portals, dashboards and platforms that run in the browser.", href: "/services/web-application-development", Icon: AppWindow },
  { title: "SaaS platforms", text: "Subscription products with accounts, roles and billing.", href: "/services/saas-development", Icon: Layers },
  { title: "Internal tools & ERP", text: "Approvals, HR, inventory and reporting in one place.", href: "/services/internal-tools-development", Icon: LayoutDashboard },
  { title: "Mobile apps", text: "iOS and Android apps from one Flutter codebase.", href: "/services/mobile-app-development", Icon: Smartphone },
  { title: "Integrations & automation", text: "Connect the tools you use and remove manual steps.", href: "/services/integration-automation-services", Icon: Workflow },
  { title: "AI & data features", text: "Search, summaries and assistants inside your product.", href: "/services/ai-integration-services", Icon: BrainCircuit },
  { title: "E-commerce & fintech", text: "Storefronts, payments and the back office behind them.", href: "/services/ecommerce-fintech-development", Icon: ShoppingBag },
];

export const HomeServices: React.FC = () => (
  <section id="services" className="s-band s-band--paper s-section" aria-labelledby="services-title" data-m-section>
    <div className="s-split-head">
      <Mask kind="text">
        <p className="s-label">What we build</p>
      </Mask>
      <Mask>
        <h2 id="services-title" className="s-h3" style={{ maxWidth: 420 }}>
          Software built around your business, not a template
        </h2>
      </Mask>
    </div>

    <div className="s-cards">
      {SERVICE_CARDS.map(({ title, text, href, Icon }) => (
        <Link key={title} href={href} className="s-card">
          <Icon className="s-card-icon" aria-hidden="true" />
          <div className="s-card-copy">
            <h3 className="s-h4 s-card-name">{title}</h3>
            <p className="s-card-desc">{text}</p>
          </div>
          <Arrow className="s-card-arrow" />
          <span className="s-card-bg" aria-hidden="true" />
        </Link>
      ))}
    </div>
  </section>
);
