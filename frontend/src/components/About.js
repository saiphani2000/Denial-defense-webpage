import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const values = [
  {
    n: "01",
    title: "Grounded, not generative.",
    body:
      "Every claim in every appeal traces back to a real payer document or a real page in the chart. If it can't be cited, it doesn't get written.",
  },
  {
    n: "02",
    title: "Editors, not authors.",
    body:
      "Your team stays in the loop. Denial Defense drafts and validates — humans review, edit, and approve. Every time.",
  },
  {
    n: "03",
    title: "Boring compliance, on purpose.",
    body:
      "HIPAA, SOC 2, BAA, immutable audit trails. We treat compliance as a feature, not a checkbox on a slide.",
  },
];

const team = [
  { i: "MK", n: "Maya Kaplan", r: "Co-founder, CEO", bg: "#1E3A5F" },
  { i: "DR", n: "David Ren", r: "Co-founder, CTO", bg: "#2D6A6A" },
  { i: "AS", n: "Aisha Shah, MD", r: "Clinical lead", bg: "#B8763A" },
  { i: "LB", n: "Lena Brooks", r: "Head of RCM partnerships", bg: "#4A4A48" },
];

const investors = [
  "Founders Fund",
  "a16z Bio + Health",
  "General Catalyst",
  "Alix Ventures",
  "Angels from Flatiron, Oscar, Devoted",
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 border-t border-[#E5E3DC] bg-[#F7F6F0]"
      data-testid="about-section"
    >
      <div className="dd-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-20">
          <div>
            <p className="dd-eyebrow">About us</p>
            <h2 className="font-serif-display text-[42px] md:text-[64px] leading-[1.02] mt-4 tracking-[-0.02em]">
              We're building the
              <br />
              <span className="italic text-[#1E3A5F]">defense side</span>
              <br />
              of revenue cycle.
            </h2>
          </div>

          <div>
            <p className="text-[18px] leading-[1.7] text-[#1A1A1A]">
              Denial Defense was started in a hospital finance office in 2024, after our
              founders watched a talented billing team spend eleven hours re-typing the
              same UnitedHealthcare appeal for the fourteenth time that month.
            </p>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4A4A48]">
              Every denial has a story hidden in it: a missing modifier, a policy the
              payer forgot they wrote, a lab report that never made it to the packet.
              Great revenue cycle teams already know how to find those stories — they
              just don't have twenty extra hours a week to write them up.
            </p>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#4A4A48]">
              So we built an AI that reads the packet, finds the story, and drafts the
              letter. Then we built a second AI that checks the first one's work,
              because in healthcare, being wrong is worse than being slow. Everything
              else — the audit trail, the payer templates, the confidence scoring —
              flowed from that.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#C9C7BF] pt-8">
              {[
                { k: "Founded", v: "2024" },
                { k: "HQ", v: "Brooklyn, NY" },
                { k: "Team", v: "18 people" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="dd-eyebrow">{s.k}</div>
                  <div className="font-mono-nums text-[22px] md:text-[26px] mt-2 text-[#1E3A5F]">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-24">
          <p className="dd-eyebrow">What we believe</p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {values.map((v) => (
              <div key={v.n} className="border-t border-[#C9C7BF] pt-6">
                <span className="font-mono-nums text-[12px] text-[#2D6A6A]">
                  {v.n}
                </span>
                <h3 className="font-serif-display text-[26px] leading-[1.15] mt-3">
                  {v.title}
                </h3>
                <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4A4A48]">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16 items-start">
          <div>
            <p className="dd-eyebrow">The team</p>
            <h3 className="font-serif-display text-[32px] md:text-[42px] leading-[1.1] mt-4">
              Clinicians, engineers, and revenue-cycle operators —
              <span className="italic"> in one room.</span>
            </h3>
            <p className="mt-5 text-[15px] leading-[1.65] text-[#4A4A48]">
              We're a small team from Epic, Oscar Health, and Flatiron.
              Half of us have written appeals for a living.
            </p>
            <Link
              to="/coming-soon"
              className="dd-btn dd-btn-ghost mt-7 inline-flex"
              data-testid="about-careers-cta"
            >
              See open roles <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {team.map((p) => (
              <div
                key={p.n}
                className="border border-[#E5E3DC] bg-white rounded-lg p-4 flex flex-col items-start"
              >
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-serif-display text-[16px] text-[#FAFAF8]"
                  style={{ background: p.bg }}
                >
                  {p.i}
                </div>
                <div className="font-serif-display text-[17px] mt-4 leading-tight">
                  {p.n}
                </div>
                <div className="font-mono-nums text-[11px] text-[#7A7A76] mt-1 tracking-wide">
                  {p.r}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investors */}
        <div className="mt-20 pt-8 border-t border-[#C9C7BF] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="dd-eyebrow">Backed by</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {investors.map((i) => (
              <span
                key={i}
                className="text-[13.5px] text-[#4A4A48]"
                style={{ filter: "grayscale(1)" }}
              >
                {i}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
