import React from "react";
import { Boxes, LayoutGrid } from "lucide-react";
import type { ServicePage } from "@/data/servicePages";
import { CardGrid } from "../sections/CardGrid";
import { SERVICE_ICONS } from "./icons";

/** "+ OTHER SERVICES" and the sibling service cards (plus "All services"). */
export const ServiceOthers: React.FC<{ others: ServicePage[] }> = ({ others }) => (
  <section className="s-band s-band--paper s-section s-svothers" aria-labelledby="svothers-title" data-m-section>
    <p className="s-svlabel">
      <span className="s-plus" data-m-plus aria-hidden="true" />
      <span id="svothers-title" className="s-label">
        Other services
      </span>
    </p>
    <CardGrid
      items={[
        ...others.map((item) => ({ title: item.name, href: `/services/${item.slug}`, Icon: SERVICE_ICONS[item.slug] ?? Boxes })),
        { title: "All services", href: "/services", Icon: LayoutGrid },
      ]}
    />
  </section>
);
