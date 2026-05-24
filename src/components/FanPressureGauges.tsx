import React from "react";
import { Match, MatchStats } from "../types";
import { MoveLeft, MoveRight, Flame, Skull, Compass, Zap } from "lucide-react";

interface FanPressureGaugesProps {
  match: Match;
  stats: MatchStats | null;
}

export function FanPressureGauges({ match, stats }: FanPressureGaugesProps) {
  // Baselines if stats stream isn't loaded yet
  const pressureA = stats?.team_a_stats.fan_pressure ?? 45;
  const pressureB = stats?.team_b_stats.fan_pressure ?? 40;

  const domA = stats?.team_a_stats.dominant_emotion ?? "hope";
  const domB = stats?.team_b_stats.dominant_emotion ?? "hope";

  const commentCountA = stats?.team_a_stats.comment_count ?? 12;
  const commentCountB = stats?.team_b_stats.comment_count ?? 10;

  // Dominant emotion translation mapper with spicier visual icons
  const emotionMap: Record<string, string> = {
    joy: "😂 JOY",
    rage: "😡 RAGE MODE",
    panic: "😱 PANIC MODE",
    hope: "🙏 HOPEFUL",
    frustration: "😤 FRUSTRATED",
    disbelief: "🤯 DISBELIEF",
    celebration: "🎉 CELEBRATING",
    anxiety: "😰 ANXIOUS"
  };

  const getPressureColor = (val: number) => {
    if (val >= 85) return "#EF4444"; // Vivid Red
    if (val >= 60) return "#F59E0B"; // Amber Yellow
    return "#10B981"; // Emerald Green
  };

  const colorA = getPressureColor(pressureA);
  const colorB = getPressureColor(pressureB);

  // SVG parameters for semicircular gauge
  const radius = 50;
  const strokeWidth = 9;
  const circumference = Math.PI * radius; // Pi * r ~ 157.08

  // Calculate Dashoffset
  const offsetA = circumference - (pressureA / 100) * circumference;
  const offsetB = circumference - (pressureB / 100) * circumference;

  // Determine needle rotation angle: 0% pressure is -90deg, 100% is 90deg
  const angleA = -90 + (pressureA / 100) * 180;
  const angleB = -90 + (pressureB / 100) * 180;

  // Direction logic for sports stadium momentum shifts
  const isAOverB = pressureA < pressureB; // lower pressure typically means more positive/dominant comments
  const momentumTeamName = stats?.momentum_team ?? "Neutral";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
      <div className="lg:col-span-12 flex justify-between items-center mb-1">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
          <Compass className="h-4 w-4 text-white/50" />
          <span>Live Fan Pressure & Momentum Engine</span>
        </h3>
        
        {/* Dynamic status helper */}
        <div className="text-[10px] uppercase font-mono text-white/40 tracking-wider">
          rolling statistics (last 20 fan comments analyzed)
        </div>
      </div>

      {/* Team A Gauge Card */}
      <div className="lg:col-span-5 glass-panel rounded-2xl p-6 flex flex-col items-center justify-between min-h-[300px]">
        {/* Card header */}
        <div className="w-full flex justify-between items-center pb-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{match.team_a.emoji}</span>
            <span className="font-bold text-sm text-gray-200 line-clamp-1">{match.team_a.name}</span>
          </div>
          <span className="text-xs font-mono text-gray-500">{commentCountA} Comments</span>
        </div>

        {/* Semicircular SVG Gauge */}
        <div className={`relative flex items-center justify-center w-full max-w-[240px] mt-4 aspect-[2/1] ${pressureA >= 85 ? "panic-shake" : ""}`}>
          <svg viewBox="0 0 120 70" className="w-full h-full overflow-visible">
            {/* Background arc */}
            <path
              d="M 10 60 A 50 50 0 0 1 110 60"
              fill="none"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Active filled progress arc */}
            <path
              d="M 10 60 A 50 50 0 0 1 110 60"
              fill="none"
              stroke={colorA}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offsetA}
              className="transition-all duration-700 ease-out"
            />
            {/* Center Pivot Point */}
            <circle cx="60" cy="60" r="5" fill="#f1f3f9" />
            
            {/* Needle indicator */}
            <g transform={`translate(60,60) rotate(${angleA})`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-48"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="transition-transform duration-700 ease-out"
              />
            </g>
          </svg>

          {/* Absolute metrics readout overlays */}
          <div className="absolute bottom-1 flex flex-col items-center">
            <span className="text-2xl md:text-3.5xl font-bold font-rajdhani tracking-tight text-white m-0">
              {pressureA}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-0.5">
              Pressure index
            </span>
          </div>

          {/* Danger shaker overlay */}
          {pressureA >= 85 && (
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] bg-red-500/10 border border-red-500/30 text-rose-400 font-bold uppercase animate-pulse flex items-center gap-1">
              <Flame className="h-2.5 w-2.5" />
              <span>Panic Mode</span>
            </div>
          )}
        </div>

        {/* Emotion Indicator Badges */}
        <div className="w-full text-center mt-4">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold text-xs tracking-wide uppercase transition-all ${
            pressureA >= 85
              ? "bg-red-500/10 border-red-500/30 text-red-400"
              : (pressureA >= 60 ? "bg-amber-500/10 border-amber-500/20 text-amber-300" : "bg-emerald-500/10 border-emerald-500/15 text-emerald-400")
          }`}>
            <span>{emotionMap[domA] || domA.toUpperCase()}</span>
          </div>

          <p className="text-[10px] font-mono text-gray-500 mt-2">
            Trend: {pressureA > 75 ? "⬆ Rising Tension" : (pressureA < 40 ? "⬇ Cool & Relaxed" : "➡ Stable Rhythm")}
          </p>
        </div>
      </div>

      {/* Center Momentum & Pulse Card */}
      <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center gap-4 glass-panel rounded-2xl p-4 text-center">
        <div className="flex flex-col items-center justify-center min-h-[140px] flex-1 lg:flex-initial">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Momentum Leader</span>
          
          <div className="h-16 w-16 rounded-full bg-white/5 border border-white/5 flex items-center justify-center relative shadow-[0_0_15px_rgba(255,255,255,0.03)] overflow-hidden">
            <div className="absolute inset-0 bg-white/[0.01]" />
            <div className="relative font-bold text-2xl select-none filter drop-shadow">
              {momentumTeamName === match.team_a.name ? match.team_a.emoji : (momentumTeamName === match.team_b.name ? match.team_b.emoji : "⚖️")}
            </div>
          </div>

          {/* Simple dynamic Arrow pointing at winner */}
          <div className="flex gap-2.5 mt-3 text-white">
            {momentumTeamName === match.team_a.name ? (
              <div className="flex flex-col items-center animate-pulse">
                <MoveLeft className="h-5 w-5 text-amber-400" />
                <span className="text-[9px] font-mono text-amber-300 font-bold uppercase mt-1">Left Wing</span>
              </div>
            ) : momentumTeamName === match.team_b.name ? (
              <div className="flex flex-col items-center animate-pulse">
                <MoveRight className="h-5 w-5 text-emerald-400" />
                <span className="text-[9px] font-mono text-emerald-300 font-bold uppercase mt-1">Right Wing</span>
              </div>
            ) : (
              <span className="text-[10px] font-mono text-gray-400 uppercase">Equally Matched</span>
            )}
          </div>
        </div>

        {/* Pulse Heartbeat graphic */}
        <div className="border-t border-dashed border-white/5 pt-3 w-full hidden lg:block">
          <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">Pulse Resonance</span>
          <div className="flex items-center justify-center gap-1 mt-2.5">
            {[1, 2, 3, 4, 3, 2, 5, 2, 1].map((val, idx) => {
              const pulseHeight = val * 3;
              return (
                <div
                  key={idx}
                  className={`w-0.5 rounded-full transition-all duration-300 ease-in-out ${
                    momentumTeamName !== "Neutral" ? "bg-emerald-400 animate-pulse" : "bg-gray-600"
                  }`}
                  style={{
                    height: `${pulseHeight}px`,
                    animationDelay: `${idx * 150}ms`
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Team B Gauge Card */}
      <div className="lg:col-span-5 glass-panel rounded-2xl p-6 flex flex-col items-center justify-between min-h-[300px]">
        {/* Card header */}
        <div className="w-full flex justify-between items-center pb-2 border-b border-white/5">
          <div className="flex flex-row-reverse items-center gap-2">
            <span className="text-2xl">{match.team_b.emoji}</span>
            <span className="font-bold text-sm text-gray-200 line-clamp-1">{match.team_b.name}</span>
          </div>
          <span className="text-xs font-mono text-gray-500">{commentCountB} Comments</span>
        </div>

        {/* Semicircular SVG Gauge */}
        <div className={`relative flex items-center justify-center w-full max-w-[240px] mt-4 aspect-[2/1] ${pressureB >= 85 ? "panic-shake" : ""}`}>
          <svg viewBox="0 0 120 70" className="w-full h-full overflow-visible">
            {/* Background arc */}
            <path
              d="M 10 60 A 50 50 0 0 1 110 60"
              fill="none"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Active filled progress arc */}
            <path
              d="M 10 60 A 50 50 0 0 1 110 60"
              fill="none"
              stroke={colorB}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offsetB}
              className="transition-all duration-700 ease-out"
            />
            {/* Center Pivot Point */}
            <circle cx="60" cy="60" r="5" fill="#f1f3f9" />
            
            {/* Needle indicator */}
            <g transform={`translate(60,60) rotate(${angleB})`}>
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="-48"
                stroke="#ffffff"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="transition-transform duration-700 ease-out"
              />
            </g>
          </svg>

          {/* Absolute metrics readout overlays */}
          <div className="absolute bottom-1 flex flex-col items-center">
            <span className="text-2xl md:text-3.5xl font-bold font-rajdhani tracking-tight text-white m-0">
              {pressureB}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mt-0.5">
              Pressure index
            </span>
          </div>

          {/* Danger shaker overlay */}
          {pressureB >= 85 && (
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] bg-red-500/10 border border-red-500/30 text-rose-400 font-bold uppercase animate-pulse flex items-center gap-1">
              <Flame className="h-2.5 w-2.5" />
              <span>Panic Mode</span>
            </div>
          )}
        </div>

        {/* Emotion Indicator Badges */}
        <div className="w-full text-center mt-4">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-semibold text-xs tracking-wide uppercase transition-all ${
            pressureB >= 85
              ? "bg-red-500/10 border-red-500/30 text-red-400"
              : (pressureB >= 60 ? "bg-amber-500/10 border-amber-500/20 text-text-amber-300" : "bg-emerald-500/10 border-emerald-500/15 text-emerald-400")
          }`}>
            <span>{emotionMap[domB] || domB.toUpperCase()}</span>
          </div>

          <p className="text-[10px] font-mono text-gray-500 mt-2">
            Trend: {pressureB > 75 ? "⬆ Rising Tension" : (pressureB < 40 ? "⬇ Cool & Relaxed" : "➡ Stable Rhythm")}
          </p>
        </div>
      </div>
    </div>
  );
}
