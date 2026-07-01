import { useState, useEffect } from "react";
import { Terminal, Clock, ShieldCheck, Cpu } from "lucide-react";
import { CITIES } from "./data";
import { CityData, CameraFeed } from "./types";
import CommandPalette from "./components/CommandPalette";
import CityBriefing from "./components/CityBriefing";
import CCTVMonitor from "./components/CCTVMonitor";

export default function App() {
  const [selectedCity, setSelectedCity] = useState<CityData>(CITIES[0]);
  const [selectedCamera, setSelectedCamera] = useState<CameraFeed>(CITIES[0].cameras[0]);

  // Initialize narrativeCache with New York default for instant first-paint rendering
  const [narrativeCache, setNarrativeCache] = useState<Record<string, string>>({
    "new-york": "New York is operating primarily as a global finance and services hub today, supported by strong commuter activity, tourism, and financial market participation."
  });
  const [loadingNarrative, setLoadingNarrative] = useState(false);

  // Real-time UTC global clock at top
  const [systemUtc, setSystemUtc] = useState("");

  useEffect(() => {
    const updateUtc = () => {
      const now = new Date();
      setSystemUtc(now.toUTCString().replace("GMT", "UTC"));
    };
    updateUtc();
    const interval = setInterval(updateUtc, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sync active camera when city is switched
  const handleSelectCity = (city: CityData) => {
    setSelectedCity(city);
    setSelectedCamera(city.cameras[0]);
    // Smooth transition: keep live mode state or let it refresh nicely
  };

  // Fetch or retrieve from cache the daily narrative for the active city
  useEffect(() => {
    const fetchNarrative = async () => {
      if (narrativeCache[selectedCity.id]) {
        return;
      }

      setLoadingNarrative(true);
      try {
        const response = await fetch("/api/narrative", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            cityId: selectedCity.id,
            cityName: selectedCity.name,
            activities: selectedCity.activities,
            headlines: selectedCity.headlines
          }),
        });
        
        if (!response.ok) {
          throw new Error("API Route Failure");
        }
        
        const data = await response.json();
        if (data.narrative) {
          setNarrativeCache((prev) => ({
            ...prev,
            [selectedCity.id]: data.narrative,
          }));
        }
      } catch (err) {
        console.error("Narrative API failed, using client database:", err);
        // Fallback local match
        const localFallbacks: Record<string, string> = {
          "new-york": "New York is operating primarily as a global finance and services hub today, supported by strong commuter activity, tourism, and financial market participation.",
          "chicago": "Chicago is functioning today as a high-volume derivatives trade and continental logistics corridor, driven by heavy agricultural futures volume and Metra commuter flow.",
          "los-angeles": "Los Angeles is functioning as a West Coast trans-pacific shipping and entertainment media hub, powered by Port of LA throughput and major tech negotiations.",
          "houston": "Houston is operating as a global energy and industrial logistics center, characterized by high container shipping draft rates and active medical research scaling.",
          "miami": "Miami is functioning as a financial gateway and luxury tourism hub, powered by high venture capital activities in Brickell and passenger processing at Port Miami."
        };
        setNarrativeCache((prev) => ({
          ...prev,
          [selectedCity.id]: localFallbacks[selectedCity.id] || localFallbacks["new-york"]
        }));
      } finally {
        setLoadingNarrative(false);
      }
    };

    fetchNarrative();
  }, [selectedCity.id]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col selection:bg-emerald-950 selection:text-emerald-400 font-mono">
      
      {/* OS GLOBAL SYSTEM BAR (Monolithic terminal style) */}
      <header id="os-system-bar" className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40 px-4 py-2.5 flex items-center justify-between text-[11px] text-zinc-500">
        <div className="flex items-center space-x-3.5">
          <div className="flex items-center space-x-1.5 text-zinc-200">
            <Cpu size={12} className="text-emerald-400 animate-pulse" />
            <span className="font-bold tracking-wider">AMERICAN CITIES OS</span>
          </div>
          <span className="text-zinc-800">|</span>
          <span className="hidden sm:inline">CONSOLE v3.4.1</span>
          <span className="text-zinc-800 hidden sm:inline">|</span>
          <span className="text-emerald-500/80">NODE_STATUS: ONLINE</span>
        </div>

        <div className="flex items-center space-x-3">
          <Clock size={11} className="text-zinc-600" />
          <span id="utc-clock" className="text-zinc-400 tabular-nums">
            {systemUtc || "LOADING UTC..."}
          </span>
          <span className="text-zinc-800">|</span>
          <div className="flex items-center space-x-1 text-zinc-400">
            <ShieldCheck size={12} className="text-emerald-500" />
            <span className="text-[10px] uppercase">SECURE_LINK</span>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT WRAPPER */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6 flex flex-col space-y-6">
        
        {/* Search Command Section */}
        <section id="system-search-bar" className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-zinc-950 border border-zinc-900 p-4">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              MUNICIPAL VECTOR CONTROL
            </h2>
            <p className="text-[10px] text-zinc-600">
              INDEX AND QUERY COMMAND COMMAND PALETTE FOR METROPOLITAN REGIONS
            </p>
          </div>
          
          <CommandPalette
            selectedCity={selectedCity}
            onSelectCity={handleSelectCity}
          />
        </section>

        {/* 2-Column Bloomberg Intelligence Center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT COLUMN: Intelligence briefing, header, headlines (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <CityBriefing
              city={selectedCity}
              narrative={narrativeCache[selectedCity.id] || "Retrieving latest satellite intelligence..."}
              loadingNarrative={loadingNarrative}
            />
          </div>

          {/* RIGHT COLUMN: Live Monitor Controls (5 cols) */}
          <div className="lg:col-span-5 h-full">
            <CCTVMonitor
              city={selectedCity}
              selectedCamera={selectedCamera}
              onSelectCamera={setSelectedCamera}
            />
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer id="system-footer" className="border-t border-zinc-900 py-4 mt-12 text-center text-[10px] text-zinc-600 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>AMERICAN CITIES OPERATING SYSTEM // ALL LOGS RECORDED FOR INTEL</span>
          <span className="text-emerald-500/50">CRAFTED IN MONOCHROME // ZERO TRACKING COOKIES</span>
        </div>
      </footer>
    </div>
  );
}
