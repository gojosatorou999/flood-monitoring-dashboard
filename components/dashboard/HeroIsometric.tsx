"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface KPI { label: string; value: string; delta: string; positive: boolean; unit: string; }

/* Isometric grid constants */
const ISO_W = 36; // cell width in screen px
const ISO_H = 18; // cell height in screen px
const COLS = 16;
const ROWS = 12;

// Map grid cell (col, row) to SVG screen coords
function isoToScreen(col: number, row: number): [number, number] {
  const x = (col - row) * (ISO_W / 2) + 450;
  const y = (col + row) * (ISO_H / 2) + 60;
  return [x, y];
}

function cellPolygon(col: number, row: number): string {
  const [cx, cy] = isoToScreen(col, row);
  return [
    [cx, cy - ISO_H / 2],             // top
    [cx + ISO_W / 2, cy],             // right
    [cx, cy + ISO_H / 2],             // bottom
    [cx - ISO_W / 2, cy],             // left
  ].map(([x, y]) => `${x},${y}`).join(" ");
}

// Tower: draw right face + top face for a 3D pillar
function towerPath(col: number, row: number, height: number): { top: string; right: string; left: string } {
  const [cx, cy] = isoToScreen(col, row);
  const h = height;
  const top = [
    [cx, cy - ISO_H / 2 - h],
    [cx + ISO_W / 2, cy - h],
    [cx, cy + ISO_H / 2 - h],
    [cx - ISO_W / 2, cy - h],
  ].map(([x, y]) => `${x},${y}`).join(" ");

  const right = `${cx + ISO_W / 2},${cy} ${cx + ISO_W / 2},${cy - h} ${cx},${cy + ISO_H / 2 - h} ${cx},${cy + ISO_H / 2}`;
  const left  = `${cx - ISO_W / 2},${cy} ${cx - ISO_W / 2},${cy - h} ${cx},${cy + ISO_H / 2 - h} ${cx},${cy + ISO_H / 2}`;

  return { top, right, left };
}

// Predefined data towers (col, row, height, color-key)
const TOWERS = [
  { col: 5,  row: 2, h: 55, ck: "extreme" },
  { col: 5,  row: 3, h: 40, ck: "extreme" },
  { col: 6,  row: 2, h: 35, ck: "high"    },
  { col: 8,  row: 5, h: 28, ck: "high"    },
  { col: 8,  row: 6, h: 22, ck: "high"    },
  { col: 9,  row: 8, h: 18, ck: "mod"     },
  { col: 10, row: 9, h: 15, ck: "mod"     },
  { col: 5,  row: 9, h: 14, ck: "watch"   },
  { col: 4,  row: 7, h: 10, ck: "watch"   },
  { col: 12, row: 7, h: 20, ck: "high"    },
  { col: 3,  row: 5, h: 12, ck: "mod"     },
  { col: 7,  row: 4, h: 30, ck: "extreme" },
  { col: 11, row: 5, h: 16, ck: "mod"     },
];

const COLORS: Record<string, { face: string; side: string; dark: string }> = {
  extreme: { face: "#EF4444", side: "#991B1B", dark: "#7F1D1D" },
  high:    { face: "#F97316", side: "#9A3412", dark: "#7C2D12" },
  mod:     { face: "#EAB308", side: "#854D0E", dark: "#713F12" },
  watch:   { face: "#3B82F6", side: "#1D4ED8", dark: "#1E3A8A" },
  low:     { face: "#10B981", side: "#065F46", dark: "#064E3B" },
};

// Grid cell fill based on proximity to towers
function cellIntensity(col: number, row: number): number {
  let max = 0;
  for (const t of TOWERS) {
    const dist = Math.sqrt((col - t.col) ** 2 + (row - t.row) ** 2);
    const val = Math.max(0, 1 - dist / 4.5) * (t.h / 55);
    if (val > max) max = val;
  }
  return max;
}

export default function HeroIsometric() {
  const [kpis, setKpis] = useState<KPI[]>([
    { label: "Active Alerts",   value: "142", delta: "+18",  positive: false, unit: "" },
    { label: "Gauges Critical", value: "23",  delta: "+4",   positive: false, unit: "" },
    { label: "Districts",       value: "726", delta: "—",    positive: true,  unit: "" },
    { label: "AI Confidence",   value: "94.2",delta: "+0.6", positive: true,  unit: "%" },
    { label: "Voice Bots Live", value: "07",  delta: "+2",   positive: false, unit: "" },
  ]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick(t => t + 1);
      setKpis(prev => prev.map(k => {
        if (k.label === "Districts") return k;
        const base = parseFloat(k.value);
        let next: number;
        if (k.label === "AI Confidence") {
          next = Math.min(99.9, Math.max(85, base + (Math.random()-0.45)*0.8));
          return { ...k, value: next.toFixed(1), delta: `${next > base ? "+" : ""}${(next-base).toFixed(1)}` };
        }
        next = Math.max(2, Math.min(300, base + Math.floor((Math.random()-0.4)*6)));
        const d = next - base;
        return { ...k, value: String(Math.round(next)).padStart(k.value.startsWith("0") ? 2 : 1,"0"), delta: `${d>=0?"+":""}${d}`, positive: d<=0 };
      }));
    }, 2200);
    return () => clearInterval(id);
  }, []);

  // Wave animation offset
  const waveOffset = (tick * 2) % 360;

  return (
    <section className="relative border-b border-white/[0.07] bg-canvas overflow-hidden min-h-[82vh] flex flex-col justify-center">

      {/* ── Isometric map background ── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        <svg
          viewBox="0 0 900 520"
          className="absolute right-[-5%] top-[-5%] w-[65%] h-[110%] opacity-90"
          preserveAspectRatio="xMidYMid meet"
          style={{ overflow: "visible" }}
        >
          <defs>
            <filter id="grid-glow">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="tower-glow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Grid cells */}
          {Array.from({ length: COLS }, (_, col) =>
            Array.from({ length: ROWS }, (_, row) => {
              const intensity = cellIntensity(col, row);
              const blue = `rgba(86,204,242,${(0.04 + intensity * 0.12).toFixed(3)})`;
              const stroke = `rgba(86,204,242,${(0.1 + intensity * 0.15).toFixed(3)})`;
              return (
                <polygon
                  key={`${col}-${row}`}
                  points={cellPolygon(col, row)}
                  fill={blue}
                  stroke={stroke}
                  strokeWidth="0.5"
                />
              );
            })
          )}

          {/* Wave/flood overlay — animated bands */}
          {[0, 1, 2].map((wi) => {
            const baseY = 180 + wi * 55;
            const amp = 8 + wi * 4;
            const phase = (waveOffset + wi * 40) * (Math.PI / 180);
            const pts = Array.from({ length: 30 }, (_, i) => {
              const t = i / 29;
              const x = 50 + t * 800;
              const y = baseY + amp * Math.sin(phase + t * Math.PI * 3);
              return `${x},${y}`;
            });
            const colorMap = ["rgba(56,189,248,0.12)", "rgba(99,102,241,0.1)", "rgba(20,184,166,0.09)"];
            const strokeMap = ["rgba(56,189,248,0.4)", "rgba(99,102,241,0.35)", "rgba(20,184,166,0.3)"];
            return (
              <g key={wi}>
                <polyline points={pts.join(" ")} fill="none" stroke={strokeMap[wi]} strokeWidth="1.2" strokeLinecap="round" />
                <polygon
                  points={`50,${baseY + 30} ${pts.join(" ")} 850,${baseY + 30}`}
                  fill={colorMap[wi]}
                />
              </g>
            );
          })}

          {/* Towers */}
          {TOWERS.map((t, i) => {
            const c = COLORS[t.ck];
            const { top, right, left } = towerPath(t.col, t.row, t.h);
            return (
              <g key={i} filter="url(#tower-glow)">
                <polygon points={left}  fill={c.dark}  />
                <polygon points={right} fill={c.side}  />
                <polygon points={top}   fill={c.face} fillOpacity={0.92} />
                {/* Glow on top face */}
                <polygon points={top} fill={c.face} fillOpacity={0.25}
                  style={{ filter: `blur(3px)` }} />
              </g>
            );
          })}

          {/* Scan line effect */}
          <rect x="0" y="0" width="900" height="520"
            fill="url(#scanlines-hero)" opacity="0.04" />
        </svg>
      </div>

      {/* Ambient left glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 55% 65% at 20% 45%, rgba(86,204,242,0.07), transparent 60%)" }} />

      {/* ── Hero text ── */}
      <div className="relative z-10 px-8 md:px-16 lg:px-20 py-16 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent-cobalt/20 bg-accent-cobalt/6 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cobalt live-dot" />
          <span className="text-[10px] font-medium tracking-widest uppercase text-accent-cobalt/80">
            Live · {new Date().toLocaleDateString("en-GB", { day:"2-digit", month:"short", year:"numeric" })}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.16,1,0.3,1] }}
          className="font-display text-[clamp(2.8rem,7vw,6rem)] leading-[1.02] tracking-tight text-fg-primary"
        >
          India&apos;s Climate Risk
          <br />
          <em className="font-display italic text-fg-secondary">Intelligence Platform</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-5 text-fg-secondary text-lg leading-relaxed max-w-xl"
        >
          Monitoring 726 districts in real time — from 1972 historical baselines
          to 2100 projections at 30m resolution.
        </motion.p>

        {/* KPI row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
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
                    className="font-display text-[2.4rem] leading-none text-fg-primary tracking-tight tnum"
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
            <button className="h-10 px-5 rounded-full btn-secondary text-[13px]">View All Districts</button>
            <button className="h-10 px-5 rounded-full btn-primary text-[13px]">Deploy Model</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
