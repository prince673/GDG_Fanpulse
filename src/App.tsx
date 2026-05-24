import React, { useEffect, useState, useRef } from "react";
import { Match, MatchStats, CommentMessage, MatchEventMessage, SentimentResult } from "./types";
import { MatchSelector } from "./components/MatchSelector";
import { LiveMatchHeader } from "./components/LiveMatchHeader";
import { FanPressureGauges } from "./components/FanPressureGauges";
import { EmotionHeatmaps } from "./components/EmotionHeatmaps";
import { MomentumTracker } from "./components/MomentumTracker";
import { LiveCommentFeed } from "./components/LiveCommentFeed";
import { ManualCommentAnalyzer } from "./components/ManualCommentAnalyzer";
import { StatsSidebar } from "./components/StatsSidebar";
import { StadiumCommentary } from "./components/StadiumCommentary";
import { StandingsTable } from "./components/StandingsTable";
import { AILiveSportsDesk } from "./components/AILiveSportsDesk";
import { ColorRuleDiagnostics } from "./components/ColorRuleDiagnostics";
import { Activity, Radio, Volume2, Award, AlertCircle, Heart } from "lucide-react";

export default function App() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  
  // Active match data snapshots
  const [activeMatch, setActiveMatch] = useState<Match | null>(null);
  const [stats, setStats] = useState<MatchStats | null>(null);
  const [comments, setComments] = useState<CommentMessage[]>([]);
  const [totalCommentCounter, setTotalCommentCounter] = useState<number>(12847);
  
  // Streaming feedback tile triggers
  const [lastCommentTeam, setLastCommentTeam] = useState<string>("");
  const [lastCommentEmotion, setLastCommentEmotion] = useState<string>("");

  // Live broadcast simulated clock
  const [liveClock, setLiveClock] = useState<string>("");

  // Visual event state models
  const [activeEventMessage, setActiveEventMessage] = useState<MatchEventMessage | null>(null);
  const [isRedCardFlashing, setIsRedCardFlashing] = useState(false);
  const [momentumShiftToast, setMomentumShiftToast] = useState<string | null>(null);
  const [wsStatus, setWsStatus] = useState<"connecting" | "open" | "closed">("closed");

  // Web socket ref tracking to allow safe reconnect cleanup loops
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveClock(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // 1. Fetch available matches from server
  const fetchMatchesList = async () => {
    try {
      const resp = await fetch("/api/matches");
      if (resp.ok) {
        const list = await resp.json();
        setMatches(list);
        
        // DEMO SCRIPT: Auto-select Real Madrid vs Man City (match_001) on load
        if (list.length > 0) {
          const defaultMatch = list.find((m: Match) => m.id === "match_001") || list[0];
          setSelectedMatchId(defaultMatch.id);
        }
      }
    } catch (err) {
      console.error("Failed to load sport matches catalog:", err);
    }
  };

  useEffect(() => {
    fetchMatchesList();
    return () => {
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
    };
  }, []);

  // 2. Main WebSocket channel stream broker
  useEffect(() => {
    if (!selectedMatchId) return;

    // Reset layout values for fresh transitions
    setComments([]);
    setStats(null);
    setActiveEventMessage(null);
    setIsRedCardFlashing(false);
    setLastCommentTeam("");
    setLastCommentEmotion("");

    const connectWebSocketChannel = () => {
      if (wsRef.current) {
        wsRef.current.close();
      }

      setWsStatus("connecting");
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const host = window.location.host;
      const wsURL = `${protocol}//${host}/ws/${selectedMatchId}`;

      console.log(`Establishing live WebSocket link at: ${wsURL}`);
      const socket = new WebSocket(wsURL);
      wsRef.current = socket;

      socket.onopen = () => {
        console.log("WebSocket subscription opened successfully.");
        setWsStatus("open");
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === "init") {
            setActiveMatch(data.match);
            setStats(data.stats);
          } else if (data.type === "new_comment") {
            // Append and cap newest to top
            setComments((prev) => {
              const currentList = [data, ...prev];
              return currentList.slice(0, 20); // Cap at latest 20
            });
            // Increments analyzed counter
            setTotalCommentCounter((prev) => prev + 1);

            // Save variables to flash relevant emotion quadrants
            if (data.sentiment && data.sentiment.emotion) {
              setLastCommentTeam(data.team);
              setLastCommentEmotion(data.sentiment.emotion);
            }
          } else if (data.type === "stats_update") {
            setStats(data);
          } else if (data.type === "match_event") {
            // Push notification details
            setActiveEventMessage(data);

            // Update scores/minute inside active UI header instantly
            setActiveMatch((prev) => {
              if (!prev) return null;
              const nextObj = { ...prev };
              nextObj.minute = data.minute;
              if (data.event === "GOAL") {
                if (data.description.includes(prev.team_a.name)) nextObj.score_a += 1;
                else nextObj.score_b += 1;
              }
              return nextObj;
            });

            // Trigger physical effects
            if (data.event === "RED_CARD") {
              setIsRedCardFlashing(true);
              setTimeout(() => setIsRedCardFlashing(false), 1200);
            }

            // Auto-retrying helper dismisses banner after 4 seconds
            setTimeout(() => {
              setActiveEventMessage((curr) => (curr && curr.minute === data.minute ? null : curr));
            }, 4000);
          }
        } catch (err) {
          console.error("Failed to parse websocket frame data:", err);
        }
      };

      socket.onclose = () => {
        console.warn("WebSocket channel closed.");
        setWsStatus("closed");
        // Backoff Reconnection Trigger
        reconnectTimeoutRef.current = setTimeout(() => {
          connectWebSocketChannel();
        }, 3000);
      };

      socket.onerror = (err) => {
        console.error("WebSocket channel error encountered:", err);
        socket.close();
      };
    };

    connectWebSocketChannel();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [selectedMatchId]);

  // Handle active selection card clicks
  const handleSelectMatch = (id: string) => {
    setSelectedMatchId(id);
    const item = matches.find((m) => m.id === id);
    if (item) setActiveMatch(item);
  };

  // Submit manual comment evaluation handler
  const handleManualAnalyzeSubmit = async (comment: string): Promise<SentimentResult | null> => {
    if (!selectedMatchId) return null;
    try {
      const response = await fetch("/api/analyze-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment, match_id: selectedMatchId }),
      });
      if (response.ok) {
        const details = await response.json();
        return details;
      }
    } catch (err) {
      console.error("Execution error submitting commentary manual simulation:", err);
    }
    return null;
  };

  // Callback to display dynamic momentum shift crossover toasts for judges
  const handleMomentumShiftDetected = (newLeader: string) => {
    setMomentumShiftToast(newLeader);
    setTimeout(() => {
      setMomentumShiftToast(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#04060a] text-[#f1f3f9] relative font-sans selection:bg-teal-500/30 selection:text-teal-200 overflow-x-hidden">
      
      {/* Absolute Neon Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none opacity-40 z-0" />
      
      {/* Top Floating Cyber Ambient Glows */}
      <div className="absolute top-[-10%] left-[-5%] h-[500px] w-[500px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-emerald-500/5 blur-[150px] pointer-events-none z-0" />
 
      {/* Absolute RED CARD Flash layer effect */}
      {isRedCardFlashing && <div className="red-card-flash bg-red-600/50" />}
 
      {/* SECTION A.0: Real-time Infinite Sports News Ticker (Bloomberg / ESPN Style) */}
      <div className="bg-gradient-to-r from-red-950/20 via-[#0c0f17] to-[#04060a] border-b border-white/5 py-1.5 px-4 overflow-hidden relative z-50 text-[10px] uppercase font-mono tracking-wider flex items-center shadow-md">
        <span className="shrink-0 bg-red-500 text-white font-extrabold px-2 py-0.5 rounded mr-3 text-[8px] tracking-widest flex items-center gap-1 shadow-[0_0_8px_rgba(239,68,68,0.4)] animate-pulse">
          <span className="h-1.5 w-1.5 bg-white rounded-full inline-block animate-ping" />
          <span>LIVE DESK TICKER</span>
        </span>
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 font-medium text-zinc-450">
            <span>🏏 IPL LATEST: RCB VS CSK THRILLER UNDERWAY AS OVER 14,000 FANS BROADCAST STADIUM VOLTAGE</span>
            <span className="text-[#f1f3f9] font-bold">•</span>
            <span>⚽ PREMIER LEAGUE: MANCHESTER CITY DEFENDS 2-1 LEAD AGAINST CHARGING MANCHESTER UNITED</span>
            <span className="text-[#f1f3f9] font-bold">•</span>
            <span>🏀 NBA FINALS: BOSTON CELTICS EXCEL IN SECTOR DEFENSE WITH EMOTION INDEX RECORD 94%</span>
            <span className="text-[#f1f3f9] font-bold">•</span>
            <span>🏎️ MONACO GP: LECLERC TAKES PROVISIONAL POLE RECORDING ACCIDENTAL TORQUE SPIKES IN ROUND 3</span>
            <span className="text-[#f1f3f9] font-bold">•</span>
            <span>⚡ AI BROADCAST: INTEGRATED GEMINI 3.5 SEARCH GROUNDING MODULE FOR REAL-TIME TOURNAMENT STANDINGS</span>
            <span className="text-[#f1f3f9] font-bold">•</span>
            <span>🎾 ATP PARIS qualifiers: SINNER DOMINATES DECK IN TWO DIRECT SETS</span>
          </div>
        </div>
      </div>
 
      {/* Hero Header bar */}
      <header className="border-b border-white/5 bg-[#0c0f17]/90 backdrop-blur-xl sticky top-0 z-50 px-6 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
          
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-400 via-emerald-500 to-amber-500 flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.25)] select-none border border-white/10">
              <span className="text-xl">📡</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black font-rajdhani tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-teal-300 font-mono">
                  FAN PULSE
                </h1>
                <span className="px-1.5 py-0.5 text-[8px] bg-teal-500/15 border border-teal-500/30 text-teal-300 font-extrabold font-mono tracking-widest rounded uppercase">
                  Telemetry Lab
                </span>
              </div>
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono block mt-1">
                Dynamic Real-Time Sports Atmosphere Analytics Desk
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            
            {/* Live Clock displayed inside telemetry header */}
            {liveClock && (
              <div className="flex items-center gap-2 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl font-mono">
                <span className="text-teal-400 font-bold text-xs animate-pulse">⏰</span>
                <div>
                  <span className="text-[8px] uppercase font-mono text-zinc-500 block leading-none">local time</span>
                  <span className="text-xs font-bold text-teal-200 tracking-widest">{liveClock}</span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2.5 bg-[#04060a] border border-white/5 px-3.5 py-1.5 rounded-xl">
              <span className={`h-2 w-2 rounded-full ${wsStatus === "open" ? "bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.7)]" : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.7)]"}`} />
              <div>
                <span className="text-[8px] uppercase font-mono text-zinc-500 block leading-none">STADIUM STREAM</span>
                <span className="text-xs uppercase font-extrabold font-rajdhani text-gray-200">
                  {wsStatus === "open" ? "FEED CONNECTED" : "LINK RECONNECTING"}
                </span>
              </div>
            </div>

            <div className="h-6 w-[1px] bg-white/10 hidden md:block" />

            {/* Total global comments analyzed animates */}
            <div className="text-right">
              <span className="text-[8.5px] uppercase font-mono text-zinc-500 block leading-none">SENSORY METRICS PARSED</span>
              <span className="text-base font-extrabold font-rajdhani text-white tracking-widest drop-shadow-[0_0_8px_rgba(255,255,255,0.1)]">
                {totalCommentCounter.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Showcase Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        
        {/* Dynamic sliding slideDown Match Event alert Banner */}
        {activeEventMessage && (
          <div className="fixed top-20 inset-x-0 z-[100] flex justify-center px-4 pointer-events-none">
            <div className={`event-alert-banner w-full max-w-2xl rounded-xl p-4 shadow-2xl flex items-center gap-4 border ${
              activeEventMessage.event === "GOAL" || activeEventMessage.event === "SIX"
                ? "bg-amber-500 text-black border-amber-600 shadow-amber-500/20"
                : (activeEventMessage.event === "RED_CARD" ? "bg-red-600 text-white border-red-700 shadow-red-500/20" : "bg-yellow-500 text-black border-yellow-600 shadow-yellow-500/20")
            }`}>
              <div className="h-10 w-10 rounded-lg bg-black/10 flex items-center justify-center text-xl pb-0.5 select-none">
                {activeEventMessage.event === "GOAL" ? "⚽" : "🚨"}
              </div>
              <div className="flex-1">
                <span className="text-[10px] font-mono uppercase tracking-widest block opacity-70">
                  Stadium Event • {activeEventMessage.event}
                </span>
                <p className="text-sm font-black leading-snug">
                  {activeEventMessage.description}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Momentum Shift Alert toast */}
        {momentumShiftToast && (
          <div className="fixed bottom-24 right-6 z-[100] max-w-xs rounded-xl p-4 bg-[#0c0f17] text-white border border-teal-500/40 shadow-2xl animate-bounce flex items-start gap-3">
            <Award className="h-5 w-5 text-amber-300 self-center" />
            <div>
              <span className="text-[9px] uppercase tracking-wider font-mono opacity-80 block">Acoustic Crossover</span>
              <p className="text-xs font-bold leading-normal">
                MOMENTUM SHIFT! {momentumShiftToast}'s supporters take the emotional lead!
              </p>
            </div>
          </div>
        )}

        {/* Section B: Match Selection Panel */}
        <section className="mb-8 p-5 bg-white/[0.01] border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                <span>Select active Arena match</span>
              </h2>
              <span className="text-xs text-gray-400 mt-0.5">Choose any ongoing game to start real-time sensory monitoring.</span>
            </div>
          </div>
          <MatchSelector
            matches={matches}
            selectedMatchId={selectedMatchId}
            onSelectMatch={handleSelectMatch}
          />
        </section>

        {/* Section B.5: Sports Tournaments & Points Table */}
        <section className="mb-8 space-y-8">
          <ColorRuleDiagnostics />
          <AILiveSportsDesk />
          <StandingsTable activeMatch={activeMatch} />
        </section>

        {/* Dashboard Active Segment */}
        {activeMatch ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left 8 Columns: Dashboard Analytics */}
            <div className="lg:col-span-8 flex flex-col">
              
              {/* Section C: Live Match Header Telemetry */}
              <LiveMatchHeader match={activeMatch} stats={stats} />

              {/* AI Live commentator block integrated beautifully */}
              <StadiumCommentary
                match={activeMatch}
                stats={stats}
                lastEventDescription={activeEventMessage ? activeEventMessage.description : null}
              />

              {/* Section D: Fan Pressure Gauges (The Hero Widget) */}
              <FanPressureGauges match={activeMatch} stats={stats} />

              {/* Section E: Dynamic Heatmaps (Emotional Grids) */}
              <EmotionHeatmaps
                match={activeMatch}
                stats={stats}
                lastCommentTeam={lastCommentTeam}
                lastCommentEmotion={lastCommentEmotion}
              />

              {/* Section F: Momentum Tracker Line Chart */}
              <MomentumTracker
                match={activeMatch}
                stats={stats}
                onMomentumShift={handleMomentumShiftDetected}
              />

              {/* Section I: Manual Sandbox Tester Box */}
              <ManualCommentAnalyzer
                match={activeMatch}
                onAnalyzeSubmit={handleManualAnalyzeSubmit}
              />

            </div>

            {/* Right 4 Columns: Feed & Sidebar */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Section G: Live Reaction Scroll Stream feed */}
              <LiveCommentFeed comments={comments} match={activeMatch} />

              {/* Section J: Statistics Sidebar */}
              <StatsSidebar
                match={activeMatch}
                stats={stats}
                commentTotalCount={comments.length + 245}
              />

            </div>

          </div>
        ) : (
          /* Selection Required Hero state fallback */
          <div className="glass-panel rounded-3xl p-16 text-center flex flex-col items-center justify-center min-h-[350px] shadow-inner">
            <span className="text-5xl animate-bounce mb-4">🏟️</span>
            <h3 className="text-xl font-bold text-white tracking-wide">Stadium Line is Closed</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto leading-relaxed">
              Connect to any live hackathon events array in the list above to stream neural emotions telemetry instantly.
            </p>
          </div>
        )}

      </main>

      {/* Global Footer */}
      <footer className="border-t border-white/5 py-8 mt-16 px-6 text-center text-xs text-gray-500 bg-[#06060c]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 uppercase font-mono tracking-widest text-[10px]">
            <Heart className="h-3.5 w-3.5 text-rose-500 animate-pulse fill-rose-500" />
            <span>Built for GDG Hackathon | Theme: Sports + AI</span>
          </div>
          <div className="text-[10px] text-gray-600 font-mono">
            📡 Powered by Gemini 3.5 & Google DeepMind Antigravity framework • Version 2.4.0
          </div>
        </div>
      </footer>
    </div>
  );
}
