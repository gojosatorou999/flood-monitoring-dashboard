"use client";

import { useState, useEffect, useCallback } from "react";
import DashboardTopBar from "@/components/dashboard/DashboardTopBar";
import StatusBar from "@/components/StatusBar";
import KPIStrip from "@/components/dashboard/KPIStrip";
import TelemetryTable from "@/components/dashboard/TelemetryTable";
import type { DistrictReading } from "@/components/dashboard/TelemetryTable";
import VoiceBotPanel from "@/components/dashboard/VoiceBotPanel";
import MapPanel from "@/components/dashboard/MapPanel";
import AlertsFeed from "@/components/dashboard/AlertsFeed";

export default function ProductPage() {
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
      <DashboardTopBar clock={clock} activeAlerts={criticalDistrict ? 142 : 84} />

      {/* Live KPI Hero */}
      <KPIStrip />

      {/* 60/40 Operations Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6 p-6 min-h-0">
        {/* LEFT 60% */}
        <div className="flex flex-col gap-6 min-w-0 min-h-0">
          <TelemetryTable onCriticalAlert={handleCriticalAlert} />
          <MapPanel />
        </div>
        {/* RIGHT 40% */}
        <div className="flex flex-col gap-6 min-w-0">
          <VoiceBotPanel criticalDistrict={criticalDistrict} />
          <AlertsFeed />
        </div>
      </main>

      <StatusBar
        clock={clock}
        ingestRate={Math.round(ingestRate * 10) / 10}
        activeAlerts={criticalDistrict ? 142 : 84}
      />
    </div>
  );
}
