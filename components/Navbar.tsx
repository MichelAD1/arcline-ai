"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050505]/90 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="text-lg font-semibold tracking-tight">
            <span className="gradient-text">Arcline</span>
            <span className="text-white/60 font-light ml-1">AI</span>
          </a>

          <div className="hidden md:flex items-center gap-10">
            <a
              href="#services"
              className="text-sm text-white/40 hover:text-white transition-colors duration-300"
            >
              Services
            </a>
            <a
              href="#process"
              className="text-sm text-white/40 hover:text-white transition-colors duration-300"
            >
              How It Works
            </a>
            <a
              href="#why-us"
              className="text-sm text-white/40 hover:text-white transition-colors duration-300"
            >
              Why Us
            </a>
            <a
              href="#contact"
              className="cta-primary px-6 py-2.5 rounded-full text-sm font-medium text-white"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          <a
            href="#contact"
            className="md:hidden cta-primary px-5 py-2 rounded-full text-sm font-medium text-white"
          >
            <span>Get in Touch</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
