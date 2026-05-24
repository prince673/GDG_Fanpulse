import React, { useState } from "react";
import { Match, SentimentResult } from "../types";
import { Search, Sparkles, Send, Skull, Flame, ShieldAlert, Cpu } from "lucide-react";

interface ManualCommentAnalyzerProps {
  match: Match;
  onAnalyzeSubmit: (commentText: string) => Promise<SentimentResult | null>;
}

export function ManualCommentAnalyzer({ match, onAnalyzeSubmit }: ManualCommentAnalyzerProps) {
  const [commentText, setCommentText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SentimentResult | null>(null);

  // Quick spicy commentary chips requested by the user
  const chips = [
    { text: "This ref is an absolute JOKE 🤬" },
    { text: "WE'RE WINNING THE LEAGUE 🏆🎉" },
    { text: "I can't watch, my heart can't take this 😰" },
    { text: "Totally outclassed tonight, no point watching 😔" },
    { text: "THAT WAS NEVER OFFSIDE VAR IS BROKEN 😤" }
  ];

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!commentText.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const resp = await onAnalyzeSubmit(commentText);
      if (resp) {
        setResult(resp);
      }
    } catch (err) {
      console.error("Manual analyzer failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChipClick = (txt: string) => {
    setCommentText(txt);
    // Instant submission on double tap or smooth state loading
  };

  const getEmojiForEmotion = (emo: string) => {
    switch (emo.toLowerCase()) {
      case "joy": return "😂";
      case "rage": return "😡";
      case "panic": return "😱";
      case "hope": return "🙏";
      case "frustration": return "😤";
      case "disbelief": return "🤯";
      case "celebration": return "🎉";
      case "anxiety": return "😰";
      default: return "💬";
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-6 mb-6">
      <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-5">
        <h4 className="font-bold text-sm uppercase tracking-wider text-gray-200 flex items-center gap-1.5">
          <Cpu className="h-4.5 w-4.5 text-amber-400" />
          <span>Judges Sandbox — Manual AI comment Analyzer</span>
        </h4>
        <span className="text-[10px] bg-amber-500/10 border border-amber-500/20 text-amber-400 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse flex items-center gap-1">
          <Sparkles className="h-3 w-3" />
          Twin API Flow
        </span>
      </div>

      <p className="text-xs text-gray-400 leading-relaxed mb-4">
        Type any fan reaction, complaint, or chant below to see our Sentiment Core parse it with stadium parameters:
      </p>

      {/* Quick Test Chips wrapper */}
      <div className="flex flex-wrap gap-2 mb-4">
        {chips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleChipClick(chip.text)}
            className="px-2.5 py-1.5 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/10 hover:border-white/10 text-[11px] text-gray-300 transition-all cursor-pointer transform hover:scale-[1.01]"
          >
            {chip.text}
          </button>
        ))}
      </div>

      {/* Core input form */}
      <form onSubmit={handleSubmit} className="flex gap-2.5">
        <div className="flex-1 relative">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Type any fan comment or spicy take..."
            disabled={isLoading}
            className="w-full bg-[#04060a] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-white/20 transition-all font-normal pr-12"
          />
          {/* Sparkle icon at tail */}
          <div className="absolute right-4 top-3.5 text-gray-600">
            <Sparkles className="h-4.5 w-4.5 animate-pulse" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !commentText.trim()}
          className={`px-5 py-3 rounded-xl font-bold uppercase text-xs tracking-wider cursor-pointer flex items-center gap-1.5 transition-all duration-300 transform active:scale-95 ${
            isLoading || !commentText.trim()
              ? "bg-white/5 text-gray-500 border border-white/5"
              : "bg-white text-black hover:bg-gray-100 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center gap-1">
              <span className="animate-spin text-sm">💿</span> Parsing...
            </span>
          ) : (
            <>
              <span>Analyze</span>
              <Search className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      </form>

      {/* Results presentation segment */}
      {result && (
        <div className="mt-5 p-4 rounded-xl border border-white/10 bg-white/[0.03] text-gray-300 animate-slide-down">
          <div className="flex items-start gap-4">
            {/* Big icon */}
            <div className="h-14 w-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-3xl filter drop-shadow select-none">
              {getEmojiForEmotion(result.emotion)}
            </div>

            <div className="flex-1">
              {/* Emotion Details banner */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold uppercase tracking-widest text-white">
                    {result.emotion}
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-xs text-gray-400 font-mono">Intensity: {result.emotion_intensity}/10</span>
                </div>

                {/* Team allegiance Pill */}
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 bg-white/5 text-gray-300">
                  Allegiance: {result.team_allegiance}
                </span>
              </div>

              {/* Phrase summary summary */}
              <p className="text-sm italic text-gray-400 mb-3 font-mono">
                Key Phrase Core: "{result.key_phrase.toLowerCase()}"
              </p>

              {/* Dynamic feedback tags */}
              <div className="flex flex-wrap gap-2.5 py-2.5 border-t border-b border-white/5 text-[11px] font-mono mb-3">
                {result.emotion === "panic" && (
                  <div className="flex items-center gap-1 text-fuchsia-400 bg-fuchsia-400/10 px-2 py-0.5 rounded border border-fuchsia-400/20">
                    <Skull className="h-3.5 w-3.5" />
                    <span>Extreme Distress Detected</span>
                  </div>
                )}
                
                {result.emotion === "joy" && (
                  <div className="flex items-center gap-1 text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">
                    <Flame className="h-3.5 w-3.5" />
                    <span>Arena Celebration Spike</span>
                  </div>
                )}

                {result.is_toxic && (
                  <div className="flex items-center gap-1 text-rose-400 bg-rose-400/10 px-2 py-0.5 rounded border border-rose-400/20 font-bold">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Toxic Indicator Warning</span>
                  </div>
                )}

                <div className="text-gray-400 self-center">
                  Sentiment Slope: <span className={result.sentiment_score > 0 ? "text-emerald-400" : (result.sentiment_score < 0 ? "text-rose-400" : "text-gray-400")}>{result.sentiment_score} pts</span>
                </div>
              </div>

              {/* Sentiment slider graph */}
              <div className="flex items-center gap-2 text-[10px] font-mono">
                <span className="text-red-500 uppercase font-bold">neg</span>
                <div className="flex-1 h-2 bg-white/5 border border-white/5 rounded-full overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.round(((result.sentiment_score + 1) / 2) * 100)}%` }}
                  />
                </div>
                <span className="text-emerald-500 uppercase font-bold">pos</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
