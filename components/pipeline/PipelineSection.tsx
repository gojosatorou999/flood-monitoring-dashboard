"use client";

import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "../ui/Atoms";

const STAGES = [
  { id: "imd",      title: "IMD Radar & Rain Gauges",   sub: "India Meteorological Dept",     desc: "Real-time precipitation from 480+ weather stations and Doppler radar. Quality-checked and bias-corrected every 15 minutes.", stats: ["480+ stations","15-min","Doppler C/S-band"], color: "#60A5FA", patternType: "dots"   },
  { id: "cwc",      title: "CWC River Telemetry",        sub: "Central Water Commission",       desc: "River stage, discharge, and flood forecasts from 480+ CWC gauge stations across India's major river basins.", stats: ["480+ gauges","Hourly","130+ reservoirs"], color: "#56CCF2", patternType: "river"  },
  { id: "isro",     title: "ISRO Satellite Imagery",     sub: "Indian Space Research Org",      desc: "Multi-spectral and SAR from Cartosat, Resourcesat, RISAT. NDVI vegetation health, soil moisture, flood mapping at 10m.", stats: ["10m res","5-day revisit","SAR+optical"], color: "#A78BFA", patternType: "grid"   },
  { id: "sentinel", title: "ESA Sentinel SAR",           sub: "Copernicus Programme",           desc: "Sentinel-1 C-band SAR for all-weather flood mapping. Combined with ERA5 reanalysis and GRACE-FO groundwater data.", stats: ["C-band SAR","6-day","ERA5+GRACE"], color: "#34D399", patternType: "lines"  },
  { id: "ai",       title: "FloodGuard AI Engine",       sub: "Computer Vision + ML",           desc: "Deep learning for flood depth from satellite imagery, heat island detection, crop stress. Trained on 54 years of Indian disaster data.", stats: ["94.2% acc","200ms","54yr data"], color: "#F59E0B", patternType: "radial" },
];

/* ── Isometric diamond geometry helpers ── */
const CX = 200; // SVG viewBox center x
const HALF_W = 155; // half-width of diamond
const HALF_H = 78;  // half-height of diamond
const LAYER_GAP = 92; // vertical gap between layer centers

function diamondPoints(cy: number) {
  return [
    `${CX},${cy - HALF_H}`,          // top
    `${CX + HALF_W},${cy}`,          // right
    `${CX},${cy + HALF_H}`,          // bottom
    `${CX - HALF_W},${cy}`,          // left
  ].join(" ");
}

// Right-side edge of a layer (gives thickness feel)
function sideEdge(cy: number, nextCy: number) {
  const thickness = Math.min(22, nextCy - cy - HALF_H * 2 + 10);
  return `
    M ${CX + HALF_W},${cy}
    L ${CX + HALF_W},${cy + thickness}
    L ${CX},${cy + HALF_H + thickness}
    L ${CX},${cy + HALF_H}
    Z
  `;
}

// Grid pattern lines inside diamond
function gridLines(cy: number, color: string, type: string) {
  const lines: React.ReactElement[] = [];
  const id = `clip-${cy}`;

  if (type === "river") {
    // Sinuous river path
    const path = `M ${CX-120},${cy} Q ${CX-40},${cy-30} ${CX},${cy} Q ${CX+40},${cy+30} ${CX+120},${cy}`;
    lines.push(<path key="r" d={path} fill="none" stroke={color} strokeWidth="2.5" strokeOpacity="0.7" />);
    lines.push(<path key="r2" d={`M ${CX-100},${cy-18} Q ${CX-20},${cy+15} ${CX+30},${cy-10} Q ${CX+80},${cy-30} ${CX+130},${cy-20}`} fill="none" stroke={color} strokeWidth="1.2" strokeOpacity="0.35" />);
  } else if (type === "dots") {
    for (let gx = -5; gx <= 5; gx++) {
      for (let gy = -3; gy <= 3; gy++) {
        const sx = CX + gx * 26;
        const sy = cy + gy * 22;
        const dx = Math.abs(sx - CX) / HALF_W;
        const dy = Math.abs(sy - cy) / HALF_H;
        if (dx + dy < 0.92) {
          lines.push(<circle key={`d${gx}${gy}`} cx={sx} cy={sy} r={1.8} fill={color} fillOpacity={0.55} />);
        }
      }
    }
  } else if (type === "grid") {
    for (let i = -5; i <= 5; i++) {
      const x = CX + i * 28;
      lines.push(<line key={`v${i}`} x1={x} y1={cy - HALF_H + 8} x2={x} y2={cy + HALF_H - 8} stroke={color} strokeWidth="0.6" strokeOpacity="0.35" />);
    }
    for (let j = -3; j <= 3; j++) {
      const y = cy + j * 22;
      lines.push(<line key={`h${j}`} x1={CX - HALF_W + 12} y1={y} x2={CX + HALF_W - 12} y2={y} stroke={color} strokeWidth="0.6" strokeOpacity="0.35" />);
    }
    // Highlighted cells
    [[-2,-1],[1,0],[-1,2],[2,-2],[0,1]].forEach(([gi,gj],k) => {
      lines.push(<rect key={`c${k}`} x={CX+gi*28-12} y={cy+gj*22-10} width={24} height={20} fill={color} fillOpacity={0.2} rx={2} />);
    });
  } else if (type === "lines") {
    for (let i = -7; i <= 7; i++) {
      const x1 = CX + i * 22;
      lines.push(<line key={`sl${i}`} x1={x1} y1={cy - HALF_H + 5} x2={x1 + 30} y2={cy + HALF_H - 5} stroke={color} strokeWidth="0.7" strokeOpacity="0.4" />);
    }
  } else if (type === "radial") {
    for (let a = 0; a < 12; a++) {
      const angle = (a / 12) * Math.PI * 2;
      const r1 = 25, r2 = 100;
      lines.push(<line key={`rl${a}`} x1={CX + r1*Math.cos(angle)} y1={cy + r1*Math.sin(angle)*0.45} x2={CX + r2*Math.cos(angle)} y2={cy + r2*Math.sin(angle)*0.45} stroke={color} strokeWidth="0.8" strokeOpacity="0.45" />);
    }
    [20,45,75].forEach((r, k) => {
      lines.push(<ellipse key={`re${k}`} cx={CX} cy={cy} rx={r} ry={r*0.45} fill="none" stroke={color} strokeWidth="0.7" strokeOpacity={0.3 + k*0.1} />);
    });
  }
  return lines;
}

export default function PipelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleLayers, setVisibleLayers] = useState<number[]>([]);

  // Layer center Y positions (bottom layer first in array = highest Y = drawn first)
  const layerCenters = STAGES.map((_, i) => 520 - i * LAYER_GAP);

  useEffect(() => {
    let gsap: typeof import("gsap") | null = null;
    let ST: typeof import("gsap/ScrollTrigger") | null = null;

    const init = async () => {
      const g = await import("gsap");
      const s = await import("gsap/ScrollTrigger");
      gsap = g;
      ST = s;
      g.gsap.registerPlugin(s.ScrollTrigger);

      STAGES.forEach((_, i) => {
        s.ScrollTrigger.create({
          trigger: sectionRef.current,
          start: `${i * 18}% center`,
          onEnter: () => setVisibleLayers((p) => p.includes(i) ? p : [...p, i]),
          onLeaveBack: () => setVisibleLayers((p) => p.filter((x) => x !== i)),
        });
      });

      s.ScrollTrigger.refresh();
    };
    init();

    return () => { ST?.ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, []);

  const currentTopLayer = visibleLayers.length > 0 ? Math.max(...visibleLayers) : -1;

  return (
    <section id="pipeline" ref={sectionRef} className="relative bg-canvas min-h-[280vh]">
      <div className="grid grid-cols-1 lg:grid-cols-[48%_52%]">

        {/* ── Left: scrolling text ── */}
        <div className="px-8 md:px-12 lg:px-16 py-20">
          <SectionHeader
            eyebrow="Feature 03 / Data Ingestion Pipeline"
            title="Scientific Intelligence Engine"
            subtitle="How FloodGuard ingests, processes, and fuses 40+ live data feeds into district-level climate risk."
          />

          <div className="space-y-[48vh]">
            {STAGES.map((s, i) => (
              <div key={s.id} className={`py-8 transition-all duration-500 ${currentTopLayer === i ? "opacity-100" : "opacity-40"}`}>
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-[12px] font-bold text-white shrink-0"
                    style={{ background: `linear-gradient(135deg, ${s.color}88, ${s.color})` }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-fg-primary tracking-tight">{s.title}</h3>
                    <div className="text-[11px] text-fg-muted">{s.sub}</div>
                  </div>
                </div>
                <p className="text-fg-secondary text-[15px] leading-relaxed mb-4 max-w-md">{s.desc}</p>
                <div className="flex gap-2 flex-wrap">
                  {s.stats.map((st) => (
                    <span key={st} className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/[0.08] text-fg-muted">
                      {st}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: sticky isometric layers ── */}
        <div className="hidden lg:flex sticky top-14 h-[calc(100vh-3.5rem)] items-center justify-center bg-canvas-2 border-l border-white/[0.07] overflow-hidden">

          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 70% 60% at 50% 55%, rgba(86,204,242,0.05), transparent 70%)" }} />

          <svg viewBox="0 0 400 580" className="w-full max-w-[420px] h-auto" style={{ overflow: "visible" }}>
            <defs>
              {STAGES.map((s, i) => (
                <clipPath key={s.id} id={`clip-${i}`}>
                  <polygon points={diamondPoints(layerCenters[i])} />
                </clipPath>
              ))}
            </defs>

            {/* Output node at top */}
            <g opacity={visibleLayers.length === STAGES.length ? 1 : 0.15}
               style={{ transition: "opacity 0.6s ease" }}>
              <ellipse cx={CX} cy={45} rx={90} ry={28}
                fill="none" stroke="rgba(86,204,242,0.5)" strokeWidth="1" />
              <ellipse cx={CX} cy={45} rx={90} ry={28}
                fill="rgba(86,204,242,0.07)" />
              <text x={CX} y={41} textAnchor="middle" fill="#56CCF2"
                style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, fontWeight: 600 }}>
                FloodGuard AI Output
              </text>
              <text x={CX} y={56} textAnchor="middle" fill="rgba(86,204,242,0.5)"
                style={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 8 }}>
                District Risk Intelligence
              </text>
              {/* Connector down to top layer */}
              <line x1={CX} y1={73} x2={CX} y2={layerCenters[STAGES.length-1]-HALF_H}
                stroke="rgba(86,204,242,0.3)" strokeWidth="1" strokeDasharray="3 3" />
            </g>

            {/* Layers — render bottom first so top layers paint over */}
            {STAGES.map((stage, i) => {
              const cy = layerCenters[i];
              const visible = visibleLayers.includes(i);
              const isActive = currentTopLayer === i;

              return (
                <g key={stage.id}
                   style={{
                     opacity: visible ? 1 : 0,
                     transform: visible ? "translateY(0)" : "translateY(30px)",
                     transition: "opacity 0.5s ease, transform 0.5s ease",
                   }}>

                  {/* Side edge (3D thickness) */}
                  {i > 0 && (
                    <path
                      d={sideEdge(cy, layerCenters[i-1])}
                      fill={stage.color}
                      fillOpacity={0.08}
                      stroke={stage.color}
                      strokeWidth="0.4"
                      strokeOpacity="0.3"
                    />
                  )}

                  {/* Diamond face */}
                  <polygon
                    points={diamondPoints(cy)}
                    fill={isActive ? `${stage.color}18` : `${stage.color}0C`}
                    stroke={stage.color}
                    strokeWidth={isActive ? 1.2 : 0.6}
                    strokeOpacity={isActive ? 0.75 : 0.4}
                    style={{ transition: "fill 0.4s, stroke-width 0.3s, stroke-opacity 0.3s" }}
                  />

                  {/* Data pattern clipped to diamond */}
                  <g clipPath={`url(#clip-${i})`}>
                    {gridLines(cy, stage.color, stage.patternType)}
                  </g>

                  {/* Glow highlight on active layer */}
                  {isActive && (
                    <polygon
                      points={diamondPoints(cy)}
                      fill="none"
                      stroke={stage.color}
                      strokeWidth="2.5"
                      strokeOpacity="0.6"
                      style={{ filter: `drop-shadow(0 0 6px ${stage.color})` }}
                    />
                  )}

                  {/* Layer label */}
                  <text
                    x={CX + HALF_W + 12}
                    y={cy + 4}
                    fill={stage.color}
                    fillOpacity={isActive ? 0.9 : 0.5}
                    style={{
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      fontSize: 10,
                      fontWeight: 600,
                      transition: "fill-opacity 0.3s",
                    }}
                  >
                    {String(i + 1).padStart(2,"0")} {stage.id.toUpperCase()}
                  </text>

                  {/* Stats badge on right */}
                  <text
                    x={CX + HALF_W + 12}
                    y={cy + 16}
                    fill={stage.color}
                    fillOpacity={0.4}
                    style={{ fontFamily: "var(--font-jetbrains-mono), monospace", fontSize: 8 }}
                  >
                    {stage.stats[0]}
                  </text>

                  {/* Connector line to layer above */}
                  {i < STAGES.length - 1 && (
                    <line
                      x1={CX} y1={cy - HALF_H}
                      x2={CX} y2={layerCenters[i+1] + HALF_H}
                      stroke={`${stage.color}60`}
                      strokeWidth="0.8"
                      strokeDasharray="2 3"
                    />
                  )}
                </g>
              );
            })}

            {/* Flow particles on active connector */}
            {currentTopLayer >= 0 && currentTopLayer < STAGES.length - 1 && (
              <circle
                r="3"
                fill={STAGES[currentTopLayer].color}
                fillOpacity="0.8"
                style={{ filter: `drop-shadow(0 0 4px ${STAGES[currentTopLayer].color})` }}
              >
                <animateMotion
                  dur="1.4s"
                  repeatCount="indefinite"
                  path={`M ${CX} ${layerCenters[currentTopLayer] - HALF_H} L ${CX} ${layerCenters[currentTopLayer + 1] + HALF_H}`}
                />
              </circle>
            )}
          </svg>

          {/* Layer count */}
          <div className="absolute bottom-6 right-6 text-[10px] font-mono text-fg-muted">
            {visibleLayers.length}/{STAGES.length} layers loaded
          </div>
        </div>
      </div>
    </section>
  );
}
