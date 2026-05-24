import React, { useEffect, useState } from "react";
import { Match, MatchStats } from "../types";
import { Activity } from "lucide-react";

interface EmotionHeatmapsProps {
  match: Match;
  stats: MatchStats | null;
  lastCommentTeam?: string;
  lastCommentEmotion?: string;
}

export function EmotionHeatmaps({ match, stats, lastCommentTeam, lastCommentEmotion }: EmotionHeatmapsProps) {
  // Local pulsing flash visual overrides on single cell updates
  const [pulseKeyA, setPulseKeyA] = useState<string | null>(null);
  const [pulseKeyB, setPulseKeyB] = useState<string | null>(null);

  useEffect(() => {
    if (lastCommentTeam && lastCommentEmotion) {
      if (lastCommentTeam === match.team_a.name) {
        setPulseKeyA(lastCommentEmotion);
        const timer = setTimeout(() => setPulseKeyA(null), 800);
        return () => clearTimeout(timer);
      } else if (lastCommentTeam === match.team_b.name) {
        setPulseKeyB(lastCommentEmotion);
        const timer = setTimeout(() => setPulseKeyB(null), 800);
        return () => clearTimeout(timer);
      }
    }
  }, [lastCommentTeam, lastCommentEmotion, match.team_a.name, match.team_b.name]);

  // Derived state mappings for emotional proportions that mirror real metrics
  const getEmotionsBreakdown = (
    pressure: number,
    panic: number,
    hype: number,
    dominant: string
  ) => {
    // Generate simulated weights that beautifully represent our live numbers
    const baseJoy = Math.max(8, hype * 0.65 - pressure * 0.15);
    const baseFrust = Math.max(12, pressure * 0.7 - hype * 0.2);
    const basePanic = Math.max(5, panic * 0.95);
    const baseHype = Math.max(10, hype);
    const baseRage = Math.max(4, pressure * 0.5 + (dominant === "rage" ? 25 : 0));
    const baseHope = Math.max(15, 100 - panic - pressure * 0.3 + (dominant === "hope" ? 20 : 0));

    const total = baseJoy + baseFrust + basePanic + baseHype + baseRage + baseHope;

    const mapFn = (val: number, name: string, emoji: string, color: string) => {
      const percentage = Math.round((val / total) * 100);
      const approxCount = Math.round(val * 1.5 + Math.random() * 2);
      return { name, emoji, percentage, count: approxCount, color };
    };

    return [
      mapFn(baseJoy, "joy", "😂", "text-emerald-400 bg-emerald-500/5 border-emerald-500/10"),
      mapFn(baseFrust, "frustration", "😤", "text-amber-400 bg-amber-500/5 border-amber-500/10"),
      mapFn(basePanic, "panic", "😱", "text-fuchsia-400 bg-fuchsia-500/5 border-fuchsia-500/10"),
      mapFn(baseHype, "hype", "🔥", "text-orange-400 bg-orange-500/5 border-orange-500/10"),
      mapFn(baseRage, "rage", "😡", "text-rose-400 bg-rose-500/5 border-rose-500/10"),
      mapFn(baseHope, "hope", "🙏", "text-cyan-400 bg-cyan-500/5 border-cyan-500/10")
    ];
  };

  const emotionsA = getEmotionsBreakdown(
    stats?.team_a_stats.fan_pressure ?? 45,
    stats?.team_a_stats.panic_level ?? 15,
    stats?.team_a_stats.hype_level ?? 40,
    stats?.team_a_stats.dominant_emotion ?? "hope"
  );

  const emotionsB = getEmotionsBreakdown(
    stats?.team_b_stats.fan_pressure ?? 41,
    stats?.team_b_stats.panic_level ?? 12,
    stats?.team_b_stats.hype_level ?? 38,
    stats?.team_b_stats.dominant_emotion ?? "hope"
  );

  const renderGrid = (emotionsList: any[], pulseActiveKey: string | null) => {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {emotionsList.map(em => {
          const isPulsing = pulseActiveKey === em.name;
          // Scale size & opacity with percentage (highest grows larger)
          const scaleClass = em.percentage > 25
            ? "border-opacity-30 border-white/20 scale-[1.02]"
            : "border-opacity-10 scale-100";
          
          return (
            <div
              key={em.name}
              className={`rounded-xl p-3.5 border transition-all duration-300 transform relative overflow-hidden flex flex-col justify-between min-h-[90px] ${em.color} ${scaleClass} ${
                isPulsing ? "ring-2 ring-white scale-105 duration-100 shadow-[0_0_20px_rgba(255,255,255,0.2)]" : ""
              }`}
            >
              {/* Pulsing indicator circle */}
              {isPulsing && (
                <div className="absolute inset-0 bg-white/10 animate-ping pointer-events-none rounded-xl" />
              )}

              {/* Tile top */}
              <div className="flex justify-between items-center mb-1">
                <span className="text-2xl filter drop-shadow select-none">{em.emoji}</span>
                <span className="text-[10px] font-mono opacity-45">{em.count} mentions</span>
              </div>

              {/* Tile bottom labels */}
              <div className="mt-2.5">
                <span className="text-xs uppercase font-bold tracking-wider block capitalize">
                  {em.name}
                </span>
                <span className="text-sm font-bold block font-rajdhani mt-0.5">
                  {em.percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* Team A Grid */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-400" />
        <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-5">
          <div className="flex items-center gap-2">
            <span className="text-lg">{match.team_a.emoji}</span>
            <span className="font-bold text-sm tracking-wide">{match.team_a.name} Audience Sentiment</span>
          </div>
          <span className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
            <Activity className="h-3.5 w-3.5" />
            Live Heatmap
          </span>
        </div>
        {renderGrid(emotionsA, pulseKeyA)}
      </div>

      {/* Team B Grid */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-400" />
        <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-5">
          <div className="flex items-center gap-2">
            <span className="text-lg">{match.team_b.emoji}</span>
            <span className="font-bold text-sm tracking-wide">{match.team_b.name} Audience Sentiment</span>
          </div>
          <span className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
            <Activity className="h-3.5 w-3.5" />
            Live Heatmap
          </span>
        </div>
        {renderGrid(emotionsB, pulseKeyB)}
      </div>
    </div>
  );
}
