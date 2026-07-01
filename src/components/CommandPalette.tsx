import React, { useState, useEffect, useRef } from "react";
import { Search, Terminal, Globe } from "lucide-react";
import { CityData } from "../types";
import { CITIES } from "../data";

interface CommandPaletteProps {
  selectedCity: CityData;
  onSelectCity: (city: CityData) => void;
}

export default function CommandPalette({
  selectedCity,
  onSelectCity
}: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter cities based on search
  const filteredCities = CITIES.filter(
    (city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.subName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle outside click to close palette
  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // Keyboard shortcut Ctrl+K to focus search
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Handle keyboard navigation within the dropdown list
  const handleKeyDownList = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev < filteredCities.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredCities.length - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredCities[selectedIndex]) {
        onSelectCity(filteredCities[selectedIndex]);
        setSearchQuery("");
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }
  };

  return (
    <div
      id="city-search-container"
      ref={containerRef}
      className="relative w-full max-w-xl"
    >
      {/* Search Input Bar */}
      <div className="relative flex items-center bg-zinc-950 border border-zinc-800 rounded-none focus-within:border-emerald-500 transition-colors duration-150 shadow-md">
        <div className="pl-3 text-zinc-500">
          <Terminal size={14} className="text-zinc-400" />
        </div>
        <input
          id="command-palette-input"
          ref={inputRef}
          type="text"
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 pl-2 pr-10 py-2.5 text-xs font-mono outline-none focus:ring-0"
          placeholder="SEARCH AMERICAN CITIES (Press Ctrl+K) ..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setSelectedIndex(0);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDownList}
        />
        {/* Shortcut tag */}
        <div className="absolute right-3 hidden sm:flex items-center space-x-1.5 pointer-events-none text-[9px] font-mono text-zinc-600 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5">
          <span>CTRL</span>
          <span>+</span>
          <span>K</span>
        </div>
      </div>

      {/* Quick Access City Shortcuts (Monochrome Pills) */}
      <div className="flex flex-wrap gap-1.5 mt-2.5">
        <span className="text-[10px] uppercase tracking-wider text-zinc-600 font-mono py-1">
          Quick:
        </span>
        {CITIES.map((city) => {
          const isSelected = city.id === selectedCity.id;
          return (
            <button
              id={`quick-select-${city.id}`}
              key={city.id}
              onClick={() => {
                onSelectCity(city);
                setIsOpen(false);
              }}
              className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border transition-all duration-100 ${
                isSelected
                  ? "bg-emerald-950/20 text-emerald-400 border-emerald-500/50"
                  : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700"
              }`}
            >
              {city.id === "new-york" ? "NYC" : city.id.replace("-", " ")}
            </button>
          );
        })}
      </div>

      {/* Autocomplete Dropdown */}
      {isOpen && (
        <div
          id="command-palette-results"
          className="absolute left-0 right-0 mt-1 z-50 bg-zinc-950 border border-zinc-800 rounded-none shadow-2xl divide-y divide-zinc-900 max-h-60 overflow-y-auto"
        >
          {filteredCities.length > 0 ? (
            filteredCities.map((city, idx) => {
              const isCurrent = idx === selectedIndex;
              const isSelected = city.id === selectedCity.id;
              return (
                <div
                  id={`search-item-${city.id}`}
                  key={city.id}
                  className={`flex items-center justify-between px-3.5 py-2.5 cursor-pointer font-mono text-xs transition-colors duration-100 ${
                    isCurrent
                      ? "bg-zinc-900 text-zinc-100"
                      : "text-zinc-400 hover:bg-zinc-900/50"
                  }`}
                  onClick={() => {
                    onSelectCity(city);
                    setSearchQuery("");
                    setIsOpen(false);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <div className="flex items-center space-x-2.5">
                    <Globe
                      size={12}
                      className={
                        isSelected ? "text-emerald-400" : "text-zinc-500"
                      }
                    />
                    <div>
                      <div className="font-medium text-zinc-200">
                        {city.name}
                      </div>
                      <div className="text-[10px] text-zinc-500 font-sans">
                        {city.subName}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] text-zinc-600">
                      {city.population}
                    </span>
                    {isSelected && (
                      <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-1">
                        ACTIVE
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-3.5 text-center text-zinc-600 font-mono text-xs">
              NO CITIES FOUND FOR &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      )}
    </div>
  );
}
