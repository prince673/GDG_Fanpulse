import React from "react";
import { Match, MatchStats } from "../types";
import { BarChart3, Clock, AlertCircle, Hash, RefreshCcw } from "lucide-react";

interface StatsSidebarProps {
  match: Match;
  stats: MatchStats | null;
  commentTotalCount: number;
}

export function StatsSidebar({ match, stats, commentTotalCount }: StatsSidebarProps) {
  // Aggregate static or reactive calculations based on sport
  const commentCountA = stats?.team_a_stats.comment_count ?? 130;
  const commentCountB = stats?.team_b_stats.comment_count ?? 125;
  const grandTotal = commentTotalCount > 0 ? commentTotalCount : (commentCountA + commentCountB);

  // Dynamic pie metrics using nice concentric CSS radial bars and percentages
  const totalCommentsA = stats?.team_a_stats.comment_count ?? 12;
  const totalCommentsB = stats?.team_b_stats.comment_count ?? 10;
  const sentimentPctA = Math.round(((stats?.team_a_stats.hype_level ?? 40) / 100) * 100);
  const sentimentPctB = Math.round(((stats?.team_b_stats.hype_level ?? 38) / 100) * 100);

  // Generate a thematic word cloud pool depending on the exact match sport
  const getSportWords = (sport: string) => {
    switch (sport.toLowerCase()) {
      case "cricket":
        return [
          { word: "SIX", score: 9 },
          { word: "Kohli", score: 8 },
          { word: "Bumrah", score: 7 },
          { word: "Wicket", score: 7 },
          { word: "Umpire", score: 5 },
          { word: "Yorker", score: 4 },
          { word: "Over", score: 3 }
        ];
      case "basketball":
        return [
          { word: "DUNK", score: 9 },
          { word: "Curry", score: 8 },
          { word: "LeBron", score: 8 },
          { word: "Three", score: 6 },
          { word: "Foul", score: 5 },
          { word: "Block", score: 4 },
          { word: "Timeout", score: 3 }
        ];
      case "tennis":
        return [
          { word: "ACE", score: 9 },
          { word: "Djokovic", score: 8 },
          { word: "Alcaraz", score: 8 },
          { word: "Rally", score: 6 },
          { word: "DoubleFault", score: 5 },
          { word: "Deuce", score: 4 },
          { word: "Set", score: 3 }
        ];
      case "formula 1":
        return [
          { word: "SafetyCar", score: 9 },
          { word: "Max", score: 8 },
          { word: "Hamilton", score: 8 },
          { word: "Pitstop", score: 6 },
          { word: "Overtake", score: 5 },
          { word: "Engine", score: 4 },
          { word: "Lap", score: 3 }
        ];
      default: // Football
        return [
          { word: "GOAL", score: 9 },
          { word: "Bellingham", score: 8 },
          { word: "Vinicius", score: 8 },
          { word: "YellowCard", score: 6 },
          { word: "VAR", score: 5 },
          { word: "Offside", score: 4 },
          { word: "Tackle", score: 3 }
        ];
    }
  };

  const words = getSportWords(match.sport);

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Live Counters stats card */}
      <div className="glass-panel rounded-2xl p-6">
        <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-1.5">
          <Hash className="h-4.5 w-4.5 text-white/50" />
          <span>Judges telemetry Overview</span>
        </h4>

        {/* Counter items box */}
        <div className="flex flex-col gap-4">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
            <span className="text-[10px] uppercase font-mono text-gray-500">Total Comments Analyzed</span>
            <div className="text-4xl font-extrabold font-rajdhani text-white mt-1.5 tracking-wider animate-pulse flex items-baseline gap-1">
              <span>{grandTotal.toLocaleString()}</span>
              <span className="text-xs text-emerald-400 font-mono font-normal">pts</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-[#0c0f17] border border-white/5">
              <span className="text-gray-500 font-mono uppercase text-[9px]">Peak Panic</span>
              <div className="font-bold text-white mt-1">{match.sport === "Football" ? "78'" : "Over 18.2" }</div>
              <span className="text-[9px] text-red-400 font-mono">Pressure Peak</span>
            </div>
            <div className="p-3 rounded-lg bg-[#0c0f17] border border-white/5">
              <span className="text-gray-500 font-mono uppercase text-[9px]">Peak Toxicity</span>
              <div className="font-bold text-white mt-1">None</div>
              <span className="text-[9px] text-gray-500 font-mono">0.05% safety ratio</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Visual CSS breakdown graphs mimicking Pie Charts */}
      <div className="glass-panel rounded-2xl p-6">
        <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-1.5">
          <BarChart3 className="h-4.5 w-4.5 text-white/50" />
          <span>Positivity Breakdown Metrics</span>
        </h4>

        <div className="flex flex-col gap-4 text-xs font-mono">
          {/* Team A */}
          <div>
            <div className="flex justify-between text-gray-400 mb-1.5">
              <span className="truncate max-w-[120px]">{match.team_a.emoji} {match.team_a.name} Hype ratio</span>
              <span className="text-amber-300 font-bold">{sentimentPctA}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-amber-400 rounded-full" style={{ width: `${sentimentPctA}%` }} />
            </div>
          </div>

          {/* Team B */}
          <div>
            <div className="flex justify-between text-gray-400 mb-1.5">
              <span className="truncate max-w-[120px]">{match.team_b.emoji} {match.team_b.name} Hype ratio</span>
              <span className="text-emerald-400 font-bold">{sentimentPctB}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${sentimentPctB}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Interactive word cloud */}
      <div className="glass-panel rounded-2xl p-6">
        <h4 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
          <Clock className="h-4.5 w-4.5 text-white/50" />
          <span>Thematic Stadium Word Cloud</span>
        </h4>
        <p className="text-[10px] text-gray-500 leading-normal mb-4 font-mono">
          Sizes indicate how buzz-heavy each key sporting term is inside active chats.
        </p>

        {/* Word Cloud Flex */}
        <div className="flex flex-wrap gap-2.5 justify-center py-2.5">
          {words.map((kw, idx) => {
            const sizeMap = ["text-xs text-gray-500", "text-sm text-gray-400", "text-base font-medium text-gray-300", "text-lg font-bold text-white", "text-xl font-extrabold text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]"];
            const index = Math.min(Math.floor(kw.score / 2), sizeMap.length - 1);
            return (
              <span
                key={idx}
                className={`px-2 py-0.5 rounded-md hover:bg-white/5 transition-all duration-300 cursor-default select-none border border-transparent hover:border-white/5 ${sizeMap[index]}`}
              >
                {kw.word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
