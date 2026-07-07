import React from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Stats from "@/components/Stats";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import Testimonial from "@/components/Testimonial";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Landing() {
  return (
    <main className="bg-[#FAFAF8] text-[#1A1A1A]" data-testid="landing-page">
      <Nav />
      <Hero />
      <SocialProof />
      <Stats />
      <HowItWorks />
      <Features />
      <Pricing />
      <About />
      <Testimonial />
      <FinalCTA />
      <Footer />
    </main>
  );
}
