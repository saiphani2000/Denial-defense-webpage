import React from "react";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    tagline: "For clinics testing the waters.",
    price: "$0",
    cadence: "first 30 days",
    highlight: false,
    ctaLabel: "Start free trial",
    features: [
      "Up to 25 denials / month",
      "Core reason-code extraction",
      "Payer-agnostic appeal templates",
      "Manual submission (mail or portal)",
      "Email support",
    ],
  },
  {
    name: "Team",
    tagline: "For revenue cycle teams in production.",
    price: "$1,900",
    cadence: "per month, per clinic",
    highlight: true,
    ctaLabel: "Get started",
    features: [
      "Unlimited denials",
      "Payer-specific extractors (top 25)",
      "LLM-as-judge grounding validation",
      "Immutable audit trail & exports",
      "Availity / SFTP ingestion",
      "Slack + priority support",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For health systems and MSOs.",
    price: "Custom",
    cadence: "annual contract",
    highlight: false,
    ctaLabel: "Talk to sales",
    features: [
      "Everything in Team",
      "EMR integrations (Epic, Cerner, Athena)",
      "Dedicated tenant + BAA",
      "SSO, SCIM, custom RBAC",
      "Named implementation lead",
      "99.9% uptime SLA",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 md:py-32 border-t border-[#E5E3DC]"
      data-testid="pricing-section"
    >
      <div className="dd-container">
        <div className="max-w-[720px]">
          <p className="dd-eyebrow">Pricing</p>
          <h2 className="font-serif-display text-[42px] md:text-[56px] leading-[1.05] mt-4">
            Simple pricing.
            <br className="hidden md:block" /> Priced against the revenue you recover.
          </h2>
          <p className="mt-6 text-[16.5px] text-[#4A4A48] leading-[1.65] max-w-[560px]">
            No per-seat games, no per-appeal fees. Choose the plan that fits your
            volume — change or cancel whenever.
          </p>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t) => {
            const highlighted = t.highlight;
            return (
              <div
                key={t.name}
                className={`relative rounded-xl border p-8 flex flex-col ${
                  highlighted
                    ? "bg-[#1E3A5F] text-[#FAFAF8] border-[#1E3A5F]"
                    : "bg-white text-[#1A1A1A] border-[#E5E3DC]"
                }`}
                style={
                  highlighted
                    ? { boxShadow: "0 30px 60px -25px rgba(30,58,95,0.35)" }
                    : { boxShadow: "0 1px 0 rgba(0,0,0,0.02)" }
                }
                data-testid={`pricing-tier-${t.name.toLowerCase()}`}
              >
                {highlighted && (
                  <span className="absolute -top-3 left-8 inline-flex items-center gap-1.5 text-[11px] font-mono-nums px-2.5 py-1 rounded-full bg-[#2D6A6A] text-[#FAFAF8] tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FAFAF8]"></span>
                    Most popular
                  </span>
                )}

                <div>
                  <h3 className="font-serif-display text-[30px] leading-tight">
                    {t.name}
                  </h3>
                  <p
                    className={`mt-2 text-[13.5px] leading-relaxed ${
                      highlighted ? "text-[#CBD6DF]" : "text-[#4A4A48]"
                    }`}
                  >
                    {t.tagline}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif-display text-[52px] leading-none">
                      {t.price}
                    </span>
                  </div>
                  <div
                    className={`mt-2 text-[12.5px] font-mono-nums tracking-wide ${
                      highlighted ? "text-[#B8CBD6]" : "text-[#7A7A76]"
                    }`}
                  >
                    {t.cadence}
                  </div>
                </div>

                <ul className="mt-8 space-y-3 flex-1">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[14px] leading-[1.55]">
                      <Check
                        size={16}
                        strokeWidth={2}
                        className={`mt-0.5 shrink-0 ${
                          highlighted ? "text-[#8BB0B0]" : "text-[#2D6A6A]"
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/coming-soon"
                  data-testid={`pricing-cta-${t.name.toLowerCase()}`}
                  className={`dd-btn mt-8 ${
                    highlighted ? "dd-btn-invert" : "dd-btn-solid"
                  }`}
                >
                  {t.ctaLabel} <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* FAQ hint / small print */}
        <div className="mt-14 pt-8 border-t border-[#E5E3DC] grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              q: "How does the 30-day trial work?",
              a: "Full access, no card required. If you don't recover more than your first month's cost, you don't pay.",
            },
            {
              q: "Is my PHI safe?",
              a: "Yes. HIPAA-compliant, SOC 2 Type II, BAA available. Data is isolated per tenant — never used for model training.",
            },
            {
              q: "Do you charge per appeal?",
              a: "Never. Volume is uncapped on Team and Enterprise. You should draft as many as you need.",
            },
          ].map((f) => (
            <div key={f.q}>
              <div className="font-serif-display text-[18.5px] leading-snug">{f.q}</div>
              <p className="mt-2 text-[13.5px] text-[#4A4A48] leading-[1.6]">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
