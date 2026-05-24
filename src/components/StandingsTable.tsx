import React, { useState } from "react";
import { Match } from "../types";
import { Trophy, TrendingUp, Calendar, Zap, RefreshCcw, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StandingsTableProps {
  activeMatch: Match | null;
}

interface StandingEntry {
  rank: number;
  name: string;
  emoji: string;
  played: number;
  won: number;
  lost: number;
  drawn?: number;
  points: number;
  form: string[];
  metric: string;
  secondaryLabel: string;
  isLive?: boolean;
}

export function StandingsTable({ activeMatch }: StandingsTableProps) {
  const [selectedSport, setSelectedSport] = useState<string>("Football");

  const sportsList = [
    { name: "Football", emoji: "⚽", league: "Champions Super League" },
    { name: "Cricket", emoji: "🏏", league: "IPL T20 Championship" },
    { name: "Basketball", emoji: "🏀", league: "Pro Association" },
    { name: "Tennis", emoji: "🎾", league: "Wimbledon ATP Race" },
    { name: "Formula 1", emoji: "🏎️", league: "F1 World Drivers Championship" }
  ];

  // Baseline data before the active simulated matches affect them
  const baseFootball: StandingEntry[] = [
    { rank: 1, name: "Real Madrid", emoji: "👑", played: 38, won: 29, lost: 1, points: 95, form: ["W", "W", "W", "W", "D"], metric: "+61 GD", secondaryLabel: "Goal Diff" },
    { rank: 2, name: "Manchester City", emoji: "🔵", played: 38, won: 28, lost: 3, points: 91, form: ["W", "W", "W", "W", "W"], metric: "+62 GD", secondaryLabel: "Goal Diff" },
    { rank: 3, name: "Arsenal", emoji: "🔴", played: 38, won: 28, lost: 5, points: 89, form: ["W", "W", "W", "W", "W"], metric: "+62 GD", secondaryLabel: "Goal Diff" },
    { rank: 4, name: "Barcelona", emoji: "🔵", played: 38, won: 26, lost: 5, points: 85, form: ["W", "W", "W", "W", "L"], metric: "+35 GD", secondaryLabel: "Goal Diff" },
    { rank: 5, name: "Liverpool", emoji: "🔴", played: 38, won: 24, lost: 4, points: 82, form: ["W", "D", "W", "D", "W"], metric: "+45 GD", secondaryLabel: "Goal Diff" },
    { rank: 6, name: "Bayern Munich", emoji: "🔴", played: 34, won: 23, lost: 8, points: 72, form: ["L", "W", "L", "W", "W"], metric: "+49 GD", secondaryLabel: "Goal Diff" },
    { rank: 7, name: "India", emoji: "🇮🇳", played: 11, won: 2, lost: 7, points: 8, form: ["L", "D", "L", "L", "W"], metric: "-12 GD", secondaryLabel: "Goal Diff" },
    { rank: 8, name: "Brazil", emoji: "🇧🇷", played: 11, won: 5, lost: 3, points: 18, form: ["W", "L", "W", "D", "L"], metric: "+6 GD", secondaryLabel: "Goal Diff" }
  ];

  const baseCricket: StandingEntry[] = [
    { rank: 1, name: "Kolkata Knight Riders", emoji: "💜", played: 14, won: 9, lost: 3, points: 20, form: ["W", "W", "NR", "W", "L"], metric: "+1.428 NRR", secondaryLabel: "Run Rate" },
    { rank: 2, name: "Sunrisers Hyderabad", emoji: "🧡", played: 14, won: 8, lost: 5, points: 17, form: ["W", "W", "L", "NR", "W"], metric: "+0.414 NRR", secondaryLabel: "Run Rate" },
    { rank: 3, name: "Rajasthan Royals", emoji: "💗", played: 14, won: 8, lost: 5, points: 17, form: ["L", "L", "L", "L", "W"], metric: "+0.273 NRR", secondaryLabel: "Run Rate" },
    { rank: 4, name: "Royal Challengers Bengaluru", emoji: "❤️", played: 14, won: 7, lost: 7, points: 14, form: ["W", "W", "W", "W", "W"], metric: "+0.459 NRR", secondaryLabel: "Run Rate" },
    { rank: 5, name: "Chennai Super Kings", emoji: "💛", played: 14, won: 7, lost: 7, points: 14, form: ["L", "W", "L", "W", "W"], metric: "+0.415 NRR", secondaryLabel: "Run Rate" },
    { rank: 6, name: "Delhi Capitals", emoji: "💙", played: 14, won: 7, lost: 7, points: 14, form: ["W", "L", "W", "L", "W"], metric: "-0.377 NRR", secondaryLabel: "Run Rate" },
    { rank: 7, name: "Lucknow Super Giants", emoji: "💚", played: 14, won: 7, lost: 7, points: 14, form: ["L", "L", "W", "L", "L"], metric: "-0.667 NRR", secondaryLabel: "Run Rate" },
    { rank: 8, name: "Gujarat Titans", emoji: "💙", played: 14, won: 5, lost: 7, points: 12, form: ["NR", "L", "W", "L", "NR"], metric: "-1.062 NRR", secondaryLabel: "Run Rate" },
    { rank: 9, name: "Punjab Kings", emoji: "❤️", played: 14, won: 5, lost: 9, points: 10, form: ["W", "L", "L", "W", "L"], metric: "-0.353 NRR", secondaryLabel: "Run Rate" },
    { rank: 10, name: "Mumbai Indians", emoji: "💙", played: 14, won: 4, lost: 10, points: 8, form: ["L", "L", "W", "L", "L"], metric: "-0.283 NRR", secondaryLabel: "Run Rate" }
  ];

  const baseBasketball: StandingEntry[] = [
    { rank: 1, name: "Boston Celtics", emoji: "☘️", played: 82, won: 64, lost: 18, points: 146, form: ["W", "W", "W", "W", "L"], metric: "+11.3 Diff", secondaryLabel: "Pt Diff" },
    { rank: 2, name: "Denver Nuggets", emoji: "⛏️", played: 82, won: 57, lost: 25, points: 139, form: ["L", "W", "W", "L", "W"], metric: "+5.3 Diff", secondaryLabel: "Pt Diff" },
    { rank: 3, name: "Oklahoma City Thunder", emoji: "⚡", played: 82, won: 57, lost: 25, points: 139, form: ["W", "W", "L", "W", "W"], metric: "+7.4 Diff", secondaryLabel: "Pt Diff" },
    { rank: 4, name: "LA Lakers", emoji: "🌟", played: 82, won: 47, lost: 35, points: 129, form: ["W", "L", "W", "W", "W"], metric: "+1.3 Diff", secondaryLabel: "Pt Diff" },
    { rank: 5, name: "Golden State Warriors", emoji: "🌉", played: 82, won: 46, lost: 36, points: 128, form: ["L", "W", "W", "L", "W"], metric: "+2.6 Diff", secondaryLabel: "Pt Diff" },
    { rank: 6, name: "Phoenix Suns", emoji: "☄️", played: 82, won: 49, lost: 33, points: 131, form: ["W", "L", "W", "L", "W"], metric: "+3.1 Diff", secondaryLabel: "Pt Diff" },
    { rank: 7, name: "USA", emoji: "🇺🇸", played: 19, won: 16, lost: 3, points: 32, form: ["W", "W", "W", "L", "W"], metric: "+142 Diff", secondaryLabel: "Pt Diff" },
    { rank: 8, name: "France", emoji: "🇫🇷", played: 19, won: 11, lost: 8, points: 22, form: ["L", "W", "L", "W", "W"], metric: "+38 Diff", secondaryLabel: "Pt Diff" }
  ];

  const baseTennis: StandingEntry[] = [
    { rank: 1, name: "Jannik Sinner", emoji: "🇮🇹", played: 25, won: 23, lost: 2, points: 9525, form: ["W", "W", "W", "W", "W"], metric: "48-8 Sets", secondaryLabel: "Set record" },
    { rank: 2, name: "Carlos Alcaraz", emoji: "🇪🇸", played: 22, won: 19, lost: 3, points: 8580, form: ["W", "W", "L", "W", "W"], metric: "41-11 Sets", secondaryLabel: "Set record" },
    { rank: 3, name: "Novak Djokovic", emoji: "🇷🇸", played: 18, won: 14, lost: 4, points: 8360, form: ["L", "W", "L", "W", "L"], metric: "32-15 Sets", secondaryLabel: "Set record" },
    { rank: 4, name: "Alexander Zverev", emoji: "🇩🇪", played: 28, won: 20, lost: 8, points: 6885, form: ["W", "L", "W", "W", "L"], metric: "44-21 Sets", secondaryLabel: "Set record" },
    { rank: 5, name: "Daniil Medvedev", emoji: "🦊", played: 24, won: 17, lost: 7, points: 6485, form: ["L", "W", "L", "L", "W"], metric: "38-19 Sets", secondaryLabel: "Set record" }
  ];

  const baseF1: StandingEntry[] = [
    { rank: 1, name: "Max Verstappen", emoji: "🇳🇱", played: 8, won: 5, lost: 3, points: 169, form: ["P1", "P6", "P1", "P1", "P2"], metric: "5 wins", secondaryLabel: "Wins" },
    { rank: 2, name: "Charles Leclerc", emoji: "🇲🇨", played: 8, won: 1, lost: 7, points: 138, form: ["P3", "P1", "P2", "P3", "P1"], metric: "1 win", secondaryLabel: "Wins" },
    { rank: 3, name: "Lando Norris", emoji: "🇬🇧", played: 8, won: 1, lost: 7, points: 113, form: ["P2", "P2", "P3", "P4", "P2"], metric: "1 win", secondaryLabel: "Wins" },
    { rank: 4, name: "Carlos Sainz", emoji: "🇪🇸", played: 8, won: 1, lost: 7, points: 108, form: ["P5", "P3", "P5", "P5", "P3"], metric: "1 win", secondaryLabel: "Wins" },
    { rank: 5, name: "Sergio Perez", emoji: "🇲🇽", played: 8, won: 0, lost: 8, points: 107, form: ["P8", "P4", "P2", "P15", "DNF"], metric: "0 wins", secondaryLabel: "Wins" }
  ];

  // Helper to dynamically calculate current live match standing entries
  const getCompiledStandings = (): StandingEntry[] => {
    let sourceData: StandingEntry[] = [];
    if (selectedSport === "Football") sourceData = JSON.parse(JSON.stringify(baseFootball));
    else if (selectedSport === "Cricket") sourceData = JSON.parse(JSON.stringify(baseCricket));
    else if (selectedSport === "Basketball") sourceData = JSON.parse(JSON.stringify(baseBasketball));
    else if (selectedSport === "Tennis") sourceData = JSON.parse(JSON.stringify(baseTennis));
    else if (selectedSport === "Formula 1") sourceData = JSON.parse(JSON.stringify(baseF1));

    // If an active match is of the selected sport, override standing values in real-time!
    if (activeMatch && activeMatch.sport.toLowerCase() === selectedSport.toLowerCase()) {
      const { score_a, score_b, team_a, team_b } = activeMatch;

      if (selectedSport === "Football") {
        const teamAEntry = sourceData.find(t => t.name.toLowerCase() === team_a.name.toLowerCase());
        const teamBEntry = sourceData.find(t => t.name.toLowerCase() === team_b.name.toLowerCase());

        if (teamAEntry && teamBEntry) {
          teamAEntry.isLive = true;
          teamBEntry.isLive = true;
          
          // Increment played
          teamAEntry.played += 1;
          teamBEntry.played += 1;

          // Goal difference additions
          const diffA = score_a - score_b;
          const diffB = score_b - score_a;

          if (score_a > score_b) {
            teamAEntry.won += 1;
            teamAEntry.points += 3;
            teamAEntry.form = ["W", ...teamAEntry.form.slice(0, 4)];
            
            teamBEntry.lost += 1;
            teamBEntry.form = ["L", ...teamBEntry.form.slice(0, 4)];
          } else if (score_b > score_a) {
            teamBEntry.won += 1;
            teamBEntry.points += 3;
            teamBEntry.form = ["W", ...teamBEntry.form.slice(0, 4)];

            teamAEntry.lost += 1;
            teamAEntry.form = ["L", ...teamAEntry.form.slice(0, 4)];
          } else {
            teamAEntry.drawn = (teamAEntry.drawn || 0) + 1;
            teamBEntry.drawn = (teamBEntry.drawn || 0) + 1;
            teamAEntry.points += 1;
            teamBEntry.points += 1;
            teamAEntry.form = ["D", ...teamAEntry.form.slice(0, 4)];
            teamBEntry.form = ["D", ...teamBEntry.form.slice(0, 4)];
          }

          // Format new Goal Difference tags
          const parseGDVal = (text: string) => parseInt(text.replace(" GD", "").replace("+", "")) || 0;
          const newGDA = parseGDVal(teamAEntry.metric) + diffA;
          const newGDB = parseGDVal(teamBEntry.metric) + diffB;
          teamAEntry.metric = `${newGDA >= 0 ? "+" : ""}${newGDA} GD`;
          teamBEntry.metric = `${newGDB >= 0 ? "+" : ""}${newGDB} GD`;
        }
      } else if (selectedSport === "Cricket") {
        const teamAEntry = sourceData.find(t => t.name.toLowerCase() === team_a.name.toLowerCase());
        const teamBEntry = sourceData.find(t => t.name.toLowerCase() === team_b.name.toLowerCase());

        if (teamAEntry && teamBEntry) {
          teamAEntry.isLive = true;
          teamBEntry.isLive = true;

          teamAEntry.played += 1;
          teamBEntry.played += 1;

          if (score_a > score_b) {
            teamAEntry.won += 1;
            teamAEntry.points += 2;
            teamAEntry.form = ["W", ...teamAEntry.form.slice(0, 4)];

            teamBEntry.lost += 1;
            teamBEntry.form = ["L", ...teamBEntry.form.slice(0, 4)];
          } else if (score_b > score_a) {
            teamBEntry.won += 1;
            teamBEntry.points += 2;
            teamBEntry.form = ["W", ...teamBEntry.form.slice(0, 4)];

            teamAEntry.lost += 1;
            teamAEntry.form = ["L", ...teamAEntry.form.slice(0, 4)];
          } else {
            // Even or loading state
            teamAEntry.points += 1;
            teamBEntry.points += 1;
            teamAEntry.form = ["D", ...teamAEntry.form.slice(0, 4)];
            teamBEntry.form = ["D", ...teamBEntry.form.slice(0, 4)];
          }
        }
      } else if (selectedSport === "Basketball") {
        const teamAEntry = sourceData.find(t => t.name.toLowerCase() === team_a.name.toLowerCase());
        const teamBEntry = sourceData.find(t => t.name.toLowerCase() === team_b.name.toLowerCase());

        if (teamAEntry && teamBEntry) {
          teamAEntry.isLive = true;
          teamBEntry.isLive = true;

          teamAEntry.played += 1;
          teamBEntry.played += 1;

          const diffA = score_a - score_b;
          const diffB = score_b - score_a;

          if (score_a > score_b) {
            teamAEntry.won += 1;
            teamAEntry.points += 2;
            teamAEntry.form = ["W", ...teamAEntry.form.slice(0, 4)];

            teamBEntry.lost += 1;
            teamBEntry.form = ["L", ...teamBEntry.form.slice(0, 4)];
          } else {
            teamBEntry.won += 1;
            teamBEntry.points += 2;
            teamBEntry.form = ["W", ...teamBEntry.form.slice(0, 4)];

            teamAEntry.lost += 1;
            teamAEntry.form = ["L", ...teamAEntry.form.slice(0, 4)];
          }

          const parseDiffVal = (text: string) => parseInt(text.replace(" Diff", "").replace("+", "")) || 0;
          const newDiffA = parseDiffVal(teamAEntry.metric) + diffA;
          const newDiffB = parseDiffVal(teamBEntry.metric) + diffB;
          teamAEntry.metric = `${newDiffA >= 0 ? "+" : ""}${newDiffA} Diff`;
          teamBEntry.metric = `${newDiffB >= 0 ? "+" : ""}${newDiffB} Diff`;
        }
      } else if (selectedSport === "Tennis") {
        // Individual ATP scores
        const teamAEntry = sourceData.find(t => t.name.toLowerCase() === team_a.name.toLowerCase());
        const teamBEntry = sourceData.find(t => t.name.toLowerCase() === team_b.name.toLowerCase());

        if (teamAEntry && teamBEntry) {
          teamAEntry.isLive = true;
          teamBEntry.isLive = true;

          teamAEntry.played += 1;
          teamBEntry.played += 1;

          if (score_a > score_b) {
            teamAEntry.won += 1;
            teamAEntry.points += 200;
            teamAEntry.form = ["W", ...teamAEntry.form.slice(0, 3)];

            teamBEntry.lost += 1;
            teamBEntry.form = ["L", ...teamBEntry.form.slice(0, 3)];
          } else {
            teamBEntry.won += 1;
            teamBEntry.points += 200;
            teamBEntry.form = ["W", ...teamBEntry.form.slice(0, 3)];

            teamAEntry.lost += 1;
            teamAEntry.form = ["L", ...teamAEntry.form.slice(0, 3)];
          }
        }
      } else if (selectedSport === "Formula 1") {
        const teamAEntry = sourceData.find(t => t.name.toLowerCase() === team_a.name.toLowerCase());
        const teamBEntry = sourceData.find(t => t.name.toLowerCase() === team_b.name.toLowerCase());

        if (teamAEntry && teamBEntry) {
          teamAEntry.isLive = true;
          teamBEntry.isLive = true;

          // score_a is position of driver A, score_b is position of driver B
          // if score_a is 1st (1) vs score_b 2nd (2)
          if (score_a < score_b) {
            // Verstappen leads
            teamAEntry.points += 25;
            teamAEntry.metric = "3 wins";
            teamAEntry.form = ["P1", ...teamAEntry.form.slice(0, 3)];

            teamBEntry.points += 18;
            teamBEntry.form = ["P2", ...teamBEntry.form.slice(0, 3)];
          } else {
            // Hamilton leads
            teamAEntry.points += 18;
            teamAEntry.form = ["P2", ...teamAEntry.form.slice(0, 3)];

            teamBEntry.points += 25;
            teamBEntry.metric = "1 win";
            teamBEntry.form = ["P1", ...teamBEntry.form.slice(0, 3)];
          }
        }
      }
    }

    // Sort standings by points (descending), then won, then metric alphabetically if equal
    return sourceData.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      return b.won - a.won;
    }).map((item, index) => ({
      ...item,
      rank: index + 1
    }));
  };

  const standings = getCompiledStandings();
  const activeLeague = sportsList.find(s => s.name === selectedSport)?.league || "Tournament Standings";
  const activeIcon = sportsList.find(s => s.name === selectedSport)?.emoji || "🏆";

  return (
    <div className="glass-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden" id="sports-standings-section">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-blue-500/5 blur-2xl pointer-events-none" />

      {/* Title Header Block */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Trophy className="h-4.5 w-4.5 animate-pulse" />
            </span>
            <h3 className="font-extrabold text-lg text-white font-rajdhani tracking-wider uppercase flex items-center gap-1.5">
              <span>Ongoing League Standings & Live Points</span>
            </h3>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Real-time points tables for all active championships. Highlighted rows simulate direct, live updates from ongoing matches!
          </p>
        </div>

        {/* Live League Indicator badge */}
        <div className="flex items-center gap-2 border border-white/10 px-3 py-1.5 rounded-full bg-white/[0.02]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="text-[10px] font-mono text-gray-300 tracking-wider uppercase">
            {activeLeague}
          </span>
        </div>
      </div>

      {/* Sport selection Selector tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-white/5 pb-4">
        {sportsList.map((sport) => {
          const isSelected = selectedSport === sport.name;
          const isCurrentlyLive = activeMatch && activeMatch.sport.toLowerCase() === sport.name.toLowerCase();

          return (
            <button
              key={sport.name}
              id={`sport-standings-${sport.name.toLowerCase()}`}
              onClick={() => setSelectedSport(sport.name)}
              className={`flex items-center gap-2 px-4 py-2 text-xs rounded-xl transition-all duration-300 border font-medium ${
                isSelected
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-300 font-bold shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                  : "bg-white/[0.01] border-white/5 text-gray-400 hover:text-white hover:border-white/10"
              }`}
            >
              <span className="text-base leading-none">{sport.emoji}</span>
              <span className="font-rajdhani uppercase tracking-wider text-xs">{sport.name}</span>
              {isCurrentlyLive && (
                <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-red-600/20 text-red-400 border border-red-500/15 font-mono animate-pulse uppercase scale-90 ml-1">
                  Live
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Table grid wrapper */}
      <div className="overflow-x-auto w-full rounded-xl border border-white/5 bg-black/45">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 text-[10px] uppercase font-mono text-gray-400 tracking-wider">
              <th className="py-3.5 px-4 text-center w-12">Pos</th>
              <th className="py-3.5 px-4">Team / Driver</th>
              <th className="py-3.5 px-3 text-center w-12">P</th>
              <th className="py-3.5 px-3 text-center w-12">W</th>
              {selectedSport === "Football" && (
                <th className="py-3.5 px-3 text-center w-12">D</th>
              )}
              <th className="py-3.5 px-3 text-center w-12">L</th>
              <th className="py-3.5 px-4 text-right w-24">
                {selectedSport === "Formula 1" || selectedSport === "Tennis" ? "Record" : standings[0]?.secondaryLabel}
              </th>
              <th className="py-3.5 px-4 text-center w-20">Form</th>
              <th className="py-3.5 px-5 text-right w-24 font-bold text-amber-300">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 font-mono text-xs">
            <AnimatePresence mode="popLayout">
              {standings.map((team, idx) => {
                const rankColorClass = 
                  team.rank === 1 ? "bg-amber-500/10 border border-amber-500/30 text-amber-300 shadow-[0_0_8px_rgba(242,156,18,0.3)]" : 
                  team.rank === 2 ? "bg-gray-300/10 border border-gray-300/20 text-gray-300" :
                  team.rank === 3 ? "bg-amber-700/15 border border-amber-700/20 text-amber-600" :
                  "text-gray-400";

                const isCurrentLiveTeam = team.isLive;

                return (
                  <motion.tr
                    key={`${selectedSport}-${team.name}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0,
                      backgroundColor: isCurrentLiveTeam ? "rgba(245, 158, 11, 0.05)" : "transparent"
                    }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className={`hover:bg-white/[0.02] transition-colors ${isCurrentLiveTeam ? "border-y border-amber-500/20 shadow-[inset_0_0_15px_rgba(245,158,11,0.03)]" : ""}`}
                  >
                    {/* Position Circle Column */}
                    <td className="py-3.5 px-4 text-center font-bold">
                      <div className="flex justify-center">
                        <span className={`h-6 w-6 rounded-full flex items-center justify-center text-[11px] font-bold ${rankColorClass}`}>
                          {team.rank}
                        </span>
                      </div>
                    </td>

                    {/* Team Name Column with Live Badge option */}
                    <td className="py-3.5 px-4 font-sans font-semibold text-gray-100 flex items-center gap-2 max-w-[200px] sm:max-w-xs truncate">
                      <span className="text-lg leading-none shrink-0" role="img" aria-label={team.name}>
                        {team.emoji}
                      </span>
                      <span className={`truncate ${isCurrentLiveTeam ? "text-amber-300 font-extrabold" : ""}`}>
                        {team.name}
                      </span>
                      {isCurrentLiveTeam && (
                        <span className="relative flex h-2 w-2 shrink-0 ml-1">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                      )}
                    </td>

                    {/* Played Column */}
                    <td className="py-3.5 px-3 text-center text-gray-300 font-semibold">{team.played}</td>

                    {/* Won Column */}
                    <td className="py-3.5 px-3 text-center text-emerald-400 font-medium">{team.won}</td>

                    {/* Draw Column if football */}
                    {selectedSport === "Football" && (
                      <td className="py-3.5 px-3 text-center text-gray-400">{team.drawn ?? 0}</td>
                    )}

                    {/* Lost Column */}
                    <td className="py-3.5 px-3 text-center text-rose-400">{team.lost}</td>

                    {/* Goal Diff or Run Rate Column */}
                    <td className="py-3.5 px-4 text-right font-medium text-gray-200">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        team.metric.startsWith("-") 
                          ? "bg-rose-500/10 text-rose-400" 
                          : team.metric.startsWith("+") 
                            ? "bg-emerald-500/10 text-emerald-400" 
                            : "bg-white/5 text-gray-300"
                      }`}>
                        {team.metric}
                      </span>
                    </td>

                    {/* Form indicator bubbles */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex gap-1 justify-center">
                        {team.form.map((res, fIdx) => {
                          const bg = 
                            res === "W" || res.startsWith("P1") || res.startsWith("P2") || res.startsWith("P3") ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400" :
                            res === "D" || res.startsWith("P4") ? "bg-gray-500/15 border-gray-500/25 text-gray-300" :
                            "bg-rose-500/15 border-rose-500/30 text-rose-400";
                          return (
                            <span 
                              key={fIdx} 
                              className={`h-4.5 min-w-[18px] px-0.5 rounded flex items-center justify-center text-[9px] font-black border uppercase ${bg}`}
                              title={`Result ${fIdx + 1}`}
                            >
                              {res}
                            </span>
                          );
                        })}
                      </div>
                    </td>

                    {/* Total Points Highlight Column */}
                    <td className="py-3.5 px-5 text-right font-black font-rajdhani text-sm tracking-wider text-white">
                      <span className={isCurrentLiveTeam ? "text-amber-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]" : ""}>
                        {team.points.toLocaleString()}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Real-time sync feedback footer */}
      <div className="mt-4 p-3 rounded-xl bg-[#0c0f17] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2 text-gray-400">
          <Zap className="h-4 w-4 text-amber-400 animate-pulse shrink-0" />
          <span>
            {activeMatch && activeMatch.sport.toLowerCase() === selectedSport.toLowerCase() ? (
              <>
                Live Sync: <strong className="text-amber-300 font-extrabold">{activeMatch.team_a.emoji} {activeMatch.team_a.name} ({activeMatch.score_a})</strong> vs <strong className="text-amber-300 font-extrabold">{activeMatch.team_b.name} ({activeMatch.score_b})</strong> is modifying live stand-alone playing numbers dynamically!
              </>
            ) : (
              <>
                Live Sync: Select <span className="text-gray-200">"{selectedSport}"</span> inside the Match Selector above to wire live match metrics.
              </>
            )}
          </span>
        </div>
        <div className="text-[10px] text-gray-500 uppercase tracking-widest flex items-center gap-1 shrink-0">
          <Calendar className="h-3 w-3" /> Season 2026 Live
        </div>
      </div>
    </div>
  );
}
