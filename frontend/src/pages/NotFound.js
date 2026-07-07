import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A] flex items-center justify-center">
      <div className="text-center">
        <p className="dd-eyebrow">404</p>
        <h1 className="font-serif-display text-6xl mt-3">Page not found.</h1>
        <p className="mt-4 text-[#4A4A48]">The page you're looking for doesn't exist.</p>
        <Link to="/" className="dd-btn dd-btn-solid mt-8 inline-flex">Return home</Link>
      </div>
    </div>
  );
}
