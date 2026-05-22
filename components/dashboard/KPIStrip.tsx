"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

/* Wave band config: path is 2× viewport width so translateX(-50%) loops seamlessly */
const WAVES = [
  { color: "rgba(14,116,144,0.38)",  dur: 7,  baseY: 340, amp: 28, phase: 0   },
  { color: "rgba(56,189,248,0.28)",  dur: 9,  baseY: 365, amp: 22, phase: 0.8 },
  { color: "rgba(99,102,241,0.30)",  dur: 12, baseY: 395, amp: 18, phase: 1.5 },
  { color: "rgba(20,184,166,0.24)",  dur: 8,  baseY: 420, amp: 26, phase: 2.2 },
  { color: "rgba(124,58,237,0.22)",  dur: 14, baseY: 448, amp: 16, phase: 3.0 },
  { color: "rgba(6,182,212,0.20)",   dur: 6,  baseY: 472, amp: 12, phase: 0.4 },
];

/* Build a seamless double-wide wave SVG path */
function wavePath(baseY: number, amp: number, phase: number, H = 600): string {
  // 8 sinusoid crests across 2400px → seamless when translateX(-1200px)
  const pts: string[] = [];
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 2400 - 100;
    const y = baseY + amp * Math.sin(phase + (i / steps) * Math.PI * 8);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M-100,${H} L-100,${baseY} ${pts.join(" ")} L2300,${H} Z`;
}

interface KPI { label: string; value: string; delta: string; positive: boolean; unit: string; }

export default function KPIStrip() {
  const [kpis, setKpis] = useState<KPI[]>([
    { label: "Active Alerts",   value: "142", delta: "+18",  positive: false, unit: "" },
    { label: "Gauges Critical", value: "23",  delta: "+4",   positive: false, unit: "" },
    { label: "Districts",       value: "726", delta: "—",    positive: true,  unit: "" },
    { label: "AI Confidence",   value: "94.2",delta: "+0.6", positive: true,  unit: "%" },
    { label: "Voice Bots Live", value: "07",  delta: "+2",   positive: false, unit: "" },
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setKpis(prev => prev.map(k => {
        if (k.label === "Districts") return k;
        const base = parseFloat(k.value);
        let next: number;
        if (k.label === "AI Confidence") {
          next = Math.min(99.9, Math.max(85, base + (Math.random()-0.45)*0.8));
          return { ...k, value: next.toFixed(1), delta: `${next>base?"+":""}${(next-base).toFixed(1)}` };
        }
        next = k.label === "Active Alerts"
          ? Math.max(50,  Math.min(300, base + Math.floor((Math.random()-0.4)*12)))
          : k.label === "Gauges Critical"
          ? Math.max(5,   Math.min(60,  base + Math.floor((Math.random()-0.45)*4)))
          : Math.max(2,   Math.min(20,  base + Math.floor((Math.random()-0.4)*3)));
        const d = next - base;
        return { ...k, value: String(Math.round(next)).padStart(k.value.startsWith("0")?2:1,"0"), delta:`${d>=0?"+":""}${d}`, positive: d<=0 };
      }));
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative border-b border-white/[0.07] bg-canvas overflow-hidden min-h-[84vh] flex flex-col justify-center">

      {/* ══════════════════════════════════════════════
          BACKGROUND: INDIA MAP + LIVE WAVES
          ══════════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>

        {/* ── India + POK silhouette (react-simple-maps, world-atlas) ── */}
        <div className="absolute inset-0">
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{ center: [80, 23], scale: 980 }}
            style={{ width: "100%", height: "100%" }}
          >
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isIndia    = geo.id === "356";
                  const isPak      = geo.id === "586"; // Pakistan — includes POK area
                  const isNeighbor = ["050","064","144","104","156"].includes(geo.id); // BD,NP,LK,MM,CN

                  if (!isIndia && !isPak && !isNeighbor) return null;

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      style={{
                        default: {
                          fill: isIndia
                            ? "rgba(56,189,248,0.55)"   // vibrant cyan India fill
                            : isPak
                            ? "rgba(56,189,248,0.22)"   // lighter for POK/Pakistan context
                            : "rgba(56,189,248,0.12)",  // faint neighbors
                          stroke: isIndia
                            ? "rgba(103,232,249,0.7)"
                            : "rgba(103,232,249,0.25)",
                          strokeWidth: isIndia ? 0.9 : 0.4,
                          outline: "none",
                        },
                        hover:   { outline: "none" },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
        </div>

        {/* ── Dark vignette so map doesn't overpower text ── */}
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, rgba(3,11,23,0.92) 0%, rgba(3,11,23,0.65) 45%, rgba(3,11,23,0.18) 100%)",
          }}
        />
        {/* Top + bottom fade */}
        <div className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(3,11,23,0.55) 0%, transparent 25%, transparent 75%, rgba(3,11,23,0.6) 100%)",
          }}
        />

        {/* ── LIVE WAVES (framer-motion translateX loop) ── */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          style={{ overflow: "visible" }}
        >
          {WAVES.map((w, i) => (
            <motion.path
              key={i}
              d={wavePath(w.baseY, w.amp, w.phase)}
              fill={w.color}
              initial={{ x: 0 }}
              animate={{ x: -1200 }}
              transition={{
                duration: w.dur,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.4,
              }}
              style={{ mixBlendMode: "screen" }}
            />
          ))}

          {/* Glow shimmer on top of waves */}
          <motion.ellipse
            cx="800" cy="350" rx="350" ry="80"
            fill="rgba(56,189,248,0.08)"
            animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.ellipse
            cx="650" cy="420" rx="250" ry="60"
            fill="rgba(99,102,241,0.07)"
            animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.06, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          />
        </svg>
      </div>

      {/* ══════════════════════════════════════════════
          FOREGROUND: HERO TEXT + KPIs
          ══════════════════════════════════════════════ */}
      <div className="relative z-10 px-8 md:px-16 lg:px-20 py-16">

        {/* Live pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-cobalt/25 bg-accent-cobalt/10 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cobalt live-dot" />
          <span className="text-[10px] font-medium tracking-widest uppercase text-accent-cobalt/90">
            Live ·{" "}
            {new Date().toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" })}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16,1,0.3,1] }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-[clamp(2.8rem,7vw,6.2rem)] leading-[1.02] tracking-tight text-fg-primary">
            India&apos;s Climate Risk
            <br />
            <em className="font-display italic" style={{ color: "rgba(56,189,248,0.85)" }}>
              Intelligence Platform
            </em>
          </h1>
          <p className="mt-5 text-fg-secondary text-lg md:text-xl leading-relaxed max-w-xl">
            Monitoring 726 districts in real time — from 1972 historical baselines
            to 2100 projections at 30m resolution.
          </p>
        </motion.div>

        {/* KPI row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.16,1,0.3,1] }}
          className="mt-12 flex items-end gap-10 flex-wrap"
        >
          {kpis.map((k) => (
            <div key={k.label} className="flex flex-col gap-1">
              <span className="label-caps">{k.label}</span>
              <div className="flex items-baseline gap-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={k.value}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="font-display text-[2.6rem] leading-none text-fg-primary tracking-tight tnum"
                  >
                    {k.value}
                  </motion.span>
                </AnimatePresence>
                {k.unit && <span className="text-fg-muted text-base">{k.unit}</span>}
              </div>
              <span className={`text-[11px] font-mono tnum ${k.positive ? "text-data-green" : "text-data-red"}`}>
                {k.delta}
              </span>
            </div>
          ))}

          <div className="ml-auto hidden lg:flex items-center gap-3 pb-1">
            <button className="h-10 px-6 rounded-full btn-secondary text-[13px]">
              View All Districts
            </button>
            <button className="h-10 px-6 rounded-full btn-primary text-[13px]">
              Deploy Model
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
