import React, { useState } from "react";
import { Match } from "../types";
import { MapPin, Zap, RefreshCcw, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface MatchSelectorProps {
  matches: Match[];
  selectedMatchId: string | null;
  onSelectMatch: (matchId: string) => void;
}

export function MatchSelector({ matches, selectedMatchId, onSelectMatch }: MatchSelectorProps) {
  const [activeTab, setActiveTab] = useState<string>("All");

  const sports = [
    { name: "All", emoji: "🌐", color: "from-teal-400 to-emerald-500", shadow: "shadow-teal-500/10" },
    { name: "Football", emoji: "⚽", color: "from-sky-400 to-teal-500", shadow: "shadow-teal-500/10" },
    { name: "Cricket", emoji: "🏏", color: "from-amber-400 to-orange-500", shadow: "shadow-orange-500/10" },
    { name: "Basketball", emoji: "🏀", color: "from-orange-500 to-red-500", shadow: "shadow-red-500/10" },
    { name: "Tennis", emoji: "🎾", color: "from-emerald-400 to-green-500", shadow: "shadow-emerald-500/10" },
    { name: "Formula 1", emoji: "🏎️", color: "from-rose-500 to-red-600", shadow: "shadow-red-600/10" }
  ];

  const filteredMatches = activeTab === "All"
    ? matches
    : matches.filter(m => m.sport.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2.5 mb-6 border-b border-white/5 pb-4">
        {sports.map(sport => {
          const isActive = activeTab === sport.name;
          return (
            <button
              key={sport.name}
              onClick={() => setActiveTab(sport.name)}
              id={`tab-${sport.name.toLowerCase().replace(" ", "-")}`}
              className={`relative px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-extrabold font-rajdhani transition-all duration-300 transform active:scale-95 cursor-pointer border ${
                isActive
                  ? `bg-gradient-to-r ${sport.color} text-white border-transparent ${sport.shadow} shadow-lg scale-[1.03]`
                  : "bg-white/[0.02] border-white/5 text-gray-400 hover:text-white hover:bg-white/5 hover:border-white/10"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-sm leading-none">{sport.emoji}</span>
                <span>{sport.name}</span>
              </span>
              {isActive && (
                <motion.span
                  layoutId="activeTabIndicator"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-white rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Grid of Matches */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredMatches.map(match => {
            const isSelected = selectedMatchId === match.id;
            const sportTheme = sports.find(s => s.name === match.sport) || sports[0];

            return (
              <motion.div
                key={match.id}
                id={`match-card-${match.id}`}
                onClick={() => onSelectMatch(match.id)}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{
                  opacity: 1,
                  scale: isSelected ? 1.02 : 1,
                  y: 0,
                  borderColor: isSelected ? "rgba(20, 184, 166, 0.35)" : "rgba(255, 255, 255, 0.05)",
                  backgroundColor: isSelected ? "rgba(12, 15, 23, 0.95)" : "rgba(12, 15, 23, 0.55)",
                }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                whileHover={{
                  y: -5,
                  borderColor: isSelected ? "rgba(20, 184, 166, 0.5)" : "rgba(255, 255, 255, 0.12)",
                }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className={`relative cursor-pointer rounded-2xl p-6 glass-panel flex flex-col justify-between overflow-hidden transition-all group border-l-[3px] ${
                  isSelected ? "border-l-teal-400 shadow-[0_10px_30px_rgba(20,184,166,0.06)]" : "border-l-teal-500/20"
                }`}
              >
                {/* Visual sport-specific glow background */}
                <div className={`absolute top-0 right-0 h-28 w-28 rounded-full bg-gradient-to-br ${sportTheme.color} opacity-[0.02] filter blur-2xl group-hover:opacity-[0.05] transition-opacity duration-300 pointer-events-none`} />

                {/* Card Top Information */}
                <div className="flex justify-between items-center mb-5 relative z-10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-teal-300 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-mono">
                    <span className="text-xs leading-none">{match.sport_emoji}</span>
                    <span>{match.sport}</span>
                  </span>

                  <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                    </span>
                    <span className="text-[9px] font-black text-red-400 uppercase tracking-widest font-mono shrink-0 select-none">
                      {match.status}
                    </span>
                  </div>
                </div>

                {/* Contestant Teams & Score Center Column */}
                <div className="flex items-center justify-between my-3 relative z-10">
                  {/* Team A */}
                  <div className="flex flex-col items-center flex-1 text-center min-w-0">
                    <span className="text-3.5xl mb-1.5 filter drop-shadow hover:scale-110 transition-transform duration-200" role="img" aria-label={match.team_a.name}>
                      {match.team_a.emoji}
                    </span>
                    <span className="text-xs font-black tracking-wide text-gray-200 uppercase truncate w-full px-1">
                      {match.team_a.name}
                    </span>
                  </div>

                  {/* Dynamic Interactive Dashboard Score Box */}
                  <div className="px-3.5 py-2.5 bg-[#04060a] rounded-xl border border-white/5 text-center flex flex-col justify-center min-w-[85px] mx-2 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)] relative group-hover:border-white/10 transition-colors">
                    <span className="text-xl font-extrabold sports-digits text-white tracking-widest flex justify-center items-center drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                      {match.score_a}<span className="text-white/30 text-base mx-0.5">:</span>{match.score_b}
                    </span>
                    <span className="text-[9px] text-zinc-400 font-mono tracking-widest uppercase mt-0.5 block scale-90">
                      {match.sport === "Formula 1" ? "LAP" : (match.sport === "Cricket" ? "OVERS" : "MINUTE")}
                    </span>

                    {/* Active minute indicator overlay */}
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-teal-500 text-black text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider scale-90 font-mono shadow-[0_2px_8px_rgba(20,184,166,0.5)]">
                      {match.minute}'
                    </div>
                  </div>

                  {/* Team B */}
                  <div className="flex flex-col items-center flex-1 text-center min-w-0">
                    <span className="text-3.5xl mb-1.5 filter drop-shadow hover:scale-110 transition-transform duration-200" role="img" aria-label={match.team_b.name}>
                      {match.team_b.emoji}
                    </span>
                    <span className="text-xs font-black tracking-wide text-gray-200 uppercase truncate w-full px-1">
                      {match.team_b.name}
                    </span>
                  </div>
                </div>

                {/* Match Venue Details Block */}
                <div className="mt-5 pt-4 border-t border-white/5 text-xs text-gray-400 flex flex-col gap-2 relative z-10">
                  <span className="flex items-center gap-1.5 text-[10px] text-gray-300 font-medium uppercase tracking-wider font-sans">
                    <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                    <span className="line-clamp-1">{match.venue}</span>
                  </span>
                  <p className="line-clamp-2 text-gray-500 text-[11px] leading-relaxed italic font-sans pl-0.5">
                    "{match.context}"
                  </p>
                </div>

                {/* Connected / Selected Pill Indicator */}
                {isSelected && (
                  <div className="absolute top-2 right-2 flex items-center justify-center p-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
                    <Zap className="h-3.5 w-3.5 animate-pulse" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

