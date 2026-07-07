import React from "react";

export default function Logo({ dark = false }) {
  const ink = dark ? "#FAFAF8" : "#1A1A1A";
  const accent = dark ? "#8BB0B0" : "#2D6A6A";
  return (
    <div className="flex items-center gap-2.5" aria-label="Denial Defense">
      <svg width="22" height="26" viewBox="0 0 22 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M11 1L21 5V13.2C21 18.8 17.2 23.6 11 25C4.8 23.6 1 18.8 1 13.2V5L11 1Z" stroke={ink} strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
        <path d="M6.5 12.8L9.8 16.2L15.5 9.8" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span className="font-serif-display text-[20px] leading-none" style={{ color: ink }}>
        Denial <span style={{ fontStyle: "italic" }}>Defense</span>
      </span>
    </div>
  );
}
