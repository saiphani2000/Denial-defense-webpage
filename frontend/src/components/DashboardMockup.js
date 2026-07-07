import React from "react";
import { Link } from "react-router-dom";
import { FileText, Sparkles, CheckCircle2, ArrowUpRight } from "lucide-react";

/**
 * A framed, static representation of the Denial Defense workspace.
 * Chrome (browser bar) + split content: denial packet + AI-drafted appeal.
 */
export default function DashboardMockup() {
  return (
    <div
      className="relative mx-auto max-w-[1120px] rounded-[14px] border border-[#D9D7CE] bg-white"
      style={{
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.6) inset, 0 30px 80px -20px rgba(30,58,95,0.22), 0 12px 32px -12px rgba(0,0,0,0.10)",
      }}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#E5E3DC] bg-[#F4F3EE] rounded-t-[13px]">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#E36C6C]"></span>
          <span className="w-3 h-3 rounded-full bg-[#E6C15C]"></span>
          <span className="w-3 h-3 rounded-full bg-[#6EBE8A]"></span>
        </div>
        <div className="flex-1 mx-4 h-7 rounded-md bg-white border border-[#E5E3DC] flex items-center px-3 gap-2">
          <div className="w-3 h-3 rounded-sm bg-[#2D6A6A]"></div>
          <span className="font-mono-nums text-[12px] text-[#4A4A48]">
            app.denialdefense.ai / denials / <span className="text-[#1A1A1A]">DN-48213</span>
          </span>
        </div>
        <div className="font-mono-nums text-[11px] text-[#7A7A76]">Draft · auto-saved</div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] min-h-[440px]">
        {/* Left: Denial packet */}
        <aside className="border-r border-[#E5E3DC] bg-[#FAFAF8] p-6">
          <div className="flex items-center justify-between">
            <span className="dd-eyebrow">Denial · DN-48213</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono-nums px-2 py-0.5 rounded-full bg-[#E3EDEC] text-[#1E3A5F]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A6A]"></span> Extracted
            </span>
          </div>

          <h3 className="font-serif-display text-[26px] leading-[1.1] mt-3">
            CO-197 — Precert absent
          </h3>
          <p className="text-[13px] text-[#4A4A48] mt-2 leading-relaxed">
            United Healthcare denied CPT 45378 citing missing precertification. Payer packet
            attached (3 pages, EOB + remit).
          </p>

          <div className="mt-5 space-y-3">
            {[
              { k: "Patient", v: "J. Alvarez" },
              { k: "Payer", v: "United Healthcare" },
              { k: "Billed", v: "$4,820.00" },
              { k: "CPT", v: "45378 · Colonoscopy" },
              { k: "DOS", v: "2025-09-14" },
            ].map((r) => (
              <div key={r.k} className="flex items-center justify-between text-[12.5px]">
                <span className="text-[#7A7A76]">{r.k}</span>
                <span className="font-mono-nums text-[#1A1A1A]">{r.v}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-[#E5E3DC] rounded-md bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#4A4A48]">Extraction confidence</span>
              <span className="font-mono-nums text-[12px] text-[#1E3A5F]">94%</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-[#EFEEE7] overflow-hidden">
              <div className="h-full rounded-full bg-[#2D6A6A]" style={{ width: "94%" }}></div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-[#4A4A48]">
              <CheckCircle2 size={12} className="text-[#2E6B4E]" /> Grounded in 3 source pages
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[12px] text-[#4A4A48]">
            <FileText size={13} /> EOB.pdf
            <span className="w-1 h-1 rounded-full bg-[#C9C7BF] mx-1"></span>
            <FileText size={13} /> Remit.pdf
          </div>
        </aside>

        {/* Right: Appeal draft */}
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#1E3A5F]" />
                <span className="dd-eyebrow">AI-drafted appeal · v2</span>
              </div>
              <h4 className="font-serif-display text-[24px] mt-1">
                Level 1 appeal — UHC / CO-197
              </h4>
            </div>
            <div className="hidden md:flex gap-2">
              <Link
                to="/coming-soon"
                className="dd-btn dd-btn-ghost !py-2 !px-3 !text-[12.5px]"
                data-testid="mockup-regenerate"
              >
                Regenerate
              </Link>
              <Link
                to="/coming-soon"
                className="dd-btn dd-btn-solid !py-2 !px-3 !text-[12.5px]"
                data-testid="mockup-approve"
              >
                Approve <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <div className="mt-5 border border-[#E5E3DC] rounded-md p-5 bg-[#FDFDFB]">
            <p className="text-[13.5px] leading-[1.75] text-[#1A1A1A]">
              To Whom It May Concern,
              <br />
              <br />
              We are formally appealing the denial of claim{" "}
              <span className="bg-[#F1EEDA] px-1 rounded">#UHC-2409-4482</span> for member{" "}
              <span className="bg-[#F1EEDA] px-1 rounded">J. Alvarez</span>. The denial cites
              CO-197 (precertification absent). However, per the payer's{" "}
              <span className="bg-[#E3EDEC] px-1 rounded text-[#1E3A5F]">
                Commercial Medical Policy, Section 4.2
              </span>
              , diagnostic colonoscopy for a member with documented rectal bleeding does not
              require prior authorization.
              <br />
              <br />
              Attached please find (1) the referring physician's note dated{" "}
              <span className="font-mono-nums">08/29/2025</span>, (2) the pathology request,
              and (3) the applicable policy excerpt.
            </p>

            <div className="mt-4 pt-4 border-t border-dashed border-[#E5E3DC] flex items-center justify-between">
              <div className="flex items-center gap-4 text-[11.5px] text-[#4A4A48]">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-[#2E6B4E]" />
                  Judge-validated · no hallucinated citations
                </span>
                <span className="font-mono-nums">3 citations · 1 policy excerpt</span>
              </div>
              <span className="font-mono-nums text-[11.5px] text-[#7A7A76]">247 words</span>
            </div>
          </div>

          {/* Chip row */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { l: "Medical necessity", ok: true },
              { l: "Policy citation verified", ok: true },
              { l: "Tone: formal", ok: true },
              { l: "Payer template matched", ok: true },
            ].map((c) => (
              <span
                key={c.l}
                className="inline-flex items-center gap-1.5 text-[11.5px] px-2.5 py-1 rounded-full border border-[#E5E3DC] bg-white"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E6B4E]"></span>
                {c.l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
