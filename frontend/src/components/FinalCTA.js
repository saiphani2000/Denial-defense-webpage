import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="get-started" className="relative overflow-hidden" data-testid="final-cta">
      <div className="bg-[#1E3A5F] text-[#FAFAF8] relative dd-grain">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(600px 300px at 20% 0%, rgba(45,106,106,0.25), transparent 60%), radial-gradient(500px 250px at 90% 100%, rgba(255,255,255,0.06), transparent 60%)",
          }}
        ></div>
        <div className="dd-container py-24 md:py-32 relative">
          <div className="max-w-[820px]">
            <p className="dd-eyebrow" style={{ color: "#B8CBD6" }}>Get started</p>
            <h2 className="font-serif-display text-[46px] md:text-[76px] leading-[1.02] tracking-[-0.02em] mt-4">
              Stop rewriting appeals.
              <br />
              <span className="italic">Start recovering revenue.</span>
            </h2>
            <p className="mt-6 text-[17px] leading-[1.6] text-[#CBD6DF] max-w-[560px]">
              See Denial Defense on a live packet from your own team. Fifteen minutes,
              your denials, our AI — zero commitment.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link to="/coming-soon" className="dd-btn dd-btn-invert" data-testid="final-cta-primary">
                Book a live demo
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/coming-soon"
                className="dd-btn"
                style={{
                  color: "#FAFAF8",
                  border: "1px solid rgba(250,250,248,0.25)",
                  background: "transparent",
                }}
                data-testid="final-cta-secondary"
              >
                Talk to sales
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-[12.5px] text-[#B8CBD6] font-mono-nums">
              <span>HIPAA</span>
              <span className="w-1 h-1 rounded-full bg-[#B8CBD6]"></span>
              <span>SOC 2 Type II</span>
              <span className="w-1 h-1 rounded-full bg-[#B8CBD6]"></span>
              <span>BAA on request</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
