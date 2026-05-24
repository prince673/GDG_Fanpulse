import React, { useState, useEffect } from "react";
import { Match, MatchStats } from "../types";
import { Volume2, Sparkles, RefreshCw, Radio } from "lucide-react";

interface StadiumCommentaryProps {
  match: Match;
  stats: MatchStats | null;
  lastEventDescription?: string | null;
}

export function StadiumCommentary({ match, stats, lastEventDescription }: StadiumCommentaryProps) {
  const [commentary, setCommentary] = useState<string>("Initializing sports desk feedback line...");
  const [isLoading, setIsLoading] = useState(false);

  const fetchLiveCommentary = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/match/${match.id}/commentary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (response.ok) {
        const data = await response.json();
        if (data.commentary) {
          setCommentary(data.commentary);
        }
      }
    } catch (err) {
      console.error("Failed to load stadium commentary:", err);
      setCommentary(
        `And there's a minor acoustic interruption at ${match.venue}! Fans continue their deafening roar as the score sits at ${match.score_a} to ${match.score_b}. Absolute electricity on the field as the clock ticks forward!`
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Trigger auto refresh whenever major match events fire
  useEffect(() => {
    fetchLiveCommentary();
  }, [match.id, lastEventDescription]);

  return (
    <div className="glass-panel rounded-2xl p-6 mb-6 relative overflow-hidden bg-gradient-to-br from-[#0c0f17]/90 to-[#04060a]/90 border-teal-500/10">
      {/* Background ambient gold bar */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-amber-500/20 via-yellow-500/60 to-amber-500/20" />
      
      {/* Wireless signal circles */}
      <div className="absolute top-4 right-4 flex items-center gap-1 text-[10px] text-amber-400 font-mono font-bold uppercase tracking-widest bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-0.5 rounded-full animate-pulse">
        <Radio className="h-3.5 w-3.5" />
        <span>Live Transmit</span>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-400">
          <Volume2 className="h-5 w-5 animate-bounce" />
        </div>
        <div>
          <h4 className="font-extrabold text-sm uppercase tracking-wider text-white">
            FanPulse AI Stadium Commentator 🎙️
          </h4>
          <span className="text-[10px] text-amber-300 font-mono block tracking-wide">
            Powered by Gemini-3.5-Flash
          </span>
        </div>
      </div>

      {/* Main Narrative Paragraph */}
      <div className="relative min-h-[90px] py-1">
        {isLoading ? (
          <div className="flex flex-col gap-2.5 py-4 animate-pulse">
            <div className="h-4 bg-white/10 rounded w-[95%]" />
            <div className="h-4 bg-white/10 rounded w-[90%]" />
            <div className="h-4 bg-white/10 rounded w-[60%]" />
          </div>
        ) : (
          <p className="text-gray-200 text-sm leading-relaxed font-serif tracking-wide italic select-none">
            "{commentary}"
          </p>
        )}
      </div>

      {/* Footer controls */}
      <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-white/5 text-[10px] text-gray-500 font-mono">
        <span className="flex items-center gap-1.5 uppercase">
          <Sparkles className="h-3 w-3 text-amber-400" />
          <span>Synthesis reflects player stats & fan metrics</span>
        </span>

        <button
          onClick={fetchLiveCommentary}
          disabled={isLoading}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 text-white font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
          <span>Refresh stream</span>
        </button>
      </div>
    </div>
  );
}
