import React, { useRef, useEffect } from "react";
import { CommentMessage, Match } from "../types";
import { MessageSquare, AlertOctagon, Flame } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LiveCommentFeedProps {
  comments: CommentMessage[];
  match: Match;
}

// Stable avatar hash solver
function getAvatar(author: string): string {
  const AVATARS = ["🧑", "👨", "👩", "🧔", "👱", "👧", "🦁", "🐼", "🦊", "🤖", "⚡", "🔥", "🚀"];
  let hash = 0;
  for (let i = 0; i < author.length; i++) {
    hash = author.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATARS[Math.abs(hash) % AVATARS.length];
}

const emotionEmojis: Record<string, string> = {
  joy: "😂",
  rage: "😡",
  panic: "😱",
  hope: "🙏",
  frustration: "😤",
  disbelief: "🤯",
  celebration: "🎉",
  anxiety: "😰"
};

export function LiveCommentFeed({ comments, match }: LiveCommentFeedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll slightly or keep attention pinned on top
  useEffect(() => {
    if (containerRef.current) {
      // Pin on top as we prepended comments (newest on top)
      containerRef.current.scrollTop = 0;
    }
  }, [comments.length]);

  return (
    <div className="glass-panel rounded-2xl p-6 h-full flex flex-col justify-between min-h-[500px]">
      {/* Header telemetry info */}
      <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-4">
        <h4 className="font-bold text-sm uppercase tracking-wider text-gray-200 flex items-center gap-1.5">
          <MessageSquare className="h-4.5 w-4.5 text-gray-400" />
          <span>Real-Time Arena Reactions</span>
        </h4>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-ping" />
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Streaming live</span>
        </div>
      </div>

      {/* Main Scroller Area */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto comment-scroller pr-2 max-h-[520px] min-h-[420px] flex flex-col gap-3 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center h-full min-h-[350px] text-gray-500 gap-2">
              <span className="animate-spin text-xl">⏳</span>
              <p className="text-xs font-mono">Initializing stadium WebSocket loop...</p>
              <p className="text-[10px] text-gray-600">Simulator generates comments every 3 seconds.</p>
            </div>
          ) : (
            comments.map((msg, index) => {
              const isTeamA = msg.team === match.team_a.name;
              const isTeamB = msg.team === match.team_b.name;
              
              // Team badge styling
              const teamStyle = isTeamA
                ? { bg: "bg-amber-500/10 border-amber-500/20 text-amber-300", name: match.team_a.name }
                : (isTeamB ? { bg: "bg-emerald-500/10 border-emerald-500/15 text-emerald-400", name: match.team_b.name } : { bg: "bg-white/5 border-white/5 text-gray-400", name: "Neutral Observer" });

              const emoji = emotionEmojis[msg.sentiment.emotion] ?? "💬";
              
              // Sentiment bar indicator width mapping: score -1.0 to 1.0 translates to 0% to 100%
              const sentimentPct = Math.round(((msg.sentiment.sentiment_score + 1) / 2) * 100);

              return (
                <motion.div
                  key={`${msg.author}-${idx_custom_key_hash(msg)}`}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className={`p-4 rounded-xl border border-white/5 bg-[#0c0f17]/50 hover:bg-[#0f131f]/80 transition-all ${
                    msg.sentiment.is_toxic ? "border-red-500/30 bg-red-500/[0.02]" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Unique Character Avatar */}
                    <div className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lg select-none filter drop-shadow">
                      {getAvatar(msg.author)}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Comment Top Data */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-300 truncate max-w-[120px]">
                            {msg.author}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold ${teamStyle.bg}`}>
                            {teamStyle.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-gray-500">{msg.timestamp}</span>
                      </div>

                      {/* Pure Raw Comment Content */}
                      <p className="text-sm text-gray-200 font-normal leading-relaxed break-words mb-2">
                        {msg.comment}
                      </p>

                      {/* AI Sentiment tags, key phrase, and gradient bar */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/[0.03] text-[11px] font-mono">
                        {/* Emotion tagging */}
                        <div className="flex items-center gap-1.5 text-gray-400">
                          <span className="text-sm filter drop-shadow">{emoji}</span>
                          <span className="uppercase text-[9px] font-bold text-gray-300">
                            {msg.sentiment.emotion}
                          </span>
                          <span className="text-gray-600">•</span>
                          <span>intensity {msg.sentiment.emotion_intensity}/10</span>
                        </div>

                        {/* Italicized core summary phrase */}
                        {msg.sentiment.key_phrase && (
                          <div className="text-right text-gray-500 italic truncate sm:block hidden">
                            "{msg.sentiment.key_phrase.toLowerCase()}"
                          </div>
                        )}
                      </div>

                      {/* Mini dynamic sentiment bar index */}
                      <div className="mt-3.5 flex items-center gap-2">
                        <span className="text-[9px] text-red-500/80 uppercase font-bold">neg</span>
                        <div className="flex-1 h-1.5 bg-white/5 border border-white/5 rounded-full overflow-hidden relative">
                          {/* Shaded bar wrapper */}
                          <div
                            className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 rounded-full transition-all duration-300"
                            style={{ width: `${sentimentPct}%` }}
                          />
                        </div>
                        <span className="text-[9px] text-emerald-500/85 uppercase font-bold">pos</span>
                      </div>
                    </div>
                  </div>

                  {/* Toxicity Warning Badges */}
                  {msg.sentiment.is_toxic && (
                    <div className="mt-2.5 flex items-center gap-1.5 py-1 px-2.5 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono">
                      <AlertOctagon className="h-3.5 w-3.5" />
                      <span>FLAGGED BY AI: Toxic comment layout detected. Flagged for referee monitoring.</span>
                    </div>
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Utility helper to guarantee React item elements have consistent key mapping uniqueness
function idx_custom_key_hash(msg: CommentMessage): string {
  let text = msg.comment + msg.timestamp;
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash).toString(36);
}
