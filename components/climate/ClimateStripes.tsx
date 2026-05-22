"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DATA = [
  { year: 1950, v: 0.2,  type: "Normal",  anom: "+0.1°C", flood: 20, drought: 25, heat: 30, note: "Post-partition baseline. Monsoon near normal across most states." },
  { year: 1951, v: -0.4, type: "Drought", anom: "-0.2°C", flood: 10, drought: 48, heat: 22, note: "Deficient rainfall in peninsular India. Reservoir levels low." },
  { year: 1952, v: 0.3,  type: "Normal",  anom: "+0.1°C", flood: 28, drought: 20, heat: 25, note: "Recovery year. Rabi crop output improves." },
  { year: 1953, v: 0.5,  type: "Flood",   anom: "+0.2°C", flood: 42, drought: 15, heat: 28, note: "Northeast India floods. Brahmaputra breaches danger level." },
  { year: 1954, v: 0.1,  type: "Normal",  anom: "0.0°C",  flood: 25, drought: 22, heat: 24, note: "Broadly normal monsoon season." },
  { year: 1955, v: 1.1,  type: "Flood",   anom: "+0.3°C", flood: 55, drought: 12, heat: 30, note: "Major Bihar & Assam floods. Tens of thousands displaced." },
  { year: 1956, v: 0.4,  type: "Normal",  anom: "+0.1°C", flood: 32, drought: 18, heat: 26, note: "Moderate flooding in Andhra and Odisha coasts." },
  { year: 1957, v: -0.6, type: "Drought", anom: "-0.3°C", flood: 12, drought: 55, heat: 20, note: "El Niño year. Deficient SW monsoon, drought across Maharashtra." },
  { year: 1958, v: 0.6,  type: "Flood",   anom: "+0.2°C", flood: 48, drought: 14, heat: 27, note: "UP-Bihar flood belt. Ganga rises above danger mark." },
  { year: 1959, v: 1.3,  type: "Flood",   anom: "+0.4°C", flood: 62, drought: 10, heat: 29, note: "Severe floods in Bengal and Assam. Multiple river breaches." },
  { year: 1960, v: 0.0,  type: "Normal",  anom: "0.0°C",  flood: 22, drought: 24, heat: 23, note: "Near-normal monsoon. Stable agricultural output." },
  { year: 1961, v: -0.8, type: "Drought", anom: "-0.4°C", flood: 8,  drought: 62, heat: 18, note: "Widespread drought in central India. Food imports required." },
  { year: 1962, v: 0.2,  type: "Normal",  anom: "+0.1°C", flood: 24, drought: 20, heat: 24, note: "Moderate year. India-China border conflict adds strain." },
  { year: 1963, v: 0.7,  type: "Flood",   anom: "+0.2°C", flood: 50, drought: 14, heat: 28, note: "Orissa floods. Mahanadi delta inundation." },
  { year: 1964, v: -0.3, type: "Normal",  anom: "-0.1°C", flood: 18, drought: 30, heat: 22, note: "Slightly deficient monsoon in Rajasthan and Gujarat." },
  { year: 1965, v: -1.4, type: "Drought", anom: "-0.6°C", flood: 6,  drought: 70, heat: 16, note: "El Niño. Severe two-year drought begins. Famine conditions in Bihar." },
  { year: 1966, v: -1.8, type: "Drought", anom: "-0.8°C", flood: 5,  drought: 78, heat: 15, note: "Worst drought since independence. 50M people affected. US food aid." },
  { year: 1967, v: 0.4,  type: "Normal",  anom: "+0.1°C", flood: 30, drought: 22, heat: 25, note: "Recovery after drought. Green Revolution seeds introduced." },
  { year: 1968, v: 0.6,  type: "Flood",   anom: "+0.2°C", flood: 44, drought: 15, heat: 27, note: "Rajasthan floods — rare occurrence. Assam normal." },
  { year: 1969, v: 0.3,  type: "Normal",  anom: "+0.1°C", flood: 26, drought: 20, heat: 25, note: "Stable year. Green Revolution yields begin rising." },
  { year: 1970, v: 0.5,  type: "Flood",   anom: "+0.2°C", flood: 40, drought: 15, heat: 26, note: "Bihar floods. Ganga-Kosi compound event." },
  { year: 1971, v: 0.1,  type: "Normal",  anom: "0.0°C",  flood: 22, drought: 22, heat: 24, note: "Bangladesh liberation war. Refugee crisis compounds disaster risk." },
  { year: 1972, v: -1.6, type: "Drought", anom: "-0.7°C", flood: 6,  drought: 72, heat: 18, note: "Severe drought. Maharashtra, Karnataka worst affected. FloodGuard baseline year." },
  { year: 1973, v: 1.0,  type: "Flood",   anom: "+0.3°C", flood: 58, drought: 12, heat: 28, note: "Post-drought rebound. Gujarat floods. Rajasthan anomalous rainfall." },
  { year: 1974, v: 0.4,  type: "Normal",  anom: "+0.1°C", flood: 32, drought: 18, heat: 26, note: "Normal monsoon. Bihar floods localized." },
  { year: 1975, v: 0.7,  type: "Flood",   anom: "+0.2°C", flood: 48, drought: 13, heat: 27, note: "Major Andhra Pradesh floods. Krishna river breaks banks." },
  { year: 1976, v: -0.5, type: "Normal",  anom: "-0.2°C", flood: 15, drought: 38, heat: 22, note: "Deficient monsoon in northwest India." },
  { year: 1977, v: 0.8,  type: "Flood",   anom: "+0.3°C", flood: 52, drought: 11, heat: 28, note: "AP cyclone and floods. Machilipatnam devastated." },
  { year: 1978, v: 1.5,  type: "Flood",   anom: "+0.5°C", flood: 68, drought: 8,  heat: 30, note: "Devastating Bihar floods. Ganga reaches record levels. 1,200+ lives lost." },
  { year: 1979, v: -1.2, type: "Drought", anom: "-0.5°C", flood: 8,  drought: 65, heat: 20, note: "El Niño. Severe drought follows the 1978 floods. Unprecedented contrast." },
  { year: 1980, v: 1.2,  type: "Flood",   anom: "+0.4°C", flood: 60, drought: 10, heat: 29, note: "Andhra Pradesh floods. Godavari and Krishna both breach danger." },
  { year: 1981, v: 0.3,  type: "Normal",  anom: "+0.1°C", flood: 28, drought: 20, heat: 25, note: "Normal monsoon. Localized flooding in NE India." },
  { year: 1982, v: -1.3, type: "Drought", anom: "-0.6°C", flood: 7,  drought: 66, heat: 19, note: "El Niño year. Rajasthan, UP, Bihar drought. Crop failure." },
  { year: 1983, v: 0.9,  type: "Flood",   anom: "+0.3°C", flood: 54, drought: 12, heat: 28, note: "Rebound floods. Bangladesh-India trans-boundary event." },
  { year: 1984, v: 0.4,  type: "Normal",  anom: "+0.1°C", flood: 30, drought: 20, heat: 26, note: "Bhopal gas tragedy compounds climate vulnerability in MP." },
  { year: 1985, v: 0.2,  type: "Normal",  anom: "0.0°C",  flood: 24, drought: 22, heat: 25, note: "Near-normal year. Northeast India moderate flooding." },
  { year: 1986, v: 0.6,  type: "Flood",   anom: "+0.2°C", flood: 45, drought: 14, heat: 27, note: "Assam floods. Brahmaputra embankment failures reported." },
  { year: 1987, v: -2.1, type: "Drought", anom: "-1.0°C", flood: 4,  drought: 82, heat: 16, note: "Worst drought in 40 years. 19 states affected. 300M people under stress." },
  { year: 1988, v: 1.8,  type: "Flood",   anom: "+0.6°C", flood: 72, drought: 6,  heat: 31, note: "Record floods in Assam and Bangladesh. Brahmaputra inundates 40% of Assam." },
  { year: 1989, v: 0.5,  type: "Normal",  anom: "+0.2°C", flood: 35, drought: 18, heat: 26, note: "Moderate year. Localized flooding in UP and Bihar." },
  { year: 1990, v: 0.7,  type: "Flood",   anom: "+0.2°C", flood: 48, drought: 13, heat: 28, note: "Orissa and AP floods. Compound coastal-riverine event." },
  { year: 1991, v: 0.3,  type: "Normal",  anom: "+0.1°C", flood: 26, drought: 22, heat: 25, note: "Pinatubo eruption causes global cooling. Monsoon slightly deficient." },
  { year: 1992, v: -0.4, type: "Normal",  anom: "-0.2°C", flood: 15, drought: 35, heat: 22, note: "Deficient monsoon. Drought in peninsular India." },
  { year: 1993, v: 1.1,  type: "Flood",   anom: "+0.3°C", flood: 58, drought: 11, heat: 29, note: "Maharashtra floods + Latur earthquake. Dual disasters overwhelm response." },
  { year: 1994, v: 0.4,  type: "Normal",  anom: "+0.1°C", flood: 30, drought: 20, heat: 26, note: "Near-normal monsoon. Plague outbreak in Surat." },
  { year: 1995, v: 0.6,  type: "Flood",   anom: "+0.2°C", flood: 44, drought: 14, heat: 27, note: "Bihar and Andhra floods. Kosi and Krishna rivers in spate." },
  { year: 1996, v: 0.2,  type: "Normal",  anom: "0.0°C",  flood: 24, drought: 22, heat: 24, note: "Broadly normal. Localized events in NE India." },
  { year: 1997, v: -0.7, type: "Drought", anom: "-0.3°C", flood: 10, drought: 55, heat: 20, note: "El Niño. Deficient monsoon. Dry year across peninsular India." },
  { year: 1998, v: 1.6,  type: "Flood",   anom: "+0.6°C", flood: 65, drought: 8,  heat: 35, note: "Post-El Niño rebound. Gujarat cyclone. Extreme heat wave kills 3,000+ in AP." },
  { year: 1999, v: 2.0,  type: "Flood",   anom: "+0.7°C", flood: 70, drought: 7,  heat: 32, note: "Odisha Super Cyclone. 10,000+ deaths. 15M affected. Worst cyclone in decades." },
  { year: 2000, v: 0.5,  type: "Normal",  anom: "+0.2°C", flood: 35, drought: 18, heat: 27, note: "Normal monsoon. Odisha recovering from 1999 cyclone." },
  { year: 2001, v: 1.3,  type: "Flood",   anom: "+0.4°C", flood: 55, drought: 12, heat: 30, note: "Gujarat earthquake + Odisha cyclone. Gujarat floods in monsoon." },
  { year: 2002, v: -1.8, type: "Drought", anom: "-0.9°C", flood: 5,  drought: 78, heat: 20, note: "Severe El Niño drought. Worst monsoon failure in 15 years. Rajasthan famine." },
  { year: 2003, v: 0.8,  type: "Flood",   anom: "+0.3°C", flood: 50, drought: 13, heat: 29, note: "Post-drought rebound. Andhra Pradesh floods. Record heat wave in May." },
  { year: 2004, v: 2.2,  type: "Flood",   anom: "+0.8°C", flood: 75, drought: 5,  heat: 32, note: "Indian Ocean Tsunami (Dec 26). 230,000+ deaths globally. Andhra coast devastated." },
  { year: 2005, v: 2.8,  type: "Flood",   anom: "+0.9°C", flood: 85, drought: 4,  heat: 33, note: "Mumbai 26/7 floods. 994mm in 24 hours — world record. 1,094 deaths in Maharashtra." },
  { year: 2006, v: 1.4,  type: "Flood",   anom: "+0.5°C", flood: 62, drought: 10, heat: 30, note: "Surat floods. Tapi river inundates city. Gujarat worst affected." },
  { year: 2007, v: 1.0,  type: "Flood",   anom: "+0.3°C", flood: 55, drought: 11, heat: 28, note: "Bihar and UP floods. NDRF deployed across 12 districts." },
  { year: 2008, v: 2.1,  type: "Flood",   anom: "+0.7°C", flood: 78, drought: 5,  heat: 31, note: "Bihar Kosi floods — embankment breach. 2.3M displaced. Largest flood in 50 years." },
  { year: 2009, v: -1.1, type: "Drought", anom: "-0.5°C", flood: 12, drought: 62, heat: 22, note: "Deficient monsoon. Drought across 11 states. AP also hit by cyclone." },
  { year: 2010, v: 1.5,  type: "Flood",   anom: "+0.5°C", flood: 66, drought: 9,  heat: 32, note: "Leh cloudburst. Andhra floods. Pakistan floods affect border areas too." },
  { year: 2011, v: 0.6,  type: "Normal",  anom: "+0.2°C", flood: 40, drought: 16, heat: 27, note: "Above-normal monsoon. Assam flooding but no catastrophic events." },
  { year: 2012, v: 0.8,  type: "Flood",   anom: "+0.3°C", flood: 52, drought: 13, heat: 28, note: "Assam floods. Kaziranga National Park submerged. 400,000 displaced." },
  { year: 2013, v: 2.4,  type: "Flood",   anom: "+0.9°C", flood: 80, drought: 5,  heat: 34, note: "Uttarakhand flash flood disaster. 5,000+ deaths. 'Himalayan Tsunami'. Char Dham pilgrims." },
  { year: 2014, v: 1.7,  type: "Flood",   anom: "+0.6°C", flood: 65, drought: 8,  heat: 31, note: "J&K floods. Srinagar underwater. Worst floods in 60 years. Army deployed." },
  { year: 2015, v: 2.3,  type: "Flood",   anom: "+0.8°C", flood: 76, drought: 6,  heat: 36, note: "Chennai floods — city paralyzed. 1.8M displaced. Heat wave kills 2,500+." },
  { year: 2016, v: -0.9, type: "Drought", anom: "-0.4°C", flood: 14, drought: 58, heat: 28, note: "Deficient monsoon. Drought conditions in 11 states. Bundelkhand worst affected." },
  { year: 2017, v: 1.2,  type: "Flood",   anom: "+0.4°C", flood: 60, drought: 10, heat: 29, note: "Gujarat floods. Mumbai record rainfall. 1,200+ deaths across states." },
  { year: 2018, v: 2.0,  type: "Flood",   anom: "+0.7°C", flood: 74, drought: 6,  heat: 32, note: "Kerala floods — worst in 100 years. 483 deaths, 5.4M displaced. Periyar record high." },
  { year: 2019, v: 1.8,  type: "Flood",   anom: "+0.6°C", flood: 70, drought: 7,  heat: 33, note: "Excess monsoon. Bihar, UP, Maharashtra, Karnataka severe floods. 1,800+ deaths." },
  { year: 2020, v: 1.4,  type: "Flood",   anom: "+0.5°C", flood: 62, drought: 9,  heat: 30, note: "COVID-19 compounds disaster response. Assam floods displace 5M. Amphan cyclone." },
  { year: 2021, v: 2.2,  type: "Flood",   anom: "+0.8°C", flood: 78, drought: 5,  heat: 34, note: "Uttarakhand glacial burst (Feb). Assam, AP floods. Yaas cyclone. Extreme events multiply." },
  { year: 2022, v: 1.9,  type: "Flood",   anom: "+0.7°C", flood: 72, drought: 7,  heat: 35, note: "Early monsoon onset. Assam, NE floods. Pakistan mega-floods affect shared basins." },
  { year: 2023, v: 2.5,  type: "Flood",   anom: "+1.0°C", flood: 82, drought: 4,  heat: 36, note: "Record monsoon. Himachal Pradesh landslides. Sikkim glacial lake burst. 400+ deaths." },
  { year: 2024, v: 2.1,  type: "Flood",   anom: "+0.9°C", flood: 76, drought: 6,  heat: 37, note: "Multiple extreme events. Kerala, Andhra, Telangana severe flooding. Record heat in April." },
];

function stripeColor(v: number): string {
  if (v <= -2.0) return "#08306B";
  if (v <= -1.5) return "#1A5EA8";
  if (v <= -1.0) return "#3182BD";
  if (v <= -0.5) return "#6BAED6";
  if (v <=  0.0) return "#9ECAE1";
  if (v <=  0.5) return "#C6DBEF";
  if (v <=  1.0) return "#FCAE91";
  if (v <=  1.5) return "#FB6A4A";
  if (v <=  2.0) return "#DE2D26";
  if (v <=  2.5) return "#A50F15";
  return "#67000D";
}

type EventType = "All" | "Flood" | "Drought" | "Normal";

interface Popup {
  d: typeof DATA[0];
  leftPct: number; // 0–100 percent across the stripe container
}

export default function ClimateStripes() {
  const [popup, setPopup] = useState<Popup | null>(null);
  const [filter, setFilter] = useState<EventType>("All");
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = (d: typeof DATA[0], e: React.MouseEvent<HTMLDivElement>) => {
    if (popup?.d.year === d.year) { setPopup(null); return; }
    const cRect = containerRef.current?.getBoundingClientRect();
    if (!cRect) return;
    const sRect = e.currentTarget.getBoundingClientRect();
    const cx = sRect.left + sRect.width / 2 - cRect.left;
    const pct = (cx / cRect.width) * 100;
    setPopup({ d, leftPct: Math.max(14, Math.min(86, pct)) });
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-stripe]") && !(e.target as Element).closest("[data-popup]"))
        setPopup(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <section id="climate-record" className="bg-canvas border-t border-white/[0.07]">
      {/* Heading */}
      <div className="px-8 md:px-16 lg:px-20 pt-20 pb-10 max-w-5xl">
        <div className="inline-flex items-center gap-2 mb-5">
          <span className="label-caps text-accent-cobalt">Historical Intelligence / 74 Years</span>
        </div>
        <h2 className="font-display italic text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] tracking-tight gradient-text">
          India Disaster Record
        </h2>
        <p className="mt-4 text-fg-secondary text-lg max-w-2xl leading-relaxed">
          1950 – 2024. Each stripe is one year. Blue = dry/cool. Red = extreme flood/heat.
          Click any stripe to explore.
        </p>
      </div>

      {/* Filters */}
      <div className="px-8 md:px-16 lg:px-20 mb-5 flex items-center gap-2 flex-wrap">
        {(["All","Flood","Drought","Normal"] as EventType[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-[11px] font-medium border transition-all duration-150 ${
              filter === f
                ? "border-accent-cobalt/50 bg-accent-cobalt/15 text-accent-cobalt"
                : "border-white/[0.08] text-fg-muted hover:text-fg-secondary hover:border-white/15"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-[11px] font-mono text-fg-muted">{DATA.length} years · 1950–2024</span>
      </div>

      {/* Stripes + popup wrapper */}
      <div className="px-8 md:px-16 lg:px-20 pb-10">
        {/* Year axis */}
        <div className="flex mb-1 text-[9px] font-mono text-fg-muted select-none">
          {[1950,1960,1970,1980,1990,2000,2010,2020].map((y) => (
            <div key={y} style={{ width: `${((y === 2020 ? 2024 : y+10) - (y === 1950 ? 1950 : y)) / 74 * 100}%` }} className="shrink-0">
              {y}
            </div>
          ))}
        </div>

        {/* Stripe container */}
        <div className="relative" ref={containerRef}>
          {/* The stripes */}
          <div
            data-stripe="container"
            className="flex h-52 rounded-2xl overflow-hidden cursor-pointer"
          >
            {DATA.map((d) => {
              const dimmed = filter !== "All" && d.type !== filter && !(filter === "Normal" && d.type === "Normal");
              const isSelected = popup?.d.year === d.year;
              return (
                <div
                  key={d.year}
                  data-stripe="bar"
                  onClick={(e) => handleClick(d, e)}
                  title={`${d.year}`}
                  className="flex-1 relative transition-all duration-100 group"
                  style={{
                    background: stripeColor(d.v),
                    opacity: dimmed ? 0.14 : 1,
                    minWidth: 2,
                  }}
                >
                  {isSelected && (
                    <div className="absolute inset-0 ring-[2.5px] ring-white/90 ring-inset z-10 pointer-events-none" />
                  )}
                  {/* Hover year label */}
                  <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-100 pointer-events-none z-20">
                    <div className="text-[7px] font-mono text-white bg-black/50 px-1 rounded whitespace-nowrap">
                      {d.year}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Glassmorphism popup — floats above the stripe */}
          <AnimatePresence>
            {popup && (
              <motion.div
                key={popup.d.year}
                data-popup="true"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="absolute z-40 pointer-events-auto"
                style={{
                  bottom: "calc(100% + 12px)",
                  left: `${popup.leftPct}%`,
                  transform: "translateX(-50%)",
                  width: "min(340px, 90vw)",
                }}
              >
                {/* Arrow pointing down */}
                <div
                  className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-4 h-4 rotate-45"
                  style={{
                    background: "rgba(8,18,36,0.88)",
                    borderRight: `1px solid ${stripeColor(popup.d.v)}40`,
                    borderBottom: `1px solid ${stripeColor(popup.d.v)}40`,
                  }}
                />

                {/* Card */}
                <div
                  className="rounded-2xl p-5 relative overflow-hidden"
                  style={{
                    background: "rgba(8,18,36,0.88)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: `1px solid ${stripeColor(popup.d.v)}45`,
                    boxShadow: `0 16px 48px rgba(0,0,0,0.6), 0 0 0 1px ${stripeColor(popup.d.v)}20`,
                  }}
                >
                  {/* Subtle tint from stripe color */}
                  <div
                    className="absolute inset-0 pointer-events-none rounded-2xl"
                    style={{ background: `radial-gradient(ellipse at 50% 0%, ${stripeColor(popup.d.v)}15, transparent 70%)` }}
                  />

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div
                          className="font-display italic text-[2.6rem] leading-none"
                          style={{ color: stripeColor(popup.d.v) }}
                        >
                          {popup.d.year}
                        </div>
                        <div
                          className="text-[10px] font-semibold uppercase tracking-[0.12em] mt-0.5"
                          style={{ color: stripeColor(popup.d.v) }}
                        >
                          {popup.d.type}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-fg-muted mb-0.5">Temp anomaly</div>
                        <div className="text-[17px] font-mono font-semibold text-fg-primary">{popup.d.anom}</div>
                        <div
                          className="text-[10px] font-mono mt-1 px-2 py-0.5 rounded-full inline-block"
                          style={{ background: `${stripeColor(popup.d.v)}20`, color: stripeColor(popup.d.v) }}
                        >
                          {popup.d.v > 0 ? "+" : ""}{popup.d.v.toFixed(1)}σ
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[12px] text-fg-secondary leading-relaxed mb-4">{popup.d.note}</p>

                    {/* Bars */}
                    <div className="space-y-2">
                      {[
                        { label: "Flood",   val: popup.d.flood,   color: "#3B82F6" },
                        { label: "Drought", val: popup.d.drought, color: "#F59E0B" },
                        { label: "Heat",    val: popup.d.heat,    color: "#EF4444" },
                      ].map((b) => (
                        <div key={b.label} className="flex items-center gap-3">
                          <span className="text-[10px] text-fg-muted w-12 shrink-0">{b.label}</span>
                          <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: b.color }}
                              initial={{ width: 0 }}
                              animate={{ width: `${b.val}%` }}
                              transition={{ duration: 0.45, ease: [0.16,1,0.3,1] }}
                            />
                          </div>
                          <span className="text-[10px] font-mono text-fg-primary w-8 text-right">{b.val}%</span>
                        </div>
                      ))}
                    </div>

                    {/* Close hint */}
                    <div className="mt-4 text-[10px] text-fg-disabled text-center">
                      Click stripe again to close
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scale */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-[10px] font-mono text-fg-muted">Cool / Dry</span>
          <div
            className="flex-1 h-2 rounded-full"
            style={{ background: "linear-gradient(to right,#08306B,#3182BD,#9ECAE1,#C6DBEF,#FCAE91,#FB6A4A,#DE2D26,#67000D)" }}
          />
          <span className="text-[10px] font-mono text-fg-muted">Extreme</span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-8 md:px-16 lg:px-20 py-4 border-t border-white/[0.06] text-[10px] font-mono text-fg-muted flex gap-4 flex-wrap">
        <span>Sources: IMD · CWC · NDMA · NDRF historical records</span>
        <span className="text-fg-disabled">·</span>
        <span>Baseline: 1972–2000</span>
      </div>
    </section>
  );
}
