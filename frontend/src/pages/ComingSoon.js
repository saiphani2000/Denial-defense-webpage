import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ComingSoon() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A] flex flex-col" data-testid="coming-soon-page">
      <header className="border-b border-[#E5E3DC]">
        <div className="dd-container h-[68px] flex items-center justify-between">
          <Link to="/" className="flex items-center" data-testid="cs-logo-home">
            <Logo />
          </Link>
          <Link to="/" className="dd-btn dd-btn-ghost !py-2 !px-3 !text-[13px]" data-testid="cs-back-home">
            <ArrowLeft size={14} /> Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 dd-grain relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(700px 340px at 50% 0%, rgba(45,106,106,0.09), transparent 70%)",
          }}
        />
        <div className="dd-container relative py-24 md:py-32 max-w-[820px]">
          <div className="inline-flex items-center gap-2 border border-[#E5E3DC] bg-white/60 backdrop-blur rounded-full py-1.5 px-3 text-[12px] dd-fade-up">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2D6A6A] animate-pulse"></span>
            <span className="font-mono-nums text-[#4A4A48] tracking-wide">In active development</span>
          </div>

          <h1 className="font-serif-display text-[54px] md:text-[88px] leading-[1.02] tracking-[-0.02em] mt-6 dd-fade-up dd-delay-1">
            Coming soon.
          </h1>
          <p className="mt-6 text-[17px] md:text-[19px] leading-[1.6] text-[#4A4A48] max-w-[560px] dd-fade-up dd-delay-2">
            This part of Denial Defense isn't public just yet. We're shipping it thoughtfully with
            our design partners — leave your email and we'll ping you the moment it opens.
          </p>

          <div className="mt-10 max-w-[520px] dd-fade-up dd-delay-3">
            {!submitted ? (
              <form
                onSubmit={onSubmit}
                className="flex flex-col sm:flex-row gap-2"
                data-testid="cs-notify-form"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@yourclinic.com"
                  data-testid="cs-email-input"
                  className="flex-1 h-[46px] px-4 rounded-md border border-[#C9C7BF] bg-white text-[15px] focus:outline-none focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/15 transition"
                />
                <button
                  type="submit"
                  className="dd-btn dd-btn-solid !h-[46px]"
                  data-testid="cs-notify-submit"
                >
                  Notify me <ArrowRight size={15} />
                </button>
              </form>
            ) : (
              <div
                className="flex items-start gap-2.5 border border-[#E3EDEC] bg-[#F2F7F6] rounded-md py-3 px-4 text-[14.5px] text-[#1E3A5F] leading-relaxed"
                data-testid="cs-notify-success"
              >
                <CheckCircle2 size={16} className="text-[#2E6B4E] mt-0.5 shrink-0" />
                <span>
                  You&rsquo;re on the list. We&rsquo;ll be in touch at{" "}
                  <span className="font-mono-nums break-all">{email}</span>.
                </span>
              </div>
            )}
            <p className="mt-3 text-[12px] font-mono-nums text-[#7A7A76]">
              No spam. One email when this ships — that's it.
            </p>
          </div>

          <div className="mt-14 pt-8 border-t border-[#E5E3DC] grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { k: "Est. availability", v: "Q1 2026" },
              { k: "Design partners", v: "12 teams" },
              { k: "Status", v: "Private beta" },
            ].map((s) => (
              <div key={s.k}>
                <div className="dd-eyebrow">{s.k}</div>
                <div className="font-mono-nums text-[22px] mt-2 text-[#1E3A5F]">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-3">
            <Link to="/" className="dd-btn dd-btn-ghost" data-testid="cs-return-home">
              <ArrowLeft size={14} /> Return home
            </Link>
            <a
              href="mailto:hello@denialdefense.ai"
              className="dd-btn dd-btn-solid"
              data-testid="cs-email-us"
            >
              Email the team
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E5E3DC]">
        <div className="dd-container py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[12.5px] text-[#7A7A76] font-mono-nums">
          <div>
            &copy; {new Date().getFullYear()} Denial Defense, Inc.
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="hover:text-[#1E3A5F]">Home</Link>
            <Link to="/dashboard" className="hover:text-[#1E3A5F]">Go to app ↗</Link>
            <a href="mailto:hello@denialdefense.ai" className="hover:text-[#1E3A5F]">
              hello@denialdefense.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
