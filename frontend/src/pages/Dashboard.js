import React from "react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A]">
      <header className="border-b border-[#E5E3DC] bg-white">
        <div className="dd-container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" data-testid="dashboard-home-link">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <span className="dd-eyebrow">Dashboard</span>
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white flex items-center justify-center text-sm font-medium">DR</div>
          </div>
        </div>
      </header>

      <div className="dd-container py-16">
        <div className="max-w-2xl">
          <p className="dd-eyebrow">Application</p>
          <h1 className="font-serif-display text-5xl md:text-6xl mt-3 leading-[1.05]">
            Your dashboard lives here.
          </h1>
          <p className="mt-5 text-[17px] leading-[1.7] text-[#4A4A48]">
            This is a placeholder for the Denial Defense application. The marketing site
            you're evaluating lives at <span className="font-mono-nums text-[15px]">/</span>. In
            production, this route hosts the full appeal-drafting workspace.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/" className="dd-btn dd-btn-solid" data-testid="back-to-marketing">
              Back to marketing site
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Open denials", value: "128" },
            { label: "Appeals in draft", value: "42" },
            { label: "Overturn rate (30d)", value: "71%" },
          ].map((s) => (
            <div key={s.label} className="border border-[#E5E3DC] rounded-lg bg-white p-6">
              <div className="dd-eyebrow">{s.label}</div>
              <div className="font-mono-nums text-4xl mt-2 text-[#1E3A5F]">{s.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
