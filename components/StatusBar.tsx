"use client";

import { motion } from "framer-motion";

interface StatusBarProps {
  clock: string;
  ingestRate: number;
  activeAlerts: number;
}

export default function StatusBar({ clock, ingestRate, activeAlerts }: StatusBarProps) {
  return (
    <footer className="flex items-center justify-between h-9 px-6 border-t border-white/[0.07] bg-canvas/90 backdrop-blur-sm shrink-0 text-[10px] font-mono text-fg-muted">
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-2">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-data-green"
            animate={{ opacity: [1, 0.45, 1], scale: [1, 0.85, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="text-fg-secondary">Telemetry OK</span>
        </span>
        <span className="hidden sm:inline">
          <span className="text-fg-disabled mr-1">INGEST</span>
          {ingestRate.toLocaleString()}k msg/s
        </span>
        <span className="hidden md:inline">
          <span className="text-fg-disabled mr-1">LAG</span>02ms
        </span>
        <span className="hidden lg:inline">
          <span className="text-fg-disabled mr-1">CLUSTER</span>ap-south-1 / 16 nodes
        </span>
        <span className="hidden xl:inline">
          <span className="text-fg-disabled mr-1">ALERTS</span>
          <span className="text-data-orange">{activeAlerts}</span>
        </span>
      </div>
      <div className="flex items-center gap-5">
        <span className="hidden md:inline text-fg-disabled">ops@floodguard.in</span>
        <span>
          <span className="text-fg-disabled mr-1">UTC</span>{clock}
        </span>
      </div>
    </footer>
  );
}
