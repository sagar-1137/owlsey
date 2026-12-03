import React from "react";
import Link from "next/link";
import { AppWindow, Boxes, BrainCircuit, Layers, LayoutDashboard, ShoppingBag, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { Arrow, Mask } from "../ui";

/** The first four have their own service pages; the rest live on /services. */
export const SERVICE_CARDS: Array<{ title: string; href: string; Icon: LucideIcon }> = [
  { title: "Custom software", href: "/services/custom-software-development", Icon: Boxes },
  { title: "Web applications", href: "/services/web-application-development", Icon: AppWindow },
  { title: "SaaS platforms", href: "/services/saas-development", Icon: Layers },
  { title: "Internal tools & ERP", href: "/services/internal-tools-development", Icon: LayoutDashboard },
  { title: "Mobile apps", href: "/services#mobile-apps", Icon: Smartphone },
  { title: "Integrations & automation", href: "/services#integrations", Icon: Workflow },
  { title: "AI & data features", href: "/services#ai-data", Icon: BrainCircuit },
  { title: "E-commerce & fintech", href: "/services#commerce-fintech", Icon: ShoppingBag },
];

export const HomeServices: React.FC = () => (
  <section id="services" className="s-band s-band--paper s-section" aria-labelledby="services-title" data-m-section>
    <div className="s-split-head">
      <Mask kind="text">
        <p className="s-label">What we build</p>
      </Mask>
      <Mask>
        <h2 id="services-title" className="s-h3" style={{ maxWidth: 420 }}>
          Custom software we design, build and support
        </h2>
      </Mask>
    </div>

    <div className="s-cards">
      {SERVICE_CARDS.map(({ title, href, Icon }) => (
        <Link key={title} href={href} className="s-card">
          <Icon className="s-card-icon" aria-hidden="true" />
          <h3 className="s-h4 s-card-name">{title}</h3>
          <Arrow className="s-card-arrow" />
          <span className="s-card-bg" aria-hidden="true" />
        </Link>
      ))}
    </div>
  </section>
);
