"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function TopBar() {
  const [clock, setClock] = useState("00:00:00");
  const [activeNav, setActiveNav] = useState("Dashboard");

  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date();
      setClock(d.toUTCString().slice(17, 25));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const navItems = ["Dashboard", "Risk Matrix", "Pipeline", "Compliance", "API"];

  return (
    <header className="flex items-center h-14 border-b border-white/[0.06] bg-canvas/75 backdrop-blur-xl shrink-0 z-50 sticky top-0 px-6 gap-4">
      {/* Brand */}
      <div className="flex items-center gap-2.5 mr-4">
        {/* Logo mark: sky ring + waveform */}
        <div className="w-7 h-7 rounded-full border border-accent-cobalt/40 bg-accent-cobalt/10 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-accent-cobalt" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M3 12h4l3-8 4 16 3-8h4" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="font-display italic text-[15px] tracking-tight text-fg-primary">
            FloodGuard
          </div>
          <div className="text-[9px] tracking-[0.18em] uppercase text-fg-muted font-sans">
            Climate Intelligence
          </div>
        </div>
      </div>

      {/* Nav — animated pill */}
      <nav className="flex items-center gap-0.5 text-[13px] text-fg-muted">
        {navItems.map((n) => (
          <button
            key={n}
            onClick={() => {
              setActiveNav(n);
              document
                .getElementById(n.toLowerCase().replace(/\s+/g, "-"))
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`relative px-3.5 py-1.5 rounded-full transition-colors duration-150 ${
              activeNav === n ? "text-fg-primary" : "hover:text-fg-primary hover:bg-white/[0.04]"
            }`}
          >
            {activeNav === n && (
              <motion.div
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-white/[0.07] border border-accent-cobalt/20"
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
            <span className="relative z-10">{n}</span>
          </button>
        ))}
      </nav>

      {/* Spacer / context */}
      <div className="flex-1 flex items-center gap-5 px-4 text-[11px]">
        <div className="flex items-center gap-1.5">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-data-green"
            animate={{ opacity: [1, 0.4, 1], scale: [1, 0.8, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-mono text-fg-muted">726 live</span>
        </div>
        <span className="hidden lg:flex items-center gap-1 font-mono text-fg-muted">
          <span className="text-fg-disabled">IST</span> {clock}
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 shrink-0">
        <button className="btn-ghost text-[13px] px-3 py-1.5">Docs</button>
        <button className="h-8 px-4 rounded-full btn-secondary text-[12px]">Export</button>
        <button className="h-8 px-4 rounded-full btn-primary text-[12px]">Deploy</button>
        <div className="w-7 h-7 rounded-full border border-accent-cobalt/30 bg-accent-cobalt/10 flex items-center justify-center ml-1">
          <span className="text-[10px] font-mono text-accent-cobalt">OA</span>
        </div>
      </div>
    </header>
  );
}
