import React, { useEffect, useRef, useState } from "react";

function useInView(ref, options = { threshold: 0.3 }) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      options
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [ref, options]);
  return inView;
}

function Counter({ to, decimals = 0, duration = 1600, prefix = "", suffix = "", trigger }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const startTime = performance.now();
    let rafId;
    const step = (t) => {
      const p = Math.min(1, (t - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(start + (to - start) * eased);
      if (p < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [to, duration, trigger]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-US");
  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

const items = [
  {
    prefix: "",
    to: 94,
    suffix: "%",
    label: "Extraction accuracy on denial reason codes, benchmarked across 12 payers.",
    footnote: "Human-audited sample, n=4,200",
  },
  {
    prefix: "<",
    to: 2,
    suffix: "%",
    label: "Hallucination rate on cited policies, thanks to LLM-as-judge grounding checks.",
    footnote: "Judged against payer source PDFs",
  },
  {
    prefix: "",
    to: 3,
    suffix: " min",
    label: "Median time to draft a payer-ready appeal letter, end to end.",
    footnote: "From packet upload to review",
  },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref);

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 border-t border-[#E5E3DC] bg-[#F7F6F0]"
      data-testid="stats-section"
    >
      <div className="dd-container">
        <div className="max-w-[720px]">
          <p className="dd-eyebrow">Measured, not marketed</p>
          <h2 className="font-serif-display text-[42px] md:text-[56px] leading-[1.05] mt-4">
            The numbers your CFO will ask about.
          </h2>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {items.map((s, i) => (
            <div key={i} className="border-t border-[#C9C7BF] pt-6">
              <div className="font-mono-nums text-[64px] md:text-[92px] leading-[0.95] tracking-[-0.03em] text-[#1E3A5F]">
                <Counter
                  to={s.to}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  duration={1500 + i * 200}
                  trigger={inView}
                />
              </div>
              <p className="mt-6 text-[15.5px] leading-[1.6] text-[#1A1A1A] max-w-[330px]">
                {s.label}
              </p>
              <p className="mt-3 text-[11.5px] font-mono-nums text-[#7A7A76] tracking-wide">
                {s.footnote}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
