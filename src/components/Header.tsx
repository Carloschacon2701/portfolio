"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FiTerminal } from "react-icons/fi";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 w-full z-50 glass border-b border-primary/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary p-1.5 rounded-lg rotate-12 group-hover:rotate-0 transition-transform">
            <FiTerminal className="text-white text-2xl" />
          </div>
          <span className="text-xl font-bold tracking-tight">Dev.Alex</span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#work"
          >
            Work
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#about"
          >
            About
          </a>
          <a
            className="text-sm font-medium hover:text-primary transition-colors"
            href="#contact"
          >
            Contact
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <button className="bg-primary hover:bg-primary/90 px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary/20 text-black cursor-pointer">
            Hire Me
          </button>
        </div>
      </div>
    </header>
  );
}
