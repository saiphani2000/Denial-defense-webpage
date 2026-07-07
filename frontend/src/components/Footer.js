import React from "react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";

const columns = [
  {
    title: "Product",
    links: [
      { l: "How it works", h: "#how" },
      { l: "Features", h: "#features" },
      { l: "Pricing", h: "#pricing" },
      { l: "Security", h: "#security" },
      { l: "Changelog", h: "#changelog" },
    ],
  },
  {
    title: "Company",
    links: [
      { l: "About", h: "#about" },
      { l: "Careers", h: "#careers" },
      { l: "Press", h: "#press" },
      { l: "Contact", h: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { l: "Denial playbooks", h: "#playbooks" },
      { l: "Payer research", h: "#research" },
      { l: "Documentation", h: "#docs" },
      { l: "Support", h: "#support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { l: "Privacy", h: "#privacy" },
      { l: "Terms", h: "#terms" },
      { l: "HIPAA notice", h: "#hipaa" },
      { l: "BAA", h: "#baa" },
      { l: "Trust center", h: "#trust" },
    ],
  },
];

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
                    <a
                      href={l.h}
                      className="text-[14px] text-[#1A1A1A] hover:text-[#1E3A5F] transition-colors"
                    >
                      {l.l}
                    </a>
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
            <a href="#status" className="hover:text-[#1E3A5F]">Status</a>
            <a href="mailto:hello@denialdefense.ai" className="hover:text-[#1E3A5F]">
              hello@denialdefense.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
