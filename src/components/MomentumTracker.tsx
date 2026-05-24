import React, { useEffect, useState, useRef } from "react";
import { Match, MatchStats } from "../types";
import { TrendingUp, AlertTriangle } from "lucide-react";

interface MomentumTrackerProps {
  match: Match;
  stats: MatchStats | null;
  onMomentumShift: (newLeader: string) => void;
}

export function MomentumTracker({ match, stats, onMomentumShift }: MomentumTrackerProps) {
  // Store rolling sentiment list (up to 10 points) representing timeline progression
  const [historyA, setHistoryA] = useState<number[]>([0.1, 0.2, 0.15, 0.3, 0.45]);
  const [historyB, setHistoryB] = useState<number[]>([0.2, 0.1, 0.3, 0.18, 0.15]);
  
  // Track previous leader to find intersections
  const previousLeaderRef = useRef<string>("Neutral");

  useEffect(() => {
    if (stats) {
      const trendA = stats.team_a_stats.sentiment_trend ?? [];
      const trendB = stats.team_b_stats.sentiment_trend ?? [];

      if (trendA.length > 0 && trendB.length > 0) {
        setHistoryA(trendA);
        setHistoryB(trendB);

        // Analyze crossover intersections for alerts
        const currentA = trendA[trendA.length - 1];
        const currentB = trendB[trendB.length - 1];

        let currentLeader = "Neutral";
        if (currentA > currentB + 0.05) currentLeader = match.team_a.name;
        else if (currentB > currentA + 0.05) currentLeader = match.team_b.name;

        if (currentLeader !== "Neutral" && previousLeaderRef.current !== "Neutral" && currentLeader !== previousLeaderRef.current) {
          // Intersection detected! Trigger shift callback.
          onMomentumShift(currentLeader);
        }
        
        if (currentLeader !== "Neutral") {
          previousLeaderRef.current = currentLeader;
        }
      }
    }
  }, [stats, match.team_a.name, match.team_b.name, onMomentumShift]);

  // SVG Chart Layout parameters
  const chartWidth = 500;
  const chartHeight = 220;
  const paddingX = 40;
  const paddingY = 30;

  const contentWidth = chartWidth - paddingX * 2;
  const contentHeight = chartHeight - paddingY * 2;

  // Map values (-1.0 to 1.0) onto SVG coordinates
  const getX = (idx: number, total: number) => {
    if (total <= 1) return paddingX + contentWidth / 2;
    return paddingX + (idx / (total - 1)) * contentWidth;
  };

  const getY = (val: number) => {
    // -1.0 maps to (paddingY + contentHeight), 1.0 maps to paddingY
    const clamped = Math.max(-1, Math.min(1, val));
    const percentage = (clamped + 1) / 2; // converts -1..1 to 0..1
    return paddingY + contentHeight * (1 - percentage);
  };

  const getPathString = (points: number[]) => {
    if (points.length === 0) return "";
    return points.map((val, idx) => {
      const x = getX(idx, points.length);
      const y = getY(val);
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    }).join(" ");
  };

  const pathA = getPathString(historyA);
  const pathB = getPathString(historyB);

  // Danger zone height calculation
  const dangerZoneY = getY(-0.5);

  return (
    <div className="glass-panel rounded-2xl p-6 mb-6 relative overflow-hidden">
      <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-mono uppercase tracking-wider animate-pulse">
        <TrendingUp className="h-3.5 w-3.5" />
        <span>Predictive AI Trend</span>
      </div>

      <h4 className="text-sm font-bold uppercase tracking-wider text-gray-200 mb-2 flex items-center gap-1.5">
        📈 Momentum Shift Predictor
      </h4>
      <p className="text-xs text-gray-500 mb-5 leading-relaxed">
        Real-time rolling fan sentiment curves. When lines cross, the arena momentum shifts!
      </p>

      {/* Main SVG Plot */}
      <div className="w-full overflow-hidden">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible">
          <defs>
            {/* Soft shadows for line glowing */}
            <filter id="glowA" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F59E0B" floodOpacity="0.5" />
            </filter>
            <filter id="glowB" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#10B981" floodOpacity="0.5" />
            </filter>
            
            {/* Shaded danger zone gradient */}
            <linearGradient id="dangerGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Shaded red Danger Zone below -0.5 sentiment */}
          <rect
            x={paddingX}
            y={dangerZoneY}
            width={contentWidth}
            height={(paddingY + contentHeight) - dangerZoneY}
            fill="url(#dangerGradient)"
          />

          {/* Danger zone text tag */}
          <text
            x={paddingX + 10}
            y={dangerZoneY + 16}
            fill="#EF4444"
            fontSize="10"
            fontFamily="monospace"
            opacity="0.75"
            className="flex items-center"
          >
            ☣️ DANGER ZONE (PANIC AREA)
          </text>

          {/* Core grid baselines */}
          {/* Neutral Baseline at sentiment 0.0 */}
          <line
            x1={paddingX}
            y1={getY(0.0)}
            x2={paddingX + contentWidth}
            y2={getY(0.0)}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text
            x={paddingX - 25}
            y={getY(0.0) + 3}
            fill="rgba(255,255,255,0.4)"
            fontSize="8"
            fontFamily="monospace"
          >
            0.0
          </text>

          {/* Extreme values markings */}
          <text
            x={paddingX - 25}
            y={getY(1.0) + 3}
            fill="rgba(255,255,255,0.4)"
            fontSize="8"
            fontFamily="monospace"
          >
            +1.0
          </text>
          <text
            x={paddingX - 25}
            y={getY(-1.0) + 3}
            fill="rgba(255,255,255,0.4)"
            fontSize="8"
            fontFamily="monospace"
          >
            -1.0
          </text>

          {/* Rolling timeline intervals */}
          {historyA.map((_, idx) => {
            const x = getX(idx, historyA.length);
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={paddingY}
                  x2={x}
                  y2={paddingY + contentHeight}
                  stroke="rgba(255,255,255,0.02)"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={paddingY + contentHeight + 14}
                  fill="rgba(255,255,255,0.3)"
                  fontSize="8"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  t-{historyA.length - 1 - idx}0s
                </text>
              </g>
            );
          })}

          {/* SVG curves drawing paths */}
          {pathA && (
            <path
              d={pathA}
              fill="none"
              stroke="#F59E0B" // Golden Amber
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#glowA)"
              className="transition-all duration-500 ease-out"
            />
          )}

          {historyA.map((val, idx) => (
            <circle
              key={idx}
              cx={getX(idx, historyA.length)}
              cy={getY(val)}
              r="4"
              fill="#F59E0B"
              stroke="#04060a"
              strokeWidth="1.5"
            />
          ))}

          {pathB && (
            <path
              d={pathB}
              fill="none"
              stroke="#10B981" // Emerald Green
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#glowB)"
              className="transition-all duration-500 ease-out"
            />
          )}

          {historyB.map((val, idx) => (
            <circle
              key={idx}
              cx={getX(idx, historyB.length)}
              cy={getY(val)}
              r="4"
              fill="#10B981"
              stroke="#04060a"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      {/* Legend and Crossover indicators */}
      <div className="flex justify-between items-center mt-5 pt-3 border-t border-white/5 text-[11px] font-mono text-gray-500">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
            <span className="text-gray-300">{match.team_a.name} fans</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-gray-300">{match.team_b.name} fans</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <AlertTriangle className="h-3 w-3 text-red-400" />
          <span>Danger threshold mapped at -0.5</span>
        </div>
      </div>
    </div>
  );
}
