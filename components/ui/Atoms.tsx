"use client";

import { motion } from "framer-motion";

/* ─────── Shared micro-components ─────── */

export function Micro({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`label-caps ${className}`}>
      {children}
    </span>
  );
}

export function Hairline({ className = "" }: { className?: string }) {
  return <div className={`h-px w-full bg-white/[0.06] ${className}`} />;
}

export function Dot({
  color = "#2ECC8A",
  size = 6,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <span
      className="inline-block rounded-full"
      style={{ background: color, width: size, height: size }}
    />
  );
}

export function Sev({ level }: { level: string }) {
  const map: Record<string, { bg: string; txt: string; border: string; color: string }> = {
    EXTREME: { bg: "bg-data-red/12",    txt: "text-data-red",    border: "border-data-red/30",    color: "#F87171" },
    HIGH:    { bg: "bg-data-orange/12", txt: "text-data-orange", border: "border-data-orange/30", color: "#FB923C" },
    MOD:     { bg: "bg-data-yellow/12", txt: "text-data-yellow", border: "border-data-yellow/30", color: "#FCD34D" },
    LOW:     { bg: "bg-data-green/10",  txt: "text-data-green",  border: "border-data-green/25",  color: "#2ECC8A" },
    WATCH:   { bg: "bg-data-blue/10",   txt: "text-data-blue",   border: "border-data-blue/25",   color: "#60A5FA" },
  };
  const s = map[level] || map.LOW;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border ${s.bg} ${s.txt} ${s.border} text-[10px] font-semibold uppercase tracking-[0.1em] tnum`}
    >
      <Dot color={s.color} size={5} />
      {level}
    </span>
  );
}

export function LiveBadge({ label = "LIVE" }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-data-green/30 bg-data-green/8">
      <motion.span
        className="w-2 h-2 rounded-full bg-data-green"
        animate={{ opacity: [1, 0.3, 1], scale: [1, 0.8, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-data-green">
        {label}
      </span>
    </div>
  );
}

export function CardShell({
  children,
  title,
  eyebrow,
  action,
  className = "",
}: {
  children: React.ReactNode;
  title: string;
  eyebrow?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`card-glow bg-surface-1 rounded-2xl p-6 hover:bg-surface-2 group ${className}`}>
      <header className="flex items-start justify-between mb-5">
        <div>
          {eyebrow && <Micro className="text-accent-cobalt">{eyebrow}</Micro>}
          <h2 className="mt-2 text-[15px] font-semibold tracking-tight text-fg-primary">
            {title}
          </h2>
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      <div className="inline-flex items-center gap-2 mb-5">
        <Micro className="text-accent-cobalt">{eyebrow}</Micro>
      </div>
      {/* Instrument Serif italic for the big section title */}
      <h2 className="font-display italic text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] tracking-tight gradient-text">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-fg-secondary text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
