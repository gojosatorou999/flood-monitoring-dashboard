"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Micro, Hairline } from "../ui/Atoms";
import type { DistrictReading } from "./TelemetryTable";

interface VoiceBotPanelProps {
  criticalDistrict: DistrictReading | null;
}

export default function VoiceBotPanel({ criticalDistrict }: VoiceBotPanelProps) {
  const isDeployed = !!criticalDistrict;

  return (
    <section className="card-glow bg-surface-1 rounded-2xl p-6 hover:bg-surface-2">
      <header className="flex items-start justify-between mb-5">
        <div>
          <Micro className="text-accent-cobalt">AI Alert System</Micro>
          <h2 className="mt-1.5 text-base font-semibold tracking-tight text-fg-primary">
            Voice Bot Control Panel
          </h2>
        </div>
        <AnimatePresence mode="wait">
          {isDeployed ? (
            <motion.div
              key="deployed"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-data-red/40 bg-data-red/12"
            >
              <span className="w-2 h-2 rounded-full bg-data-red beacon-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-data-red">
                Deployed
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="standby"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-data-green/30 bg-data-green/8"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-data-green"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-data-green">
                Standby
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Threshold indicator */}
      <div className="mb-4 p-4 rounded-xl border border-white/[0.07] bg-canvas/60">
        <div className="flex items-center justify-between mb-2">
          <Micro>Trigger Threshold</Micro>
          <span className="text-[11px] font-mono text-fg-secondary tnum">
            CWC Gauge &gt; 42.5m
          </span>
        </div>
        <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: isDeployed
                ? "linear-gradient(90deg, #FF3D5A, #FF8040)"
                : "linear-gradient(90deg, #00E87A, #00C8FF)",
            }}
            animate={{
              width: criticalDistrict
                ? `${Math.min(100, (criticalDistrict.gaugeLevel / 48) * 100)}%`
                : "65%",
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
        <div className="flex justify-between mt-1.5 text-[10px] font-mono text-fg-muted tnum">
          <span>30m</span>
          <span className="text-data-orange">42.5m ⚠</span>
          <span>48m</span>
        </div>
      </div>

      <Hairline className="mb-4" />

      <AnimatePresence mode="wait">
        {isDeployed && criticalDistrict ? (
          <motion.div
            key="alert-details"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="p-4 rounded-xl border border-data-red/25 bg-data-red/[0.07] mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-data-red beacon-pulse" />
                <span className="text-[11px] font-bold text-data-red uppercase tracking-wider">
                  Voice Bot Deployed
                </span>
              </div>
              <div className="text-[12px] text-fg-primary">
                Critical breach at{" "}
                <span className="font-mono font-bold text-data-red">
                  {criticalDistrict.district}, {criticalDistrict.state}
                </span>
              </div>
              <div className="text-[11px] text-fg-secondary mt-1">
                Gauge{" "}
                <span className="font-mono text-data-red font-bold">
                  {criticalDistrict.gaugeLevel.toFixed(1)}m
                </span>{" "}
                exceeds danger level of {criticalDistrict.dangerLevel}m
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "IVR Calls", value: "2,847", sub: "Dispatching", color: "text-data-green" },
                { label: "Coverage", value: "1.2M", sub: "Population", color: "text-fg-muted" },
                { label: "Response", value: "72%", sub: "Pickup rate", color: "text-data-orange" },
              ].map((stat) => (
                <div key={stat.label} className="border border-white/[0.07] rounded-xl p-3 bg-canvas/40">
                  <Micro>{stat.label}</Micro>
                  <div className={`mt-1 font-mono tnum text-fg-primary text-lg font-bold`}>
                    {stat.value}
                  </div>
                  <div className={`text-[10px] font-mono tnum mt-0.5 ${stat.color}`}>
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="standby-details"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="border border-white/[0.07] rounded-xl p-3 bg-canvas/40">
                <Micro>Last Deployment</Micro>
                <div className="mt-1 font-mono tnum text-fg-primary text-sm font-semibold">
                  18 May · 14:32 IST
                </div>
                <div className="text-[10px] font-mono text-fg-muted mt-0.5">
                  Dhemaji, Assam
                </div>
              </div>
              <div className="border border-white/[0.07] rounded-xl p-3 bg-canvas/40">
                <Micro>Bots Ready</Micro>
                <div className="mt-1 font-mono tnum text-data-green text-lg font-bold">
                  12
                </div>
                <div className="text-[10px] font-mono text-data-green tnum mt-0.5">
                  All channels clear
                </div>
              </div>
            </div>
            <div className="text-[12px] text-fg-secondary leading-relaxed">
              Monitoring <span className="text-fg-primary font-mono">480+</span> CWC gauges.
              Auto-deploys when any gauge exceeds{" "}
              <span className="text-data-orange font-mono">42.5m</span>.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Hairline className="mt-5 mb-4" />

      <div className="flex items-center justify-between">
        <div>
          <div className="text-[12px] text-fg-primary font-medium">Manual Override</div>
          <div className="text-[11px] text-fg-muted mt-0.5">Force deploy or recall</div>
        </div>
        <button
          className={`rounded-xl py-2 px-5 text-[12px] font-semibold transition-all duration-200 ${
            isDeployed
              ? "bg-data-red/20 border border-data-red/40 text-data-red hover:bg-data-red/30"
              : "btn-gradient text-white"
          }`}
        >
          {isDeployed ? "Recall Bots" : "Force Deploy"}
        </button>
      </div>
    </section>
  );
}
