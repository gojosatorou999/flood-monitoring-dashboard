"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Micro, Sev } from "../ui/Atoms";

export interface DistrictReading {
  id: string;
  district: string;
  state: string;
  river: string;
  gaugeLevel: number;
  dangerLevel: number;
  severity: string;
  trend: string;
  confidence: number;
  type: "RIVER" | "COAST";
  isCritical: boolean;
}

const INITIAL_DISTRICTS: DistrictReading[] = [
  { id: "D001", district: "Dhemaji", state: "Assam", river: "Brahmaputra", gaugeLevel: 43.2, dangerLevel: 42.5, severity: "EXTREME", trend: "+0.8m/6h", confidence: 96, type: "RIVER", isCritical: true },
  { id: "D002", district: "Morigaon", state: "Assam", river: "Brahmaputra", gaugeLevel: 42.8, dangerLevel: 42.5, severity: "EXTREME", trend: "+0.5m/6h", confidence: 94, type: "RIVER", isCritical: true },
  { id: "D003", district: "Patna", state: "Bihar", river: "Ganga", gaugeLevel: 41.6, dangerLevel: 42.5, severity: "HIGH", trend: "+0.3m/6h", confidence: 91, type: "RIVER", isCritical: false },
  { id: "D004", district: "Darbhanga", state: "Bihar", river: "Kamla Balan", gaugeLevel: 40.2, dangerLevel: 42.5, severity: "HIGH", trend: "+0.6m/6h", confidence: 88, type: "RIVER", isCritical: false },
  { id: "D005", district: "Gorakhpur", state: "UP", river: "Rapti", gaugeLevel: 38.9, dangerLevel: 42.5, severity: "MOD", trend: "+0.2m/6h", confidence: 85, type: "RIVER", isCritical: false },
  { id: "D006", district: "Ernakulam", state: "Kerala", river: "Periyar", gaugeLevel: 37.4, dangerLevel: 42.5, severity: "MOD", trend: "+0.1m/6h", confidence: 82, type: "RIVER", isCritical: false },
  { id: "D007", district: "Kendrapara", state: "Odisha", river: "Mahanadi", gaugeLevel: 39.8, dangerLevel: 42.5, severity: "MOD", trend: "+0.4m/6h", confidence: 87, type: "RIVER", isCritical: false },
  { id: "D008", district: "Mumbai Suburban", state: "Maharashtra", river: "Mithi", gaugeLevel: 36.1, dangerLevel: 42.5, severity: "WATCH", trend: "-0.1m/6h", confidence: 79, type: "RIVER", isCritical: false },
  { id: "D009", district: "Puri", state: "Odisha", river: "Coastal Bay", gaugeLevel: 35.2, dangerLevel: 42.5, severity: "WATCH", trend: "+0.1m/6h", confidence: 76, type: "COAST", isCritical: false },
  { id: "D010", district: "Sundarbans", state: "West Bengal", river: "Coastal Bay", gaugeLevel: 34.8, dangerLevel: 42.5, severity: "LOW", trend: "—", confidence: 72, type: "COAST", isCritical: false },
  { id: "D011", district: "Dibrugarh", state: "Assam", river: "Brahmaputra", gaugeLevel: 41.9, dangerLevel: 42.5, severity: "HIGH", trend: "+0.7m/6h", confidence: 93, type: "RIVER", isCritical: false },
  { id: "D012", district: "Karimganj", state: "Assam", river: "Kushiyara", gaugeLevel: 40.5, dangerLevel: 42.5, severity: "HIGH", trend: "+0.4m/6h", confidence: 89, type: "RIVER", isCritical: false },
];

interface TelemetryTableProps {
  onCriticalAlert: (district: DistrictReading | null) => void;
}

export default function TelemetryTable({ onCriticalAlert }: TelemetryTableProps) {
  const [districts, setDistricts] = useState<DistrictReading[]>(INITIAL_DISTRICTS);
  const [activeRow, setActiveRow] = useState("D001");
  const [filter, setFilter] = useState<"ALL" | "RIVER" | "COAST">("ALL");

  const updateTelemetry = useCallback(() => {
    setDistricts((prev) =>
      prev.map((d) => {
        const fluctuation = (Math.random() - 0.42) * 1.2;
        const newGauge = Math.max(30, Math.min(48, d.gaugeLevel + fluctuation));
        const newCritical = newGauge > d.dangerLevel;
        const newSeverity =
          newGauge > 44 ? "EXTREME" :
          newGauge > 42.5 ? "EXTREME" :
          newGauge > 40 ? "HIGH" :
          newGauge > 37 ? "MOD" :
          newGauge > 35 ? "WATCH" : "LOW";
        const delta = newGauge - d.gaugeLevel;
        const newTrend = delta === 0 ? "—" : `${delta > 0 ? "+" : ""}${delta.toFixed(1)}m/6h`;
        const newConf = Math.max(50, Math.min(99, d.confidence + Math.floor((Math.random() - 0.5) * 4)));
        return {
          ...d,
          gaugeLevel: Math.round(newGauge * 10) / 10,
          severity: newSeverity,
          trend: newTrend,
          confidence: newConf,
          isCritical: newCritical,
        };
      })
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(updateTelemetry, 2000);
    return () => clearInterval(interval);
  }, [updateTelemetry]);

  useEffect(() => {
    const criticalDistrict = districts.find((d) => d.isCritical);
    onCriticalAlert(criticalDistrict ?? null);
  }, [districts, onCriticalAlert]);

  const filtered = filter === "ALL" ? districts : districts.filter((d) => d.type === filter);

  return (
    <section className="panel-glow bg-surface-1 rounded-2xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07]">
        <div className="flex items-center gap-3">
          <span className="text-[13px] font-semibold text-fg-primary">Live Telemetry</span>
          <span className="text-[11px] text-fg-muted">· {districts.length} stations · CWC + IMD + ISRO</span>
        </div>
        <div className="flex items-center gap-2">
          {(["ALL", "RIVER", "COAST"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.1em] border transition-all duration-150 ${
                filter === f
                  ? "border-accent-cobalt/40 bg-accent-cobalt/15 text-accent-cobalt"
                  : "border-white/[0.08] text-fg-muted hover:text-fg-secondary hover:border-white/15"
              }`}
            >
              {f}
            </button>
          ))}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/[0.08] text-[10px] text-fg-muted">
            <span className="w-1 h-1 rounded-full bg-data-green live-dot" />
            <span>2s</span>
          </div>
        </div>
      </div>

      {/* Column heads */}
      <div className="grid grid-cols-[60px_130px_80px_120px_90px_90px_90px_100px_80px] gap-x-3 px-6 py-2.5 border-b border-white/[0.05] text-[10px] font-semibold uppercase tracking-[0.12em] text-fg-muted bg-canvas/50">
        <div>ID</div>
        <div>District</div>
        <div>State</div>
        <div>River/Coast</div>
        <div className="text-right">CWC Gauge</div>
        <div className="text-right">Danger Lv</div>
        <div>Severity</div>
        <div className="text-right">Trend</div>
        <div className="text-right">Conf %</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-white/[0.04] max-h-[420px] overflow-y-auto">
        <AnimatePresence>
          {filtered.map((d, i) => {
            const isActive = activeRow === d.id;
            return (
              <motion.button
                key={d.id}
                onClick={() => setActiveRow(d.id)}
                layout
                className={`w-full text-left grid grid-cols-[60px_130px_80px_120px_90px_90px_90px_100px_80px] gap-x-3 px-6 py-3 items-center text-[12px] transition-colors duration-150 ${
                  d.isCritical
                    ? "critical-flash"
                    : isActive
                    ? "bg-accent-cobalt/8"
                    : i % 2
                    ? "bg-white/[0.01]"
                    : "bg-transparent"
                } hover:bg-surface-hover`}
              >
                <div className="flex items-center gap-2">
                  {isActive && (
                    <span className="w-0.5 h-4 -ml-3 rounded-full bg-accent-cobalt" />
                  )}
                  <span className="font-mono text-fg-muted">{d.id}</span>
                </div>
                <div className="font-semibold text-fg-primary tracking-tight truncate">
                  {d.district}
                </div>
                <div className="font-mono text-fg-secondary text-[11px] truncate">{d.state}</div>
                <div className="font-mono text-fg-secondary text-[11px] truncate">{d.river}</div>
                <div className="text-right font-mono tnum text-fg-primary font-semibold">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={d.gaugeLevel}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.15 }}
                      className={d.isCritical ? "text-data-red" : ""}
                    >
                      {d.gaugeLevel.toFixed(1)}
                      <span className="text-[10px] text-fg-muted ml-0.5">m</span>
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="text-right font-mono tnum text-fg-secondary">
                  {d.dangerLevel.toFixed(1)}
                  <span className="text-[10px] text-fg-muted ml-0.5">m</span>
                </div>
                <div>
                  <Sev level={d.severity} />
                </div>
                <div
                  className={`text-right font-mono tnum text-[11px] ${
                    d.trend.startsWith("+")
                      ? "text-data-red"
                      : d.trend.startsWith("-")
                      ? "text-data-green"
                      : "text-fg-muted"
                  }`}
                >
                  {d.trend}
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <div className="w-8 h-1 bg-white/[0.08] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent-cobalt transition-all duration-300"
                        style={{ width: `${d.confidence}%`, opacity: 0.7 }}
                      />
                    </div>
                    <span className="font-mono tnum text-fg-primary text-[11px] w-7 text-right">
                      {d.confidence}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-2.5 border-t border-white/[0.07] text-[10px] font-mono text-fg-muted bg-canvas/50">
        <div>
          {filtered.length} of {districts.length} stations · CWC/IMD/ISRO ensemble · 2s refresh
        </div>
        <div className="flex items-center gap-4">
          <span>
            Selected: <span className="text-fg-secondary">{activeRow}</span>
          </span>
          <span className="text-accent-cobalt hover:text-fg-primary cursor-pointer transition-colors duration-150">
            Open district editor ›
          </span>
        </div>
      </div>
    </section>
  );
}
