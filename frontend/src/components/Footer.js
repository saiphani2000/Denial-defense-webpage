import React from "react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";

/**
 * Link entry shape:
 *   { l: label, to: internal route, href: same-page anchor }
 * Prefer internal route when set; else render an anchor.
 */
const columns = [
  {
    title: "Product",
    links: [
      { l: "How it works", href: "#how" },
      { l: "Features", href: "#features" },
      { l: "Pricing", href: "#pricing" },
      { l: "Security", to: "/coming-soon" },
      { l: "Changelog", to: "/coming-soon" },
    ],
  },
  {
    title: "Company",
    links: [
      { l: "About", href: "#about" },
      { l: "Careers", to: "/coming-soon" },
      { l: "Press", to: "/coming-soon" },
      { l: "Contact", to: "/coming-soon" },
    ],
  },
  {
    title: "Resources",
    links: [
      { l: "Denial playbooks", to: "/coming-soon" },
      { l: "Payer research", to: "/coming-soon" },
      { l: "Documentation", to: "/coming-soon" },
      { l: "Support", to: "/coming-soon" },
    ],
  },
  {
    title: "Legal",
    links: [
      { l: "Privacy", to: "/coming-soon" },
      { l: "Terms", to: "/coming-soon" },
      { l: "HIPAA notice", to: "/coming-soon" },
      { l: "BAA", to: "/coming-soon" },
      { l: "Trust center", to: "/coming-soon" },
    ],
  },
];

function FooterLink({ item }) {
  const cls = "text-[14px] text-[#1A1A1A] hover:text-[#1E3A5F] transition-colors";
  if (item.to) {
    return (
      <Link to={item.to} className={cls}>
        {item.l}
      </Link>
    );
  }
  return (
    <a href={item.href} className={cls}>
      {item.l}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E3DC] bg-[#FAFAF8]" data-testid="site-footer">
      <div className="dd-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10 md:gap-8">
          <div>
            <Logo />
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4A4A48] max-w-[280px]">
              The AI platform that defends denied claims for healthcare providers.
              Grounded, audited, and built for revenue cycle teams.
            </p>
            <div className="mt-5 flex items-center gap-3 text-[11px] font-mono-nums text-[#7A7A76]">
              <span>SOC 2 Type II</span>
              <span className="w-1 h-1 rounded-full bg-[#C9C7BF]"></span>
              <span>HIPAA</span>
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <div className="dd-eyebrow">{c.title}</div>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.l}>
                    <FooterLink item={l} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-6 border-t border-[#E5E3DC] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12.5px] text-[#7A7A76]">
          <div className="font-mono-nums">
            &copy; {new Date().getFullYear()} Denial Defense, Inc. · Delaware
          </div>
          <div className="flex items-center gap-4 font-mono-nums">
            <Link to="/dashboard" className="hover:text-[#1E3A5F]">Go to app ↗</Link>
            <Link to="/coming-soon" className="hover:text-[#1E3A5F]">Status</Link>
            <a href="mailto:hello@denialdefense.ai" className="hover:text-[#1E3A5F]">
              hello@denialdefense.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
