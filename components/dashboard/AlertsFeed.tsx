"use client";

import { Sev } from "../ui/Atoms";

const ALERTS = [
  { t: "00:12", sev: "EXTREME", area: "Dhemaji, Assam", msg: "CWC Gauge breach — Brahmaputra at 43.2m, above 42.5m danger level", src: "CWC" },
  { t: "00:34", sev: "EXTREME", area: "Morigaon, Assam", msg: "Voice bot deployed — 2,847 IVR calls dispatched to flood zone", src: "AI-OPS" },
  { t: "01:18", sev: "HIGH", area: "Patna, Bihar", msg: "Ganga approaching danger level — 41.6m, trending +0.3m/6h", src: "CWC" },
  { t: "02:04", sev: "HIGH", area: "Dibrugarh, Assam", msg: "Brahmaputra gauge climbing rapidly, +0.7m/6h sustained trend", src: "IMD" },
  { t: "03:22", sev: "MOD", area: "Gorakhpur, UP", msg: "Rapti river above warning level, satellite SAR confirms inundation spreading", src: "ISRO" },
  { t: "04:11", sev: "MOD", area: "Kendrapara, Odisha", msg: "Mahanadi delta — compound flood risk from rainfall + tidal surge", src: "ECMWF" },
  { t: "05:45", sev: "WATCH", area: "Puri, Odisha", msg: "Bay of Bengal cyclonic circulation forming — 72hr track forecast initiated", src: "IMD" },
  { t: "06:30", sev: "LOW", area: "Sundarbans, WB", msg: "Tidal monitoring normal — no abnormal surge detected in past 12h cycle", src: "CWC" },
];

export default function AlertsFeed() {
  return (
    <section className="card-glow bg-surface-1 rounded-2xl p-6 flex flex-col">
      <header className="flex items-start justify-between mb-5">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-cobalt">
            Real-time / 24h
          </span>
          <h2 className="mt-1.5 text-base font-semibold tracking-tight text-fg-primary">
            Operational Alerts
          </h2>
        </div>
        <button className="text-[11px] text-fg-muted hover:text-fg-primary transition-colors duration-150">
          View all ({ALERTS.length})
        </button>
      </header>

      <div className="space-y-0.5 max-h-[360px] overflow-y-auto -mx-1">
        {ALERTS.map((a, i) => (
          <div
            key={i}
            className="flex gap-3 px-2 py-2.5 rounded-xl hover:bg-white/[0.03] transition-colors duration-150"
          >
            <div className="font-mono text-[10px] tnum text-fg-muted pt-0.5 w-10 shrink-0">
              {a.t}
            </div>
            <div className="pt-0.5 shrink-0">
              <Sev level={a.sev} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] text-fg-primary leading-snug">{a.msg}</div>
              <div className="mt-1 flex items-center gap-2 text-[10px] font-mono text-fg-muted">
                <span>{a.area}</span>
                <span className="opacity-30">·</span>
                <span className="text-accent-cobalt/70">{a.src}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
