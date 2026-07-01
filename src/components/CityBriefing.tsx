import { useState, useEffect } from "react";
import { Landmark, Activity, BookOpen, AlertTriangle, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { CityData } from "../types";

interface CityBriefingProps {
  city: CityData;
  narrative: string;
  loadingNarrative: boolean;
}

export default function CityBriefing({
  city,
  narrative,
  loadingNarrative
}: CityBriefingProps) {
  // Local time clock
  const [localTime, setLocalTime] = useState("");
  const [expandedHeadline, setExpandedHeadline] = useState<number | null>(null);

  // Map city IDs to IANA timezones
  const getTimezone = (id: string) => {
    switch (id) {
      case "new-york":
        return "America/New_York";
      case "miami":
        return "America/New_York";
      case "chicago":
        return "America/Chicago";
      case "houston":
        return "America/Chicago";
      case "los-angeles":
        return "America/Los_Angeles";
      default:
        return "UTC";
    }
  };

  useEffect(() => {
    const tz = getTimezone(city.id);
    const updateTime = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        });
        setLocalTime(formatter.format(now));
      } catch (err) {
        setLocalTime(new Date().toLocaleTimeString());
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [city.id]);

  const toggleHeadline = (idx: number) => {
    setExpandedHeadline(expandedHeadline === idx ? null : idx);
  };

  return (
    <div id="city-briefing-pane" className="space-y-6 text-zinc-300">
      {/* 1. CITY HEADER */}
      <section id="section-city-header" className="border-b border-zinc-900 pb-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h1 id="city-title" className="text-2xl font-bold tracking-tight text-zinc-100 font-mono">
            {city.name}
          </h1>
          <span id="city-subname" className="text-xs text-zinc-500 font-sans font-medium">
            {city.subName}
          </span>
        </div>

        {/* Real-time system stats row */}
        <div className="flex items-center space-x-3 mt-1.5 text-[10px] font-mono text-zinc-500">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
          <span>SYSTEM ACTIVE [OK]</span>
          <span className="text-zinc-850">|</span>
          <span>SECURE BRIEFING</span>
          <span className="text-zinc-850">|</span>
          <span className="text-zinc-400">LOCAL: {localTime}</span>
        </div>

        {/* Metric Grid (Bloomberg Terminal style) */}
        <div id="city-metrics-grid" className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
          {/* Weather */}
          <div className="bg-zinc-950 border border-zinc-900 p-3 font-mono">
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider">01 // WEATHER</div>
            <div className="text-xs text-zinc-200 mt-1.5 leading-snug">{city.weather}</div>
          </div>
          {/* Population */}
          <div className="bg-zinc-950 border border-zinc-900 p-3 font-mono">
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider">02 // POPULATION</div>
            <div className="text-sm font-semibold text-zinc-100 mt-1.5">{city.population}</div>
            <div className="text-[9px] text-zinc-600 mt-0.5">Municipal Core</div>
          </div>
          {/* Metro Population */}
          <div className="bg-zinc-950 border border-zinc-900 p-3 font-mono">
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider">03 // METRO POP</div>
            <div className="text-sm font-semibold text-zinc-100 mt-1.5">{city.metroPopulation}</div>
            <div className="text-[9px] text-zinc-600 mt-0.5">Urban Agglomeration</div>
          </div>
          {/* GDP */}
          <div className="bg-zinc-950 border border-zinc-900 p-3 font-mono">
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider">04 // GDP METRIC</div>
            <div className="text-sm font-semibold text-zinc-100 mt-1.5">{city.gdp}</div>
            <div className="text-[9px] text-zinc-600 mt-0.5">Gross Product</div>
          </div>
        </div>
      </section>

      {/* 2. LEADERSHIP */}
      <section id="section-leadership" className="bg-zinc-950 border border-zinc-900 p-4">
        <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
          <Landmark size={12} className="text-zinc-500" />
          <span>LEADERSHIP METRICS</span>
        </div>
        <div className="grid grid-cols-2 gap-4 font-mono">
          <div className="border-l-2 border-zinc-800 pl-3.5 py-0.5">
            <div className="text-[9px] text-zinc-500 uppercase tracking-wider">State Governor</div>
            <div className="text-xs font-medium text-zinc-200 mt-1">{city.governor}</div>
          </div>
          <div className="border-l-2 border-zinc-700 pl-3.5 py-0.5">
            <div className="text-[9px] text-zinc-500 uppercase tracking-wider text-zinc-400">Municipal Mayor</div>
            <div className="text-xs font-medium text-zinc-200 mt-1">{city.mayor}</div>
          </div>
        </div>
      </section>

      {/* DAILY NARRATIVE (Gemini API Integration) */}
      <section id="section-daily-narrative" className="border-b border-zinc-900 pb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center space-x-1.5">
            <Sparkles size={12} className="text-zinc-400" />
            <span>DAILY INTELLIGENCE STORY</span>
          </div>
          {loadingNarrative ? (
            <span className="text-[9px] font-mono text-zinc-500 animate-pulse">GENERATING SUMMARY...</span>
          ) : (
            <span className="text-[9px] font-mono text-zinc-600">LIVE FEED</span>
          )}
        </div>

        <div className="bg-zinc-950 border border-zinc-900 p-4 font-mono text-xs leading-relaxed text-zinc-300 relative overflow-hidden">
          {/* Subtle decoration to look like terminal window */}
          <div className="absolute top-0 right-0 p-1 text-[8px] text-zinc-800 select-none">OS.NARRATIVE.v1</div>
          
          {loadingNarrative ? (
            <div className="space-y-2">
              <div className="h-4 bg-zinc-900 rounded-none w-3/4 animate-pulse"></div>
              <div className="h-4 bg-zinc-900 rounded-none w-1/2 animate-pulse"></div>
            </div>
          ) : (
            <div className="relative">
              <span className="text-zinc-500 mr-1">&gt;</span>
              {narrative}
            </div>
          )}
        </div>
      </section>

      {/* SIDE-BY-SIDE EQUAL BUBBLES SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* 3. TODAY'S ACTIVITIES */}
        <section id="section-activities" className="space-y-3 bg-zinc-950 border border-zinc-900 p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center space-x-1.5 border-b border-zinc-900 pb-2 mb-3">
              <Activity size={12} className="text-zinc-500" />
              <span>TODAY&apos;S CHRONICLE ACTIVITIES</span>
            </div>
            <div className="space-y-2">
              {city.activities.map((activity, idx) => (
                <div
                  id={`activity-item-${idx}`}
                  key={idx}
                  className="bg-zinc-950 border border-zinc-900/60 p-2.5 flex items-center justify-between hover:border-zinc-800 transition-colors duration-100 font-mono text-[11px]"
                >
                  <div className="flex items-start space-x-2">
                    <span className="text-zinc-500 font-bold">•</span>
                    <span className="text-zinc-300 leading-snug">{activity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-[9px] text-zinc-600 font-mono mt-4 text-right">
            [ CHRONICLE ENDPOINTS // METRIC SECURE ]
          </div>
        </section>

        {/* 4. TOP HEADLINES */}
        <section id="section-headlines" className="space-y-3 bg-zinc-950 border border-zinc-900 p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center space-x-1.5 border-b border-zinc-900 pb-2 mb-3">
              <BookOpen size={12} className="text-zinc-500" />
              <span>TOP RAW HEADLINES</span>
            </div>
            <div className="space-y-2">
              {city.headlines.map((headline, idx) => {
                const isExpanded = expandedHeadline === idx;
                return (
                  <div
                    id={`headline-item-${idx}`}
                    key={idx}
                    onClick={() => toggleHeadline(idx)}
                    className={`border text-[11px] transition-colors duration-100 cursor-pointer font-mono ${
                      isExpanded
                        ? "bg-zinc-900 border-zinc-700"
                        : "bg-zinc-950 border-zinc-900/60 hover:border-zinc-800"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex items-center justify-between p-2 select-none">
                      <div className="flex items-start space-x-2 pr-2">
                        <span className="text-zinc-600 font-mono text-[10px] mt-0.5">[{idx + 1}]</span>
                        <span className="text-zinc-300 hover:text-zinc-100 transition-colors duration-100 leading-snug truncate max-w-[150px] sm:max-w-[220px]">
                          {headline.title}
                        </span>
                      </div>
                      <div className="text-zinc-500 shrink-0">
                        {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                      </div>
                    </div>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="px-2 pb-2.5 pt-1 text-zinc-400 leading-relaxed font-mono text-[10px] border-t border-zinc-900">
                        {headline.detail}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="text-[9px] text-zinc-600 font-mono mt-4 text-right">
            [ RAW FEED TELEMETRY // EXPANDABLE ]
          </div>
        </section>

      </div>

      {/* 5. WHY THIS CITY EXISTS */}
      <section id="section-strategic-analysis" className="bg-zinc-950 border border-zinc-900 p-4 font-mono">
        <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
          <AlertTriangle size={12} className="text-zinc-500" />
          <span>STRATEGIC FOUNDATIONAL PURPOSE</span>
        </div>
        <p className="text-xs leading-relaxed text-zinc-400 italic">
          &ldquo;{city.whyExists}&rdquo;
        </p>
      </section>
    </div>
  );
}
