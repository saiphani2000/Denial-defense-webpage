import React from "react";
import { CheckCircle2, Scale, GitBranch } from "lucide-react";

/** Small stylized mock UIs for each feature block. */
function ExtractionMock() {
  return (
    <div
      className="rounded-xl border border-[#D9D7CE] bg-white p-5"
      style={{ boxShadow: "0 20px 40px -20px rgba(30,58,95,0.18)" }}
    >
      <div className="flex items-center justify-between">
        <span className="dd-eyebrow">Extraction · packet 2 / 3</span>
        <span className="font-mono-nums text-[11px] text-[#7A7A76]">DN-48213</span>
      </div>
      <div className="mt-4 space-y-3">
        {[
          { k: "Reason code", v: "CO-197", c: 0.98 },
          { k: "Payer", v: "United Healthcare", c: 0.99 },
          { k: "Denied amount", v: "$4,820.00", c: 0.95 },
          { k: "Precert required?", v: "No — policy 4.2", c: 0.86 },
        ].map((r) => (
          <div key={r.k}>
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="text-[#4A4A48]">{r.k}</span>
              <span className="font-mono-nums text-[#1A1A1A]">{r.v}</span>
            </div>
            <div className="mt-1.5 h-1 rounded-full bg-[#EFEEE7] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${r.c * 100}%`,
                  background: r.c > 0.9 ? "#2D6A6A" : "#B8763A",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 pt-4 border-t border-dashed border-[#E5E3DC] flex items-center justify-between text-[11.5px]">
        <span className="inline-flex items-center gap-1.5 text-[#4A4A48]">
          <CheckCircle2 size={13} className="text-[#2E6B4E]" /> 4 of 4 fields grounded
        </span>
        <span className="font-mono-nums text-[#1E3A5F]">avg 94%</span>
      </div>
    </div>
  );
}

function JudgeMock() {
  return (
    <div
      className="rounded-xl border border-[#D9D7CE] bg-white p-5"
      style={{ boxShadow: "0 20px 40px -20px rgba(30,58,95,0.18)" }}
    >
      <div className="flex items-center justify-between">
        <span className="dd-eyebrow">Grounding review</span>
        <span className="font-mono-nums text-[11px] text-[#2E6B4E]">Passed 6 / 6</span>
      </div>
      <div className="mt-4 space-y-3 text-[13px]">
        {[
          { l: "'Policy 4.2, subsection b' — verified", ok: true },
          { l: "'CPT 45378 covered without precert' — verified", ok: true },
          { l: "'Physician note dated 08/29/2025' — verified", ok: true },
          { l: "'Standard of care per ACG guidance' — verified", ok: true },
          { l: "Tone: formal · no hedging language", ok: true },
          { l: "No unsupported quantitative claims", ok: true },
        ].map((r) => (
          <div key={r.l} className="flex items-start gap-2">
            <CheckCircle2 size={14} className="text-[#2E6B4E] mt-0.5" />
            <span className="text-[#1A1A1A]">{r.l}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 pt-4 border-t border-dashed border-[#E5E3DC] flex items-center justify-between text-[11.5px] text-[#4A4A48]">
        <span>Second-model check · grounded on 3 sources</span>
        <span className="font-mono-nums text-[#1E3A5F]">hallucination 0.4%</span>
      </div>
    </div>
  );
}

function AuditMock() {
  const events = [
    { t: "Now", l: "Approved by K. Nguyen · submitted to UHC portal", tone: "success" },
    { t: "2m", l: "Judge re-run after edit — no new issues", tone: "info" },
    { t: "6m", l: "K. Nguyen edited tone · diff saved", tone: "info" },
    { t: "14m", l: "Appeal drafted · 4 citations grounded", tone: "info" },
    { t: "21m", l: "Packet ingested · CO-197 extracted @ 94%", tone: "info" },
  ];
  return (
    <div
      className="rounded-xl border border-[#D9D7CE] bg-white p-5"
      style={{ boxShadow: "0 20px 40px -20px rgba(30,58,95,0.18)" }}
    >
      <div className="flex items-center justify-between">
        <span className="dd-eyebrow">Audit trail · DN-48213</span>
        <span className="font-mono-nums text-[11px] text-[#7A7A76]">immutable</span>
      </div>
      <ol className="mt-5 relative">
        <div className="absolute left-[7px] top-1 bottom-1 w-px bg-[#E5E3DC]" aria-hidden></div>
        {events.map((e, i) => (
          <li key={i} className="relative pl-7 pb-4 last:pb-0">
            <span
              className={`absolute left-0 top-1 w-[15px] h-[15px] rounded-full border-2 ${
                e.tone === "success"
                  ? "bg-[#2E6B4E] border-[#2E6B4E]"
                  : "bg-white border-[#C9C7BF]"
              }`}
            ></span>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[13.5px] text-[#1A1A1A]">{e.l}</span>
              <span className="font-mono-nums text-[11px] text-[#7A7A76] shrink-0">{e.t}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const features = [
  {
    id: "extraction",
    icon: CheckCircle2,
    eyebrow: "01 · Structured extraction",
    title: "Every packet, structured with confidence.",
    body:
      "Denial Defense reads the packet, pulls out reason codes, payer, denied amount, and the underlying clinical facts — with a confidence score attached to each field so your team knows where to look first.",
    bullets: [
      "Payer-specific extractors for the top 25 payers",
      "Confidence scoring on every extracted field",
      "Human-in-the-loop review for anything under threshold",
    ],
    Mock: ExtractionMock,
  },
  {
    id: "judge",
    icon: Scale,
    eyebrow: "02 · LLM-as-judge validation",
    title: "Grounded in the payer's own policy — not the model's imagination.",
    body:
      "A second model audits every draft before it reaches your team, checking that each citation traces back to a real payer document and that no clinical claim is invented. Drafts that don't pass never leave the queue.",
    bullets: [
      "Automated citation verification against source PDFs",
      "Blocks unsupported quantitative claims",
      "Explains failures in plain English for your reviewers",
    ],
    Mock: JudgeMock,
  },
  {
    id: "audit",
    icon: GitBranch,
    eyebrow: "03 · Audit & status tracking",
    title: "An immutable trail your compliance team will love.",
    body:
      "Every action — ingestion, extraction, edit, judgment, approval, submission — lands on a tamper-evident timeline. Filter by payer, denial reason, or reviewer. Export the whole trail as evidence.",
    bullets: [
      "Timeline view with diffs on every human edit",
      "Status tracking from denial to determination",
      "One-click export for RAC, MAC, or internal audits",
    ],
    Mock: AuditMock,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 md:py-32 border-t border-[#E5E3DC] bg-[#F7F6F0]" data-testid="features-section">
      <div className="dd-container">
        <div className="max-w-[720px]">
          <p className="dd-eyebrow">The product</p>
          <h2 className="font-serif-display text-[42px] md:text-[56px] leading-[1.05] mt-4">
            Built for the messiness
            <br className="hidden md:block" /> of real payer denials.
          </h2>
        </div>

        <div className="mt-16 md:mt-24 space-y-24 md:space-y-32">
          {features.map((f, idx) => {
            const Icon = f.icon;
            const Mock = f.Mock;
            const flipped = idx % 2 === 1;
            return (
              <div
                key={f.id}
                id={f.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center ${
                  flipped ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-[#2D6A6A]">
                    <Icon size={16} strokeWidth={1.6} />
                    <span className="dd-eyebrow !text-[#2D6A6A]">{f.eyebrow}</span>
                  </div>
                  <h3 className="font-serif-display text-[34px] md:text-[44px] leading-[1.08] mt-4">
                    {f.title}
                  </h3>
                  <p className="mt-5 text-[16px] leading-[1.65] text-[#4A4A48] max-w-[520px]">
                    {f.body}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {f.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[14.5px] text-[#1A1A1A]">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1E3A5F] shrink-0"></span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Mock />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
