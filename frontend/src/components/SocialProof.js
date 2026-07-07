import React from "react";

/**
 * Typographic "logo" placeholders so we never depend on external image assets.
 * Rendered in grayscale to preserve the editorial feel.
 */
const logos = [
  { name: "Meridian Health", style: "font-serif-display italic" },
  { name: "NORTHPOINT", style: "font-mono-nums font-semibold tracking-[0.28em]" },
  { name: "Cadence RCM", style: "font-serif-display" },
  { name: "ATLAS · CARE", style: "font-mono-nums tracking-[0.22em]" },
  { name: "Harbor Clinic", style: "font-serif-display italic" },
];

export default function SocialProof() {
  return (
    <section className="py-14 md:py-16 border-t border-[#E5E3DC]" data-testid="social-proof">
      <div className="dd-container">
        <p className="dd-eyebrow text-center">Trusted by revenue cycle teams</p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-6 items-center">
          {logos.map((l) => (
            <div
              key={l.name}
              className={`text-center text-[#7A7A76] text-[16px] md:text-[17px] ${l.style} opacity-80 hover:opacity-100 transition-opacity`}
              style={{ filter: "grayscale(1)" }}
            >
              {l.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
