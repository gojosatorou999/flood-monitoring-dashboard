"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const BASE_DISTRICTS = [
  { id: "D001", name: "Dhemaji",    state: "Assam",       river: "Brahmaputra", coords: [94.58, 27.47] as [number,number], sev: "EXTREME", color: "#EF4444", gauge: 43.2, danger: 42.5, pulse: true  },
  { id: "D002", name: "Morigaon",   state: "Assam",       river: "Brahmaputra", coords: [92.34, 26.25] as [number,number], sev: "EXTREME", color: "#EF4444", gauge: 42.8, danger: 42.5, pulse: true  },
  { id: "D011", name: "Dibrugarh",  state: "Assam",       river: "Brahmaputra", coords: [94.91, 27.47] as [number,number], sev: "HIGH",    color: "#F97316", gauge: 41.9, danger: 42.5, pulse: false },
  { id: "D003", name: "Patna",      state: "Bihar",       river: "Ganga",       coords: [85.14, 25.59] as [number,number], sev: "HIGH",    color: "#F97316", gauge: 41.6, danger: 42.5, pulse: false },
  { id: "D004", name: "Darbhanga",  state: "Bihar",       river: "Kamla Balan", coords: [85.89, 26.15] as [number,number], sev: "HIGH",    color: "#F97316", gauge: 40.2, danger: 42.5, pulse: false },
  { id: "D005", name: "Gorakhpur",  state: "UP",          river: "Rapti",       coords: [83.37, 26.76] as [number,number], sev: "MOD",     color: "#EAB308", gauge: 38.9, danger: 42.5, pulse: false },
  { id: "D007", name: "Kendrapara", state: "Odisha",      river: "Mahanadi",    coords: [86.42, 20.50] as [number,number], sev: "MOD",     color: "#EAB308", gauge: 39.8, danger: 42.5, pulse: false },
  { id: "D009", name: "Puri",       state: "Odisha",      river: "Coastal Bay", coords: [85.83, 19.81] as [number,number], sev: "WATCH",   color: "#3B82F6", gauge: 35.2, danger: 42.5, pulse: false },
  { id: "D010", name: "Sundarbans", state: "West Bengal", river: "Coastal Bay", coords: [88.88, 21.95] as [number,number], sev: "LOW",     color: "#10B981", gauge: 34.8, danger: 42.5, pulse: false },
  { id: "D008", name: "Mumbai",     state: "Maharashtra", river: "Mithi",       coords: [72.88, 19.08] as [number,number], sev: "WATCH",   color: "#3B82F6", gauge: 36.1, danger: 42.5, pulse: false },
  { id: "D006", name: "Ernakulam",  state: "Kerala",      river: "Periyar",     coords: [76.27,  9.93] as [number,number], sev: "MOD",     color: "#EAB308", gauge: 37.4, danger: 42.5, pulse: false },
  { id: "D012", name: "Karimganj",  state: "Assam",       river: "Kushiyara",   coords: [92.36, 24.86] as [number,number], sev: "HIGH",    color: "#F97316", gauge: 40.5, danger: 42.5, pulse: false },
];

const LAYERS = ["RVR", "CST", "SAT", "AI", "WND", "SST"] as const;
const LEGEND = [
  { label: "Extreme",  color: "#EF4444" },
  { label: "High",     color: "#F97316" },
  { label: "Moderate", color: "#EAB308" },
  { label: "Watch",    color: "#3B82F6" },
  { label: "Low",      color: "#10B981" },
];

export default function MapPanel() {
  const [activeLayers, setActiveLayers] = useState<string[]>(["RVR", "SAT", "AI"]);
  const [selected, setSelected] = useState<string | null>(null);
  const [districts, setDistricts] = useState(BASE_DISTRICTS.map(d => ({ ...d })));

  // Live gauge fluctuation
  useEffect(() => {
    const id = setInterval(() => {
      setDistricts(prev => prev.map(d => ({
        ...d,
        gauge: Math.round(Math.max(30, Math.min(48, d.gauge + (Math.random()-0.42)*0.8)) * 10) / 10,
      })));
    }, 2200);
    return () => clearInterval(id);
  }, []);

  const toggle = (l: string) =>
    setActiveLayers(p => p.includes(l) ? p.filter(x => x !== l) : [...p, l]);

  const selectedDistrict = selected ? districts.find(d => d.id === selected) : null;

  return (
    <section className="flex-1 min-h-[480px] panel-glow rounded-2xl overflow-hidden relative">

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-5 py-3 border-b border-slate-300/60 bg-white/85 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <span className="text-[13px] font-semibold text-slate-800">India Risk Composite</span>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 live-dot" />
            <span className="text-[10px] font-mono text-slate-500">Live · 2s</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {LAYERS.map((k) => (
            <button key={k} onClick={() => toggle(k)}
              className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all duration-150 ${
                activeLayers.includes(k)
                  ? "border-sky-500/60 bg-sky-500/15 text-sky-700"
                  : "border-slate-300 text-slate-500 hover:text-slate-700 hover:border-slate-400"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="absolute inset-0 pt-11" style={{ background: "#C8DCE8" }}>
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ center: [82.8, 22.5], scale: 1100 }}
          style={{ width: "100%", height: "100%" }}
        >
          <ZoomableGroup zoom={1} minZoom={0.8} maxZoom={6}>
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const isIndia = geo.id === "356";
                  return (
                    <Geography key={geo.rsmKey} geography={geo}
                      style={{
                        default: {
                          fill: isIndia ? "#EDE5D0" : "#A8BCC8",
                          stroke: isIndia ? "#8BAFC4" : "#90A8B8",
                          strokeWidth: isIndia ? 0.7 : 0.3,
                          outline: "none",
                        },
                        hover: {
                          fill: isIndia ? "#E2D9BC" : "#9EB2BF",
                          stroke: isIndia ? "#6B94AD" : "#8AAAB8",
                          strokeWidth: isIndia ? 0.9 : 0.3,
                          outline: "none",
                        },
                        pressed: { outline: "none" },
                      }}
                    />
                  );
                })
              }
            </Geographies>

            {districts.map((d) => {
              const isSelected = selected === d.id;
              const isCritical = d.gauge > d.danger;
              const r = d.sev === "EXTREME" ? 6 : d.sev === "HIGH" ? 5 : 4;

              return (
                <Marker key={d.id} coordinates={d.coords}
                  onClick={() => setSelected(selected === d.id ? null : d.id)}
                >
                  {/* Animated ring for critical */}
                  {(d.pulse || isCritical) && (
                    <>
                      <circle r={16} fill="none" stroke={d.color} strokeWidth={0.8} opacity={0} className="radar-ring" />
                      <circle r={16} fill="none" stroke={d.color} strokeWidth={0.8} opacity={0} className="radar-ring radar-ring-delay-1" />
                    </>
                  )}

                  {/* Selection ring */}
                  {isSelected && (
                    <circle r={r + 7} fill={d.color} fillOpacity={0.15}
                      stroke={d.color} strokeWidth={1.5} strokeOpacity={0.6} />
                  )}

                  {/* Soft glow halo */}
                  <circle r={r + 4} fill={d.color} fillOpacity={0.18} stroke="none" />

                  {/* Main dot */}
                  <circle r={r} fill={d.color} stroke="white" strokeWidth={1.4}
                    style={{
                      cursor: "pointer",
                      filter: `drop-shadow(0 1px 4px ${d.color}90)`,
                    }}
                  />

                  {/* Live gauge value on hover/select */}
                  {isSelected && (
                    <text y={-(r + 8)} textAnchor="middle"
                      style={{
                        fontFamily: "var(--font-dm-sans),sans-serif",
                        fontSize: 9,
                        fontWeight: 700,
                        fill: d.color,
                        paintOrder: "stroke",
                        stroke: "white",
                        strokeWidth: 3,
                        pointerEvents: "none",
                      }}
                    >
                      {d.gauge.toFixed(1)}m
                    </text>
                  )}

                  {/* Name label for critical/selected */}
                  {(d.pulse || isCritical || isSelected) && (
                    <text y={r + 12} textAnchor="middle"
                      style={{
                        fontFamily: "var(--font-dm-sans),sans-serif",
                        fontSize: 8,
                        fontWeight: 700,
                        fill: d.color,
                        paintOrder: "stroke",
                        stroke: "white",
                        strokeWidth: 3.5,
                        letterSpacing: "0.04em",
                        pointerEvents: "none",
                      }}
                    >
                      {d.name.toUpperCase()}
                    </text>
                  )}
                </Marker>
              );
            })}
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Selected district info card */}
      <AnimatePresence>
        {selectedDistrict && (
          <motion.div
            key={selectedDistrict.id}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16,1,0.3,1] }}
            className="absolute top-16 left-4 z-30 w-[220px]"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl"
              style={{
                background: "rgba(255,255,255,0.94)",
                backdropFilter: "blur(16px)",
                border: `1px solid ${selectedDistrict.color}50`,
              }}
            >
              {/* Color header strip */}
              <div className="h-1.5 w-full" style={{ background: selectedDistrict.color }} />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-[13px] font-bold text-slate-900">{selectedDistrict.name}</div>
                    <div className="text-[11px] text-slate-500">{selectedDistrict.state} · {selectedDistrict.river}</div>
                  </div>
                  <div
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${selectedDistrict.color}20`, color: selectedDistrict.color }}
                  >
                    {selectedDistrict.sev}
                  </div>
                </div>

                {/* Gauge bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                    <span>CWC Gauge</span>
                    <span className="font-mono font-semibold" style={{ color: selectedDistrict.color }}>
                      {selectedDistrict.gauge.toFixed(1)}m
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: selectedDistrict.color }}
                      animate={{ width: `${(selectedDistrict.gauge / 48) * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-400 mt-0.5 font-mono">
                    <span>30m</span>
                    <span className="text-orange-400">42.5m ⚠</span>
                    <span>48m</span>
                  </div>
                </div>

                {selectedDistrict.gauge > selectedDistrict.danger && (
                  <div className="mt-3 flex items-center gap-1.5 text-[10px] text-red-600 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 beacon-pulse" />
                    Above danger threshold
                  </div>
                )}

                <button
                  onClick={() => setSelected(null)}
                  className="mt-3 w-full text-[10px] text-slate-400 hover:text-slate-600 transition-colors text-center"
                >
                  Click to close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3 px-4 py-2.5 border border-slate-300/70 bg-white/90 backdrop-blur-sm rounded-xl shadow-sm">
        {LEGEND.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
            <span className="text-[10px] text-slate-600 font-medium">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Scale */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-3 py-2 border border-slate-300/70 bg-white/90 backdrop-blur-sm rounded-xl text-[10px] font-mono text-slate-600 shadow-sm">
        <div className="w-8 h-px bg-slate-500" />
        <span>200 km</span>
        <span className="text-slate-400">·</span>
        <span className="text-slate-400">WGS84</span>
      </div>

      {/* Active alert count */}
      {districts.filter(d => d.gauge > d.danger).length > 0 && (
        <div className="absolute top-14 right-3 z-20 mt-1.5 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-[10px] font-semibold text-red-600 shadow-sm flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 beacon-pulse" />
          {districts.filter(d => d.gauge > d.danger).length} breached
        </div>
      )}
    </section>
  );
}
