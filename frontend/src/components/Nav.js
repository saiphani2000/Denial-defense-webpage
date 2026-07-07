import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Product", href: "#features" },
    { label: "How It Works", href: "#how" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "dd-nav-blur" : "bg-transparent"
      }`}
      data-testid="site-nav"
    >
      <div className="dd-container h-[68px] flex items-center justify-between">
        <Link to="/" data-testid="nav-logo" className="flex items-center">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[14px] text-[#1A1A1A] hover:text-[#1E3A5F] transition-colors"
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link to="/coming-soon" className="dd-btn dd-btn-ghost" data-testid="nav-signin">
            Sign In
          </Link>
          <Link to="/coming-soon" className="dd-btn dd-btn-solid" data-testid="nav-get-started">
            Get Started
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 -mr-2"
          aria-label="Menu"
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden dd-nav-blur border-t border-[#E5E3DC]">
          <div className="dd-container py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[15px] py-2"
              >
                {l.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <Link
                to="/coming-soon"
                className="dd-btn dd-btn-ghost flex-1"
                onClick={() => setOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/coming-soon"
                className="dd-btn dd-btn-solid flex-1"
                onClick={() => setOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
