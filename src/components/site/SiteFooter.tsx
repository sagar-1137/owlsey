import React from "react";
import { AskAi } from "./AskAi";
import Link from "next/link";
import { SERVICE_PAGES } from "@/data/servicePages";
import { Btn, Mask } from "./ui";
import { OwlseyLogo } from "@/components/common/OwlseyLogo";

const services = SERVICE_PAGES.filter((page) => !page.parent);

const company = [
  { label: "Projects", href: "/projects" },
  { label: "Sectors", href: "/sectors" },
  { label: "How we work", href: "/experience" },
  { label: "About Owlsey", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

export const SiteFooter: React.FC = () => (
  <footer className="s-band s-band--ink s-footer" data-m-section data-dark>
    <div className="s-footer-sup" aria-hidden="true">
      <p className="s-p9">Web applications</p>
      <div>
        <p className="s-p9">Mobile products</p>
        <p className="s-p9">Internal tools</p>
      </div>
    </div>

    {/* Clips the rising lines at the page's end without hiding the labels above. */}
    <div className="s-footer-clip">
      <div className="s-footer-main">
        <div className="s-footer-cta">
          <Mask>
            <h2 className="s-h3">
              Have a project in mind? Let&apos;s scope it together.
            </h2>
          </Mask>
          <p className="s-footer-lead">
            Start with a free discovery call. You get a written scope and a fixed estimate before any build work begins —
            and the code and IP are yours.
          </p>
          <Btn href="/contact" tone="blue">
            Start a project
          </Btn>
          <AskAi />
        </div>

        <div className="s-footer-cols">
          <div>
            <Mask className="s-footer-title">
              <h3>Owlsey Studio</h3>
            </Mask>
            <Mask kind="text">
              <p>
                Surat, Gujarat
                <br />
                India
              </p>
            </Mask>
            <Mask kind="text">
              <p>
                Building custom software since 2020
                <br />
                28+ projects delivered
              </p>
            </Mask>
          </div>
          <div>
            <Mask className="s-footer-title">
              <h3>Contact</h3>
            </Mask>
            <Mask kind="text">
              <p>
                <a href="mailto:hello@owlsey.com">hello@owlsey.com</a>
                <br />
                Replies within three business days
              </p>
            </Mask>
            <Mask kind="text">
              <p>
                NDA on request
                <br />
                <Link href="/contact">Send a brief</Link>
              </p>
            </Mask>
          </div>
          <div>
            <Mask className="s-footer-title">
              <h3>Services</h3>
            </Mask>
            <Mask kind="text">
              <ul>
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/services">All services</Link>
                </li>
              </ul>
            </Mask>
          </div>
          <div>
            <Mask className="s-footer-title">
              <h3>Company</h3>
            </Mask>
            <Mask kind="text">
              <ul>
                {company.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </Mask>
          </div>
        </div>
      </div>

      <div className="s-footer-bottom">
        <Link href="/" aria-label="Owlsey home">
          <OwlseyLogo className="s-footer-logo" />
        </Link>
        <nav className="s-footer-legal" aria-label="Legal">
          {legal.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <span>© {new Date().getFullYear()} Owlsey</span>
        </nav>
      </div>
    </div>
  </footer>
);
