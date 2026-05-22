"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Micro, Hairline, SectionHeader } from "../ui/Atoms";

type Timeline = "Baseline" | "2030" | "2050" | "2100";

interface ScenarioData {
  flood: { depth: string; districts: number; pop: string; returnPeriod: string; severity: number };
  drought: { spiIndex: string; districts: number; pop: string; soilMoisture: string; severity: number };
  heatwave: { wetBulb: string; districts: number; pop: string; uhiDelta: string; severity: number };
}

const SCENARIOS: Record<Timeline, ScenarioData> = {
  Baseline: {
    flood: { depth: "1.8m", districts: 312, pop: "48M", returnPeriod: "25yr", severity: 45 },
    drought: { spiIndex: "-1.2", districts: 189, pop: "32M", soilMoisture: "28%", severity: 35 },
    heatwave: { wetBulb: "29°C", districts: 156, pop: "85M", uhiDelta: "+2.1°C", severity: 40 },
  },
  "2030": {
    flood: { depth: "2.4m", districts: 389, pop: "62M", returnPeriod: "15yr", severity: 58 },
    drought: { spiIndex: "-1.8", districts: 248, pop: "45M", soilMoisture: "22%", severity: 52 },
    heatwave: { wetBulb: "31°C", districts: 234, pop: "120M", uhiDelta: "+3.2°C", severity: 55 },
  },
  "2050": {
    flood: { depth: "3.1m", districts: 456, pop: "84M", returnPeriod: "10yr", severity: 72 },
    drought: { spiIndex: "-2.4", districts: 342, pop: "68M", soilMoisture: "16%", severity: 68 },
    heatwave: { wetBulb: "33°C", districts: 398, pop: "210M", uhiDelta: "+4.8°C", severity: 75 },
  },
  "2100": {
    flood: { depth: "4.6m", districts: 548, pop: "142M", returnPeriod: "5yr", severity: 92 },
    drought: { spiIndex: "-3.1", districts: 493, pop: "105M", soilMoisture: "9%", severity: 88 },
    heatwave: { wetBulb: "36°C", districts: 512, pop: "380M", uhiDelta: "+7.2°C", severity: 95 },
  },
};

const TIMELINES: Timeline[] = ["Baseline", "2030", "2050", "2100"];

export default function RiskMatrix() {
  const [timeline, setTimeline] = useState<Timeline>("Baseline");
  const data = SCENARIOS[timeline];

  const hazards = [
    {
      key: "flood",
      title: "Flood Risk",
      subtitle: "Riverine / Pluvial",
      icon: "🌊",
      accentHex: "#00C8FF",
      metrics: [
        { label: "Hazard Depth", value: data.flood.depth },
        { label: "Districts At Risk", value: String(data.flood.districts) },
        { label: "Population Exposed", value: data.flood.pop },
        { label: "Return Period", value: data.flood.returnPeriod },
      ],
      severity: data.flood.severity,
    },
    {
      key: "drought",
      title: "Drought Risk",
      subtitle: "Soil Moisture / SPI",
      icon: "☀️",
      accentHex: "#FF8040",
      metrics: [
        { label: "SPI Index", value: data.drought.spiIndex },
        { label: "Districts At Risk", value: String(data.drought.districts) },
        { label: "Population Exposed", value: data.drought.pop },
        { label: "Soil Moisture", value: data.drought.soilMoisture },
      ],
      severity: data.drought.severity,
    },
    {
      key: "heatwave",
      title: "Heatwave Risk",
      subtitle: "Wet-Bulb / UHI",
      icon: "🔥",
      accentHex: "#FF3D5A",
      metrics: [
        { label: "Wet-Bulb Temp", value: data.heatwave.wetBulb },
        { label: "Districts At Risk", value: String(data.heatwave.districts) },
        { label: "Population Exposed", value: data.heatwave.pop },
        { label: "UHI Delta", value: data.heatwave.uhiDelta },
      ],
      severity: data.heatwave.severity,
    },
  ];

  return (
    <section id="risk-matrix" className="px-6 py-20 md:px-8 lg:px-12 bg-canvas-2">
      <SectionHeader
        eyebrow="Feature 02 / Climate Scenario Modeling"
        title="Strategic Risk Matrix"
        subtitle="Interactive hazard projections across three core climate vectors for India's 726 districts under RCP 8.5."
      />

      {/* Timeline toggle — pill group */}
      <div className="flex items-center gap-3 mb-10 flex-wrap">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-muted mr-2">
          Scenario
        </span>
        <div className="flex items-center gap-1 p-1 rounded-xl border border-white/[0.08] bg-canvas/60 backdrop-blur-sm">
          {TIMELINES.map((t) => (
            <button
              key={t}
              onClick={() => setTimeline(t)}
              className={`relative px-4 py-1.5 rounded-lg text-[12px] font-semibold transition-colors duration-150 ${
                timeline === t ? "text-white" : "text-fg-muted hover:text-fg-secondary"
              }`}
            >
              {timeline === t && (
                <motion.div
                  layoutId="timeline-indicator"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: "linear-gradient(135deg, #00C8FF22, #9B79FF22)", border: "1px solid rgba(0,200,255,0.25)" }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className="relative z-10">{t}</span>
            </button>
          ))}
        </div>
        <div className="text-[10px] font-mono text-fg-muted ml-2">
          RCP 8.5 · 30m resolution · CMIP6
        </div>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <AnimatePresence mode="wait">
          {hazards.map((h) => (
            <motion.div
              key={`${h.key}-${timeline}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="card-glow bg-surface-1 rounded-2xl p-6 hover:bg-surface-2 group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="text-2xl mb-2">{h.icon}</div>
                  <h3 className="text-base font-semibold text-fg-primary tracking-tight">
                    {h.title}
                  </h3>
                  <div className="text-[11px] text-fg-muted mt-0.5">{h.subtitle}</div>
                </div>
                <div
                  className="text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border"
                  style={{
                    color: h.accentHex,
                    borderColor: `${h.accentHex}40`,
                    backgroundColor: `${h.accentHex}12`,
                  }}
                >
                  {h.severity > 80 ? "EXTREME" : h.severity > 60 ? "HIGH" : h.severity > 40 ? "MOD" : "LOW"}
                </div>
              </div>

              {/* Severity gauge */}
              <div className="mb-5">
                <div className="flex items-center justify-between mb-1.5">
                  <Micro>Severity Index</Micro>
                  <span className="text-[12px] font-mono tnum text-fg-primary">{h.severity}/100</span>
                </div>
                <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${h.accentHex}99, ${h.accentHex})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${h.severity}%` }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>

              <Hairline className="mb-4" />

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                {h.metrics.map((m) => (
                  <div key={m.label}>
                    <Micro>{m.label}</Micro>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={m.value}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-1 text-xl font-bold tnum text-fg-primary tracking-tight"
                      >
                        {m.value}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              <Hairline className="mt-5 mb-4" />

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-fg-muted">
                  {timeline === "Baseline" ? "1972–2025 observed" : `Projected · ${timeline}`}
                </span>
                <button
                  className="text-[11px] font-medium transition-colors duration-150 hover:opacity-80"
                  style={{ color: h.accentHex }}
                >
                  Explore ›
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
