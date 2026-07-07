import React from "react";
import { Link } from "react-router-dom";
import DashboardMockup from "@/components/DashboardMockup";
import { ArrowRight, ShieldCheck, Lock } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="dd-grain relative overflow-hidden pt-[128px] pb-16 md:pt-[160px] md:pb-24"
      data-testid="hero-section"
    >
      {/* Subtle background gradient */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(45,106,106,0.10), rgba(45,106,106,0) 70%)",
          }}
        />
      </div>

      <div className="dd-container relative">
        <div className="max-w-[900px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 border border-[#E5E3DC] bg-white/60 backdrop-blur rounded-full py-1.5 px-3 text-[12px] dd-fade-up">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2D6A6A]"></span>
            <span className="font-mono-nums text-[#4A4A48] tracking-wide">
              Now in private beta with 12 revenue cycle teams
            </span>
          </div>

          <h1 className="font-serif-display mt-6 text-[54px] leading-[1.02] md:text-[88px] md:leading-[0.98] tracking-[-0.02em] dd-fade-up dd-delay-1">
            Denied claims,
            <br />
            <span className="italic text-[#1E3A5F]">defended by AI.</span>
          </h1>

          <p className="mt-7 md:mt-8 text-[17px] md:text-[19px] leading-[1.6] text-[#4A4A48] max-w-[640px] mx-auto dd-fade-up dd-delay-2">
            Denial Defense reads every denial packet, extracts the reason with clinical
            precision, and drafts a payer-ready appeal in minutes — so your team can
            recover revenue instead of rewriting letters.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 dd-fade-up dd-delay-3">
            <Link to="/coming-soon" className="dd-btn dd-btn-solid" data-testid="hero-cta-primary">
              Get Started
              <ArrowRight size={16} />
            </Link>
            <a href="#how" className="dd-btn dd-btn-ghost" data-testid="hero-cta-secondary">
              See how it works
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6 text-[12.5px] text-[#7A7A76] dd-fade-up dd-delay-4">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-[#2D6A6A]" /> HIPAA compliant
            </span>
            <span className="w-1 h-1 rounded-full bg-[#C9C7BF]"></span>
            <span className="inline-flex items-center gap-1.5">
              <Lock size={14} className="text-[#2D6A6A]" /> SOC 2 Type II
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#C9C7BF]"></span>
            <span className="hidden sm:inline">No PHI leaves your tenant</span>
          </div>
        </div>

        <div className="mt-16 md:mt-20 dd-fade-up dd-delay-5" data-testid="hero-dashboard-mockup">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
