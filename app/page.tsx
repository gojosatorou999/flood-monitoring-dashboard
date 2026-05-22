"use client";

import { useState, useEffect, useCallback } from "react";
import TopBar from "@/components/TopBar";
import StatusBar from "@/components/StatusBar";
import KPIStrip from "@/components/dashboard/KPIStrip"; // v1 — rollback available
import HeroIsometric from "@/components/dashboard/HeroIsometric"; // v2 — current
import TelemetryTable from "@/components/dashboard/TelemetryTable";
import type { DistrictReading } from "@/components/dashboard/TelemetryTable";
import VoiceBotPanel from "@/components/dashboard/VoiceBotPanel";
import MapPanel from "@/components/dashboard/MapPanel";
import AlertsFeed from "@/components/dashboard/AlertsFeed";
import RiskMatrix from "@/components/risk-matrix/RiskMatrix";
import ClimateStripes from "@/components/climate/ClimateStripes";
import PipelineSection from "@/components/pipeline/PipelineSection";
import ComplianceMatrix from "@/components/compliance/ComplianceMatrix";

export default function Home() {
  const [clock, setClock] = useState("00:00:00");
  const [criticalDistrict, setCriticalDistrict] = useState<DistrictReading | null>(null);
  const [ingestRate, setIngestRate] = useState(14.2);

  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date();
      setClock(d.toUTCString().slice(17, 25));
      setIngestRate((prev) => Math.max(10, Math.min(22, prev + (Math.random() - 0.5) * 1.2)));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const handleCriticalAlert = useCallback((district: DistrictReading | null) => {
    setCriticalDistrict(district);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <TopBar />
      
      {/* Section 1: Live Pulse Dashboard */}
      <section id="dashboard">
        <KPIStrip />

        {/* 60/40 main grid */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6 p-6 min-h-0">
          {/* LEFT 60% */}
          <div className="flex flex-col gap-6 min-w-0 min-h-0">
            <TelemetryTable onCriticalAlert={handleCriticalAlert} />
            <MapPanel />
          </div>
          {/* RIGHT 40% — bento stack */}
          <div className="flex flex-col gap-6 min-w-0">
            <VoiceBotPanel criticalDistrict={criticalDistrict} />
            <AlertsFeed />
          </div>
        </main>
      </section>

      {/* Section 1.5: India Disaster Record — Climate Stripes */}
      <ClimateStripes />

      {/* Section 2: Strategic Risk Matrix */}
      <RiskMatrix />

      {/* Section 3: Scientific Ingestion Pipeline */}
      <PipelineSection />

      {/* Section 4: Regulatory Compliance Matrix */}
      <ComplianceMatrix />

      {/* Footer CTA */}
      <section className="relative px-6 py-24 md:px-8 lg:px-12 aurora-bg border-t border-white/[0.07] overflow-hidden">
        {/* Decorative glow orbs */}
        <div
          className="absolute -top-32 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,200,255,0.08), transparent 70%)" }}
        />
        <div
          className="absolute -bottom-20 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(155,121,255,0.08), transparent 70%)" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-cobalt/25 bg-accent-cobalt/8 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cobalt live-dot" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-cobalt">
              Launching on World Environment Day — June 5
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.06] tracking-tight mb-6">
            See Risk Before
            <br />
            <em className="gradient-text italic">It Becomes Loss</em>
          </h2>

          <p className="text-fg-secondary text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            FloodGuard delivers climate risk intelligence for India&apos;s 726 districts —
            from 1972 baselines to 2100 projections at 30m resolution.
            Trusted by government, insurance, and infrastructure leaders.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button className="h-12 px-8 rounded-full btn-primary text-[14px]">
              Join the Waitlist
            </button>
            <button className="h-12 px-8 rounded-full btn-secondary text-[14px]">
              Book a Demo
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 flex-wrap text-[11px] font-mono">
            {["726 districts", "38+ parameters", "30m resolution", "91% accuracy", "200ms API"].map((stat, i, arr) => (
              <span key={stat} className="flex items-center gap-6">
                <span className="text-fg-secondary">{stat}</span>
                {i < arr.length - 1 && <span className="text-fg-disabled hidden sm:inline">·</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      <StatusBar
        clock={clock}
        ingestRate={Math.round(ingestRate * 10) / 10}
        activeAlerts={criticalDistrict ? 142 : 84}
      />
    </div>
  );
}
