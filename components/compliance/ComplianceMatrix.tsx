"use client";

import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Micro, SectionHeader } from "../ui/Atoms";

interface ComplianceRow {
  metric: string;
  source: string;
  tcfd: boolean;
  csrd: boolean;
  brsr: boolean;
  rbi: boolean;
  detail: string;
}

const COMPLIANCE_DATA: ComplianceRow[] = [
  { metric: "Flood Risk Score (District)", source: "CWC + ISRO", tcfd: true, csrd: true, brsr: true, rbi: true, detail: "Composite flood risk index at 30m resolution, mapped to RCP scenarios" },
  { metric: "Physical Risk — Acute Events", source: "IMD + ECMWF", tcfd: true, csrd: true, brsr: true, rbi: false, detail: "Frequency and severity of extreme weather events per district" },
  { metric: "Physical Risk — Chronic Shifts", source: "CMIP6 + ERA5", tcfd: true, csrd: true, brsr: false, rbi: false, detail: "Long-term climate trend projections under multiple RCP pathways" },
  { metric: "Asset Exposure Mapping", source: "ISRO + OSM", tcfd: true, csrd: true, brsr: true, rbi: true, detail: "Infrastructure and population exposure within hazard zones" },
  { metric: "Climate Scenario Analysis", source: "CMIP6 Ensemble", tcfd: true, csrd: true, brsr: false, rbi: true, detail: "Multi-scenario projections (2030/2050/2100) under RCP 2.6/4.5/8.5" },
  { metric: "Supply Chain Disruption Risk", source: "Multi-source", tcfd: true, csrd: true, brsr: true, rbi: false, detail: "Cascading flood/drought impact on transport and logistics networks" },
  { metric: "Water Stress Index", source: "ERA5 + GRACE", tcfd: false, csrd: true, brsr: true, rbi: false, detail: "Groundwater and surface water availability projections per basin" },
  { metric: "Soil Moisture Anomaly", source: "ERA5 + ISRO", tcfd: false, csrd: true, brsr: true, rbi: false, detail: "Real-time and projected soil moisture departures from baseline" },
  { metric: "Heat Stress — Labour Impact", source: "IMD + WBGT", tcfd: false, csrd: true, brsr: true, rbi: false, detail: "Wet-bulb globe temperature and outdoor work capacity projections" },
  { metric: "Reservoir Depletion Tracking", source: "CWC + ISRO", tcfd: false, csrd: false, brsr: true, rbi: true, detail: "Real-time fill levels for 130+ major and 250+ medium reservoirs" },
  { metric: "Crop Failure Probability", source: "NDVI + SPI", tcfd: false, csrd: false, brsr: true, rbi: true, detail: "Agricultural exposure scoring fusing vegetation and rainfall indices" },
  { metric: "Portfolio Climate VaR", source: "FloodGuard AI", tcfd: true, csrd: false, brsr: false, rbi: true, detail: "Climate-adjusted value-at-risk for financial portfolio stress testing" },
];

const frameworks = [
  { key: "tcfd", label: "TCFD", full: "Task Force on Climate-Related Financial Disclosures" },
  { key: "csrd", label: "CSRD", full: "Corporate Sustainability Reporting Directive (EU)" },
  { key: "brsr", label: "BRSR", full: "Business Responsibility & Sustainability Reporting (India)" },
  { key: "rbi", label: "RBI", full: "Reserve Bank of India Climate Risk Framework" },
] as const;

export default function ComplianceMatrix() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const Check = () => (
    <div className="w-5 h-5 rounded-full bg-data-green/12 border border-data-green/30 flex items-center justify-center">
      <svg viewBox="0 0 12 12" className="w-3 h-3 text-data-green" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 6l3 3 5-5" />
      </svg>
    </div>
  );

  const Cross = () => (
    <div className="w-5 h-5 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center">
      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-fg-disabled" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 3l6 6M9 3l-6 6" />
      </svg>
    </div>
  );

  return (
    <section
      id="compliance"
      ref={sectionRef}
      className="px-6 py-20 md:px-8 lg:px-12 bg-canvas"
    >
      <SectionHeader
        eyebrow="Feature 04 / Regulatory Mapping"
        title="Compliance Matrix"
        subtitle="Automatic mapping of FloodGuard's telemetry outputs to global and Indian regulatory compliance frameworks."
      />

      {/* Framework legend */}
      <div className="flex items-center gap-4 mb-8 flex-wrap">
        {frameworks.map((fw) => (
          <div key={fw.key} className="flex items-center gap-2.5 px-3 py-2 rounded-xl border border-white/[0.07] bg-surface-1/50">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold"
              style={{ background: "linear-gradient(135deg, rgba(0,200,255,0.15), rgba(155,121,255,0.1))", color: "#00C8FF", border: "1px solid rgba(0,200,255,0.2)" }}
            >
              {fw.label}
            </div>
            <span className="text-[11px] text-fg-muted max-w-[180px] leading-tight">
              {fw.full}
            </span>
          </div>
        ))}
      </div>

      {/* Matrix table */}
      <div className="panel-glow bg-surface-1 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[1fr_120px_80px_80px_80px_80px] gap-x-4 px-6 py-3.5 border-b border-white/[0.07] bg-canvas/60">
          <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-fg-muted">
            Metric / Data Output
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-fg-muted">
            Source
          </div>
          {frameworks.map((fw) => (
            <div key={fw.key} className="text-[10px] font-semibold uppercase tracking-[0.12em] text-fg-muted text-center">
              {fw.label}
            </div>
          ))}
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/[0.04]">
          {COMPLIANCE_DATA.map((row, i) => (
            <motion.div
              key={i}
              initial={isVisible ? { opacity: 0, x: -12 } : false}
              animate={isVisible ? { opacity: 1, x: 0 } : false}
              transition={{ duration: 0.3, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHoveredRow(i)}
              onMouseLeave={() => setHoveredRow(null)}
              className={`grid grid-cols-[1fr_120px_80px_80px_80px_80px] gap-x-4 px-6 py-3.5 items-center transition-colors duration-150 cursor-default ${
                hoveredRow === i ? "bg-white/[0.03]" : i % 2 ? "bg-white/[0.01]" : ""
              }`}
            >
              <div>
                <div className="text-[13px] text-fg-primary font-medium">{row.metric}</div>
                {hoveredRow === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="text-[11px] text-fg-muted mt-1 leading-relaxed"
                  >
                    {row.detail}
                  </motion.div>
                )}
              </div>
              <div className="text-[11px] font-mono text-fg-secondary">{row.source}</div>
              <div className="flex justify-center">{row.tcfd ? <Check /> : <Cross />}</div>
              <div className="flex justify-center">{row.csrd ? <Check /> : <Cross />}</div>
              <div className="flex justify-center">{row.brsr ? <Check /> : <Cross />}</div>
              <div className="flex justify-center">{row.rbi ? <Check /> : <Cross />}</div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-white/[0.07] bg-canvas/60">
          <div className="text-[10px] font-mono text-fg-muted">
            {COMPLIANCE_DATA.length} metrics · 4 frameworks · Auto-generated TCFD reports
          </div>
          <button className="text-[11px] text-accent-cobalt hover:text-fg-primary font-medium transition-colors duration-150">
            Export Report ›
          </button>
        </div>
      </div>
    </section>
  );
}
