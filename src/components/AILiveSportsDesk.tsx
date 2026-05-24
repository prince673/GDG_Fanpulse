import React, { useState, useEffect } from "react";
import { 
  Trophy, 
  Search, 
  Send, 
  TrendingUp, 
  Calendar, 
  Zap, 
  RefreshCcw, 
  HelpCircle, 
  MessageSquare, 
  Sparkles,
  Award,
  BookOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StandingRow {
  rank: number;
  name: string;
  emoji: string;
  played: number;
  won: number;
  lost: number;
  points: number;
  metric: string;
  form: string[];
}

interface SportsTableData {
  lastUpdated: string;
  liveMatchesNews: string[];
  ipl: StandingRow[];
  football: StandingRow[];
  basketball: StandingRow[];
  tennis: StandingRow[];
  f1: StandingRow[];
  customAnswer?: string;
}

export function AILiveSportsDesk() {
  const [activeTab, setActiveTab] = useState<"ipl" | "football" | "basketball" | "f1" | "tennis">("ipl");
  const [data, setData] = useState<SportsTableData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [aiAnswer, setAiAnswer] = useState<string>("");
  const [aiLoading, setAiLoading] = useState<boolean>(false);

  async function fetchIntelData(promptText?: string) {
    if (promptText) {
      setAiLoading(true);
    } else {
      setRefreshing(true);
    }
    
    try {
      const response = await fetch("/api/ai-sports-intel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText })
      });
      const resData = await response.json();
      
      if (promptText) {
        setAiAnswer(resData.customAnswer || "No direct answers found for this query.");
      } else {
        setData(resData);
      }
    } catch (e) {
      console.error("Failed to query AI sports desk:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setAiLoading(false);
    }
  }

  useEffect(() => {
    fetchIntelData();
  }, []);

  const sportsMap = {
    ipl: { label: "IPL T20 Cricket", emoji: "🏏", league: "Indian Premier League Standings", key: "ipl" },
    football: { label: "Football", emoji: "⚽", league: "Premier League Champions Standings", key: "football" },
    basketball: { label: "Basketball", emoji: "🏀", league: "NBA Dynamic Championship", key: "basketball" },
    tennis: { label: "Tennis", emoji: "🎾", league: "ATP World Tour Standings", key: "tennis" },
    f1: { label: "Formula 1", emoji: "🏎️", league: "F1 World Drivers Championship", key: "f1" },
  };

  const currentRows: StandingRow[] = data ? (data[activeTab] || []) : [];

  function handleConsultAi(e: React.FormEvent) {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    fetchIntelData(customPrompt);
  }

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden bg-black/40" id="ai-live-sports-desk-widget">
      {/* Dynamic Background Radial Glows */}
      <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-12 h-40 w-40 rounded-full bg-emerald-500/5 blur-2xl pointer-events-none" />

      {/* Widget Header Area */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </span>
            <div>
              <h2 className="font-extrabold text-xl text-white font-rajdhani tracking-wider uppercase flex items-center gap-2">
                <span>Gemini Live Sports Desk & Points Tables</span>
              </h2>
              <p className="text-xs text-gray-400 mt-0.5">
                AI Search-Grounded updates and live scoreboard metrics for all global games + IPL!
              </p>
            </div>
          </div>
        </div>

        {/* Sync Controls / Time of retrieval */}
        <div className="flex items-center gap-3">
          {data && (
            <span className="text-[10px] font-mono text-gray-400 bg-white/[0.02] border border-white/5 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
              <Calendar className="h-3 w-3 text-teal-400" />
              <span>Synced: {data.lastUpdated}</span>
            </span>
          )}
          <button
            onClick={() => fetchIntelData()}
            disabled={refreshing}
            className="p-2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all duration-200 cursor-pointer text-xs flex items-center gap-1"
            title="Refresh AI Data Engine"
          >
            <RefreshCcw className={`h-4 w-4 ${refreshing ? "animate-spin text-teal-400" : ""}`} />
            <span className="hidden sm:inline">Refresh Desk</span>
          </button>
        </div>
      </div>

      {/* Live Bulletins scrolling segment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-12">
          <div className="p-4 rounded-xl bg-teal-500/[0.02] border border-teal-500/10 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-teal-500 to-emerald-500" />
            <div className="flex items-start gap-2">
              <span className="px-2 py-0.5 text-[9px] uppercase font-bold text-teal-400 bg-teal-500/10 border border-teal-500/20 rounded-md shrink-0 tracking-wider">
                Live Bullet Desk
              </span>
              <div className="flex-1 text-xs text-teal-200/90 leading-relaxed font-sans mt-0.5">
                {loading ? (
                  <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
                ) : (
                  <div className="space-y-1.5">
                    {data?.liveMatchesNews.slice(0, 4).map((bullet, idx) => (
                      <p key={idx} className="flex items-start gap-1.5">
                        <span className="text-teal-400 font-bold shrink-0">•</span>
                        <span>{bullet}</span>
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sport Selector Carousel Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-white/5 pb-4">
        {(Object.keys(sportsMap) as Array<keyof typeof sportsMap>).map((tabKey) => {
          const cfg = sportsMap[tabKey];
          const isSelected = activeTab === tabKey;
          return (
            <button
              key={tabKey}
              onClick={() => setActiveTab(tabKey)}
              className={`flex items-center gap-2 px-4 py-2 text-xs rounded-xl transition-all duration-300 border font-medium ${
                isSelected
                  ? "bg-teal-500/15 border-teal-500/30 text-teal-300 font-bold shadow-[0_0_15px_rgba(20,184,166,0.15)]"
                  : "bg-white/[0.01] border-white/5 text-gray-400 hover:text-white hover:border-white/10"
              }`}
            >
              <span className="text-base leading-none">{cfg.emoji}</span>
              <span className="font-rajdhani uppercase tracking-wider text-xs">{cfg.label}</span>
            </button>
          );
        })}
      </div>

      {/* Structured Scoreboards & Points Table for Current Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        <div className="lg:col-span-12">
          {loading ? (
            <div className="p-8 text-center space-y-4">
              <div className="inline-block relative">
                <div className="h-8 w-8 rounded-full border-2 border-teal-500/20 border-t-teal-400 animate-spin" />
              </div>
              <p className="text-sm text-gray-400 font-mono">Assembling live tournament tables via search grounding...</p>
            </div>
          ) : (
            <div className="overflow-x-auto w-full rounded-xl border border-white/5 bg-black/20">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5 col-header text-[10px] uppercase font-mono text-gray-400 tracking-wider bg-white/[0.01]">
                    <th className="py-3 px-4 text-center w-12">Rank</th>
                    <th className="py-3 px-4">Team / Driver</th>
                    <th className="py-3 px-3 text-center w-12">P</th>
                    <th className="py-3 px-3 text-center w-12">W</th>
                    <th className="py-3 px-3 text-center w-12">L</th>
                    <th className="py-3 px-4 text-right w-28">
                      {activeTab === "tennis" ? "Sets Record" : activeTab === "f1" ? "Victories" : activeTab === "football" ? "Goal Diff" : "Net Run Rate (NRR)"}
                    </th>
                    <th className="py-3 px-4 text-center w-24">Last 5</th>
                    <th className="py-3 px-5 text-right w-24 font-bold text-teal-400">Points</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-mono text-xs">
                  <AnimatePresence mode="popLayout">
                    {currentRows.map((team, idx) => {
                      const rankStyle = 
                        team.rank === 1 ? "bg-amber-500/10 border border-amber-500/30 text-amber-300" : 
                        team.rank === 2 ? "bg-gray-300/10 border border-gray-300/20 text-gray-300" :
                        team.rank === 3 ? "bg-amber-700/15 border border-amber-700/20 text-amber-600" :
                        "text-gray-400";

                      return (
                        <motion.tr
                          key={`${activeTab}-${team.name}-${idx}`}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-white/[0.01] transition-colors"
                        >
                          <td className="py-3 px-4 text-center">
                            <div className="flex justify-center">
                              <span className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold ${rankStyle}`}>
                                {team.rank}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-sans font-bold text-gray-200 flex items-center gap-2 max-w-[180px] sm:max-w-xs truncate">
                            <span className="text-base leading-none shrink-0" role="img" aria-label={team.name}>{team.emoji}</span>
                            <span className="truncate">{team.name}</span>
                          </td>
                          <td className="py-3 px-3 text-center text-gray-300">{team.played}</td>
                          <td className="py-3 px-3 text-center text-emerald-400">{team.won}</td>
                          <td className="py-3 px-3 text-center text-rose-400">{team.lost}</td>
                          <td className="py-3 px-4 text-right font-medium text-gray-200">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                              team.metric.includes("-") ? "bg-rose-500/15 text-rose-400" : "bg-emerald-500/15 text-emerald-400"
                            }`}>
                              {team.metric}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="flex gap-1 justify-center">
                              {team.form.map((res, fIdx) => (
                                <span 
                                  key={fIdx} 
                                  className={`h-4 min-w-[16px] px-0.5 rounded flex items-center justify-center text-[8px] font-black border uppercase ${
                                    res === "W" || res.startsWith("P1") || res.startsWith("P2") || res.startsWith("P3")
                                      ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" 
                                      : res === "D" || res.startsWith("P4")
                                        ? "bg-gray-500/15 border-gray-500/25 text-gray-300"
                                        : "bg-rose-500/15 border-rose-500/30 text-rose-400"
                                  }`}
                                >
                                  {res}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 px-5 text-right font-black font-rajdhani text-sm tracking-wider text-white">
                            {team.points}
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Consult Gemini Live Desk interactive area */}
      <div className="mt-4 p-4 rounded-xl border border-white/5 bg-black/30 relative">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="h-4 w-4 text-teal-400" />
          <h4 className="font-extrabold text-xs uppercase tracking-wider text-gray-300 font-rajdhani">
            Interactive AI Sports consultation (Powered by Gemini Grounding)
          </h4>
        </div>
        
        <form onSubmit={handleConsultAi} className="flex gap-2 mb-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Ask anything (e.g., 'Who is leading the Orange Cap in IPL?', 'Who is playing today in Champions League?')"
              className="w-full bg-white/[0.02] border border-white/5 hover:border-white/10 focus:border-teal-500/40 rounded-xl py-2 pl-4 pr-10 text-xs text-white placeholder-gray-500 focus:outline-none transition-all duration-200 font-sans"
            />
            <button
              type="submit"
              disabled={aiLoading || !customPrompt.trim()}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white disabled:text-gray-600 disabled:hover:text-gray-600 transition-colors cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>

        <AnimatePresence>
          {aiLoading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3.5 rounded-xl bg-white/[0.01] border border-white/5 text-xs text-gray-400 font-mono flex items-center gap-2"
            >
              <div className="h-3 w-3 rounded-full border border-teal-500/20 border-t-teal-400 animate-spin shrink-0" />
              <span>Querying Gemini with Google Search tool active. Please stand by...</span>
            </motion.div>
          )}

          {aiAnswer && !aiLoading && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="p-4 rounded-xl bg-teal-500/[0.03] border border-teal-500/10 text-xs text-gray-200 relative overflow-hidden font-sans"
            >
              <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] font-mono text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded border border-teal-500/15">
                <Sparkles className="h-2.5 w-2.5" /> AI ANSWER
              </div>
              <p className="leading-relaxed pr-16 whitespace-pre-line">{aiAnswer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
