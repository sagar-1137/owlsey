"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { OwlseyLogo } from "@/components/common/OwlseyLogo";
import {
  AppWindow,
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Building2,
  ChevronDown,
  CircleHelp,
  FolderKanban,
  Layers,
  LayoutDashboard,
  MessageSquareQuote,
  Mail,
  Route,
  ShoppingBag,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Btn } from "./ui";

type Panel = {
  id: string;
  label: string;
  href: string;
  title: string;
  text: string;
  more: { label: string; href: string };
  links: Array<{ label: string; href: string; Icon: LucideIcon }>;
};

const panels: Panel[] = [
  {
    id: "services",
    label: "Services",
    href: "/services",
    title: "Services",
    text: "Custom software we design, build and support — web, mobile and the systems behind them.",
    more: { label: "All services", href: "/services" },
    links: [
      { label: "Custom software development", href: "/services/custom-software-development", Icon: Boxes },
      { label: "Web application development", href: "/services/web-application-development", Icon: AppWindow },
      { label: "SaaS development", href: "/services/saas-development", Icon: Layers },
      { label: "Internal tools & ERP", href: "/services/internal-tools-development", Icon: LayoutDashboard },
      { label: "Mobile apps", href: "/services/mobile-app-development", Icon: Smartphone },
      { label: "Integrations & automation", href: "/services/integration-automation-services", Icon: Workflow },
      { label: "AI & data features", href: "/services/ai-integration-services", Icon: BrainCircuit },
      { label: "E-commerce & fintech", href: "/services/ecommerce-fintech-development", Icon: ShoppingBag },
    ],
  },
  {
    id: "work",
    label: "Our work",
    href: "/projects",
    title: "Our work",
    text: "Client systems and products of our own, across commerce, fitness, HR, security and fintech.",
    more: { label: "View all projects", href: "/projects" },
    links: [
      { label: "All projects", href: "/projects", Icon: FolderKanban },
      { label: "Industries we build for", href: "/sectors", Icon: Building2 },
      { label: "Client testimonials", href: "/testimonials", Icon: MessageSquareQuote },
    ],
  },
  {
    id: "about",
    label: "About us",
    href: "/about",
    title: "About us",
    text: "A small, senior studio in Surat, India, building custom software since 2020 — for clients anywhere.",
    more: { label: "About Owlsey", href: "/about" },
    links: [
      { label: "About Owlsey", href: "/about", Icon: Building2 },
      { label: "How we work", href: "/experience", Icon: Route },
      { label: "Questions & answers", href: "/faq", Icon: CircleHelp },
    ],
  },
];

const secondary = [
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

const IconLink: React.FC<{ href: string; children: React.ReactNode; onClick?: () => void; tabIndex?: number }> = ({ href, children, onClick, tabIndex }) => {
  const content = (
    <>
      <i aria-hidden="true">
        <ArrowUpRight />
      </i>
      {children}
    </>
  );
  return href.startsWith("mailto:") ? (
    <a href={href} className="s-iconlink" tabIndex={tabIndex}>
      {content}
    </a>
  ) : (
    <Link href={href} className="s-iconlink" onClick={onClick} tabIndex={tabIndex}>
      {content}
    </Link>
  );
};

/**
 * Transparent header with a dashed rule and corner marks; shrinks to a blue
 * bar on scroll. Hovering a main link drops a white panel from the top and
 * turns the header white. Below 1180px a burger opens the same white panel
 * as a stacked menu.
 */
export const SiteHeader: React.FC<{ tone?: "dark" | "light" }> = ({ tone = "dark" }) => {
  const [small, setSmall] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > 60) setSmall(true);
      else if (y < 70) setSmall(false);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobile) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMobile(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobile]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setPanel(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel]);

  const close = () => {
    setPanel(null);
    setMobile(false);
  };

  const sideShown = Boolean(panel) || mobile;

  // Keep a panel open while the pointer moves between the header and its panel;
  // close it as soon as the pointer leaves both.
  const leaveTo = (selector: string) => (event: React.MouseEvent) => {
    const to = event.relatedTarget;
    if (to instanceof Element && to.closest(selector)) return;
    setPanel(null);
  };

  return (
    <>
      {/* Runs during HTML parse, before React hydrates: a refresh mid-page (with
          restored scroll) shows the compact header at once, not after hydration. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){var d=document.documentElement;function u(){var y=window.scrollY;if(y>60)d.classList.add("s-small");else if(y<70)d.classList.remove("s-small");var h=document.querySelector(".s-hero,.s-phero");d.classList.toggle("s-ohero",!!h&&h.getBoundingClientRect().bottom>72)}u();addEventListener("scroll",u,{passive:true});addEventListener("DOMContentLoaded",u)})();`,
        }}
      />
      <header
        ref={headerRef}
        className={`s-header ${tone === "light" ? "s-header--light" : ""} ${small ? "is-small" : ""} ${sideShown ? "is-side" : ""}`}
        onMouseLeave={leaveTo(".s-side")}
      >
        <div className="s-header-wrap">
          <Link href="/" className="s-logo" onClick={close} aria-label="Owlsey home">
            <OwlseyLogo />
          </Link>

          <nav aria-label="Primary" className="s-menu s-menu--main">
            {panels.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={panel === item.id ? "is-active" : undefined}
                onMouseEnter={() => setPanel(item.id)}
                onFocus={() => setPanel(item.id)}
                onClick={close}
                aria-expanded={panel === item.id}
                aria-controls={`side-${item.id}`}
              >
                {item.label}
                <ChevronDown aria-hidden="true" />
              </Link>
            ))}
            <Link href="/experience" onMouseEnter={() => setPanel(null)} onClick={close}>
              How we work
            </Link>
          </nav>

          <div className="s-header-end">
            <nav aria-label="Secondary" className="s-menu" onMouseEnter={() => setPanel(null)}>
              {secondary.map((link) => (
                <Link key={link.href} href={link.href} onClick={close}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <Btn href="/contact" arrow={false} onClick={close}>
              Start a project
            </Btn>
            <button
              type="button"
              className={`s-burg ${mobile ? "is-active" : ""}`}
              onClick={() => setMobile((open) => !open)}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {panels.map((item) => (
        <div
          key={item.id}
          id={`side-${item.id}`}
          className={`s-side ${panel === item.id ? "is-open" : ""}`}
          onMouseEnter={() => setPanel(item.id)}
          onMouseLeave={leaveTo(".s-header")}
          aria-hidden={panel !== item.id}
        >
          <div className="s-side-inner">
            <div className="s-side-col">
              <div>
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
              <IconLink href={item.more.href} onClick={close} tabIndex={panel === item.id ? 0 : -1}>
                {item.more.label}
              </IconLink>
            </div>
            <div className="s-side-col">
              <div className="s-side-links">
                {item.links.map(({ label, href, Icon }) => (
                  <Link key={label} href={href} onClick={close} tabIndex={panel === item.id ? 0 : -1}>
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="s-side-col">
              <div className="s-side-cta">
                <h3>Have a project in mind?</h3>
                <IconLink href="/contact" onClick={close} tabIndex={panel === item.id ? 0 : -1}>
                  Start a project
                </IconLink>
              </div>
              <div className="s-side-cta">
                <h3>Prefer email?</h3>
                <a href="mailto:hello@owlsey.com" className="s-iconlink" tabIndex={panel === item.id ? 0 : -1}>
                  <i aria-hidden="true">
                    <Mail />
                  </i>
                  hello@owlsey.com
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className={`s-mside ${mobile ? "is-open" : ""}`} aria-hidden={!mobile}>
        <nav aria-label="Mobile">
          {[
            { label: "Home", href: "/" },
            ...panels.map((p) => ({ label: p.label, href: p.href })),
            { label: "How we work", href: "/experience" },
            ...secondary,
            { label: "Contact", href: "/contact" },
          ].map((link) => (
            <Link key={link.label} href={link.href} onClick={close} tabIndex={mobile ? 0 : -1}>
              {link.label}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </nav>
        <div className="s-mside-foot">
          <Btn href="/contact" tone="black" onClick={close} tabIndex={mobile ? 0 : -1}>
            Start a project
          </Btn>
          <a href="mailto:hello@owlsey.com" className="s-iconlink" tabIndex={mobile ? 0 : -1}>
            <i aria-hidden="true">
              <Mail />
            </i>
            hello@owlsey.com
          </a>
        </div>
      </div>
    </>
  );
};
