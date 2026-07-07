import React from "react";

export default function Testimonial() {
  return (
    <section className="py-28 md:py-40 border-t border-[#E5E3DC]" data-testid="testimonial">
      <div className="dd-container">
        <div className="max-w-[900px] mx-auto">
          <span
            aria-hidden="true"
            className="font-serif-display italic text-[#1E3A5F] block leading-none"
            style={{ fontSize: "140px" }}
          >
            “
          </span>
          <blockquote className="font-serif-display text-[32px] md:text-[52px] leading-[1.15] tracking-[-0.01em] -mt-6 md:-mt-10 text-[#1A1A1A]">
            The first appeals tool that actually reads the payer's policy before it drafts.
            My team stopped rewriting from scratch and started editing at the margin —
            <span className="italic"> our overturn rate jumped 22 points in a quarter.</span>
          </blockquote>
          <div className="mt-10 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#1E3A5F] text-[#FAFAF8] flex items-center justify-center font-serif-display text-[18px]">
              K
            </div>
            <div>
              <div className="text-[15px] font-medium text-[#1A1A1A]">Karen Nguyen</div>
              <div className="text-[13px] text-[#7A7A76] font-mono-nums tracking-wide">
                VP, Revenue Cycle · Meridian Health
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
