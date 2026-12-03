import React from "react";

/* A real map (OpenStreetMap, no cookies), loaded only when it nears the
   screen, pinned on the studio's Google Maps place. Tinted with the page
   accent so it sits in the design. */
export const STUDIO = { lat: 21.2509983, lng: 72.8567593 };

const BBOX = [STUDIO.lng - 0.014, STUDIO.lat - 0.008, STUDIO.lng + 0.014, STUDIO.lat + 0.008].map((n) => n.toFixed(5)).join(",");

export const MAP_LINKS = {
  google: "https://maps.app.goo.gl/XAz3TWfjWeo8sXBB6",
  osm: `https://www.openstreetmap.org/?mlat=${STUDIO.lat}&mlon=${STUDIO.lng}#map=16/${STUDIO.lat}/${STUDIO.lng}`,
};

export const StudioMap: React.FC = () => (
  <div className="c-map">
    <iframe
      title="Map showing the Owlsey studio in Amroli, Surat, Gujarat"
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(BBOX)}&layer=mapnik&marker=${STUDIO.lat}%2C${STUDIO.lng}`}
      loading="lazy"
      referrerPolicy="no-referrer"
    />
    <span className="c-map-chip" aria-hidden="true">
      <span className="c-map-dot" />
      Owlsey Studio · Amroli, Surat
    </span>
  </div>
);
