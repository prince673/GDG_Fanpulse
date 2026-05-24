import React from "react";
import { Match, MatchStats } from "../types";
import { MapPin, Activity, HelpCircle } from "lucide-react";

interface LiveMatchHeaderProps {
  match: Match;
  stats: MatchStats | null;
}

export function LiveMatchHeader({ match, stats }: LiveMatchHeaderProps) {
  const pulseVal = stats?.match_pulse ?? 50;

  const playersList = [
    ...(match.team_a.players || []).map(p => ({ ...p, team: match.team_a.name, emoji: match.team_a.emoji })),
    ...(match.team_b.players || []).map(p => ({ ...p, team: match.team_b.name, emoji: match.team_b.emoji }))
  ];

  // Pulse intensity helper styling
  const getPulseVibeColor = (val: number) => {
    if (val > 80) return "from-red-500 to-amber-500 text-red-400 font-bold drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]";
    if (val > 55) return "from-amber-400 to-emerald-400 text-amber-300 font-semibold";
    return "from-slate-400 to-slate-200 text-slate-300";
  };

  const pulseVibes = getPulseVibeColor(pulseVal);

  return (
    <div className="w-full glass-panel rounded-2xl p-6 mb-6 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-24 -left-20 w-48 h-48 rounded-full bg-white/[0.02] filter blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-20 w-48 h-48 rounded-full bg-white/[0.02] filter blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left Venue info */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl filter drop-shadow">{match.sport_emoji}</span>
            <span className="text-xs uppercase tracking-widest text-gray-400 border border-white/10 px-2.5 py-0.5 rounded-full bg-white/5 font-semibold">
              {match.sport}
            </span>
            <span className="text-xs font-mono text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/10 animate-pulse">
              ● LIVE STATS STREAMING
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-300 text-sm mt-1">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span>{match.venue}</span>
          </div>
        </div>

        {/* Center score details */}
        <div className="flex items-center gap-6 md:gap-10">
          {/* Team A */}
          <div className="flex flex-col items-center md:flex-row gap-2.5 md:gap-4">
            <div className="text-center md:text-right">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center justify-center md:justify-end gap-2">
                <span>{match.team_a.emoji}</span>
                <span>{match.team_a.name}</span>
              </h2>
              <span className="text-xs font-mono text-gray-500">Host Team</span>
            </div>
          </div>

          {/* Huge digits representing active scores */}
          <div className="px-5 py-2.5 bg-white/[0.03] border border-white/5 rounded-xl text-center shadow-inner min-w-[110px]">
            <span className="text-3xl md:text-5xl font-bold font-rajdhani tracking-widest text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.05)]">
              {match.score_a} - {match.score_b}
            </span>
            <div className="text-[10px] uppercase font-bold text-gray-400 mt-1 flex items-center justify-center gap-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
              </span>
              <span>
                {match.sport === "Football" ? `MIN ${match.minute}` : (match.sport === "Formula 1" ? "LAP 78/78" : (match.sport === "Cricket" ? `OVER ${match.minute}.0` : `STAGE ${match.minute}`))}
              </span>
            </div>
          </div>

          {/* Team B */}
          <div className="flex flex-col items-center md:flex-row-reverse gap-2.5 md:gap-4">
            <div className="text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center justify-center md:justify-start gap-2">
                <span>{match.team_b.name}</span>
                <span>{match.team_b.emoji}</span>
              </h2>
              <span className="text-xs font-mono text-gray-500">Opponent Team</span>
            </div>
          </div>
        </div>

        {/* Right Match Pulse Energy Indicator */}
        <div className="flex flex-col items-center lg:items-end w-full lg:w-[220px]">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Activity className="h-4 w-4 text-rose-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Total Arena Pulse</span>
          </div>
          <div className="w-full h-2.5 bg-white/5 border border-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r transition-all duration-700 ease-out ${pulseVibes}`}
              style={{ width: `${pulseVal}%` }}
            />
          </div>
          <div className="flex justify-between w-full mt-1.5 text-[11px] text-gray-500 font-mono">
            <span>Calm</span>
            <span className="font-bold text-white/80 animate-pulse">{pulseVal}% Excitement</span>
            <span>Critical</span>
          </div>
        </div>
      </div>

      {/* Dynamic current context string */}
      <div className="mt-5 pt-3.5 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="text-gray-400 flex items-center gap-2">
          <span className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold">INFO</span>
          <span className="italic">"{match.context}"</span>
        </div>
        
        {/* Active Player feature listing */}
        <div className="text-gray-400 flex items-center gap-2 font-mono">
          <span className="text-right">Commentary Stats Active</span>
          <span className="h-2 w-2 rounded-full bg-teal-400 animate-ping" />
        </div>
      </div>

      {/* Real-time Player Performance Stats Ticker (Marquee) */}
      {playersList.length > 0 && (
        <div className="mt-4 pt-3.5 border-t border-white/5 overflow-hidden relative bg-black/40 rounded-xl px-4 py-2 border border-white/[0.03]">
          <div className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#0c0f17] via-[#0c0f17]/45 to-transparent w-8 z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 bg-gradient-to-l from-[#0c0f17] via-[#0c0f17]/45 to-transparent w-8 z-10 pointer-events-none" />
          
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest text-[#F1C40F] font-black shrink-0 flex items-center gap-1.5 border-r border-white/10 pr-3 font-rajdhani">
              <span className="animate-pulse">⚡</span> PLAYER PERF STATS
            </span>
            
            <div className="flex-1 overflow-hidden relative">
              {/* The sliding marquee element */}
              <div className="animate-marquee whitespace-nowrap flex gap-12 text-xs font-mono text-gray-300">
                <div className="flex items-center gap-12 shrink-0">
                  {playersList.map((player, idx) => (
                    <span key={`a-${idx}`} className="flex items-center gap-2">
                      <span className="text-white/40">{player.emoji}</span>
                      <strong className="text-white font-medium">{player.name}</strong> 
                      <span className="text-gray-400">({player.position})</span>
                      <span className="text-emerald-400 text-[11px] font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10 font-mono">
                        {player.performance_stat}
                      </span>
                    </span>
                  ))}
                </div>
                {/* Duplicate the items to ensure seamless wrapping loop */}
                <div aria-hidden="true" className="flex items-center gap-12 shrink-0">
                  {playersList.map((player, idx) => (
                    <span key={`b-${idx}`} className="flex items-center gap-2">
                      <span className="text-white/40">{player.emoji}</span>
                      <strong className="text-white font-medium">{player.name}</strong> 
                      <span className="text-gray-400">({player.position})</span>
                      <span className="text-emerald-400 text-[11px] font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10 font-mono">
                        {player.performance_stat}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
