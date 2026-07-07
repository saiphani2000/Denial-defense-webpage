import React from "react";
import { Upload, Cpu, SendHorizonal } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Upload,
    title: "Upload the denial packet.",
    body:
      "Drop EOBs, remits, and payer letters. We accept PDF, TIFF, faxes — anything that comes back stamped 'denied'. No integration required to start.",
    detail: "Bulk import via SFTP, Availity, or a lightweight EMR bridge.",
  },
  {
    n: "02",
    icon: Cpu,
    title: "AI analyzes and drafts.",
    body:
      "Denial Defense identifies the reason code, cross-references the payer's own policy, gathers the clinical facts from the chart, and drafts a first-pass appeal.",
    detail: "Every citation is grounded in a source document, with confidence surfaced.",
  },
  {
    n: "03",
    icon: SendHorizonal,
    title: "Review, edit, and submit.",
    body:
      "Your team reviews the draft with source snippets side-by-side, tweaks tone, and submits through the payer's preferred channel — mail, portal, or API.",
    detail: "Full audit trail retained for compliance and appeals-of-appeals.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32 border-t border-[#E5E3DC]" data-testid="how-it-works">
      <div className="dd-container">
        <div className="max-w-[720px]">
          <p className="dd-eyebrow">How it works</p>
          <h2 className="font-serif-display text-[42px] md:text-[56px] leading-[1.05] mt-4">
            Three steps between denial
            <br className="hidden md:block" /> and reimbursement.
          </h2>
          <p className="mt-6 text-[16.5px] text-[#4A4A48] leading-[1.65] max-w-[560px]">
            Purpose-built for revenue cycle teams. No prompt engineering, no plug-in overhead
            — just a clean workflow that respects how your team already writes appeals.
          </p>
        </div>

        <div className="mt-16 md:mt-20 relative">
          {/* Dotted connector for desktop */}
          <div
            className="hidden md:block absolute left-[52px] right-[52px] top-[52px] dd-dashed"
            aria-hidden="true"
          ></div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.n} className="relative" data-testid={`step-${s.n}`}>
                  <div className="flex items-center gap-4">
                    <div className="relative w-[104px] h-[104px] rounded-full bg-white border border-[#E5E3DC] flex items-center justify-center shrink-0">
                      <Icon size={32} className="text-[#1E3A5F]" strokeWidth={1.4} />
                      <span className="absolute -top-2 -right-2 font-mono-nums text-[11px] bg-[#1E3A5F] text-[#FAFAF8] rounded-full px-2 py-0.5">
                        {s.n}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-serif-display text-[26px] md:text-[30px] leading-[1.15] mt-6">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[15px] text-[#4A4A48] leading-[1.65]">{s.body}</p>
                  <p className="mt-4 text-[12.5px] font-mono-nums text-[#2D6A6A]">{s.detail}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
