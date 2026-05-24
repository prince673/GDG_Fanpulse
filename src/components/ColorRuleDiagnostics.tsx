import React from "react";
import { Sparkles, Activity, ShieldCheck } from "lucide-react";

export function ColorRuleDiagnostics() {
  return (
    <div className="bg-[#0c0f17]/95 border border-white/5 rounded-2xl p-4 shadow-xl relative overflow-hidden mb-8" id="color-ratio-diag-panel">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-teal-500/5 blur-xl pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20">
            <ShieldCheck className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-white font-mono">
                Color System Harmony Diagnostic
              </h4>
              <span className="px-1.5 py-0.5 text-[8px] bg-teal-500/15 border border-teal-500/30 text-teal-400 font-bold tracking-widest rounded-full uppercase leading-none font-mono">
                60-30-10 Rule Compliant
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 font-mono">
              Visual system calibrated with balanced color proportions to elevate sensory telemetry readability.
            </p>
          </div>
        </div>

        {/* Proportional Color Balance Bar */}
        <div className="w-full md:w-80 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
            <span>COAL (60%)</span>
            <span>PETROL-GLASS (30%)</span>
            <span>CYBER TEAL & EMERALD (10%)</span>
          </div>

          {/* Visual colored segments bar */}
          <div className="h-3.5 w-full rounded-lg overflow-hidden flex border border-white/5 shadow-inner">
            {/* 60% segment */}
            <div 
              className="bg-[#04060a] h-full relative group cursor-help flex items-center justify-center" 
              style={{ width: "60%" }}
              title="60% Dominant Canvas: Deep Nebula Pit-Obsidian background canvas close to absolute dark black"
            >
              <span className="text-[7.5px] font-bold text-zinc-600 tracking-tighter opacity-70 group-hover:opacity-100 font-mono">60%</span>
            </div>

            {/* 30% segment */}
            <div 
              className="bg-[#0c0f17] h-full relative group cursor-help border-l border-white/5 flex items-center justify-center" 
              style={{ width: "30%" }}
              title="30% Secondary Panels: Deep glass-petroleum surface containers and widgets"
            >
              <span className="text-[7.5px] font-bold text-zinc-400 tracking-tighter group-hover:text-zinc-200 font-mono">30%</span>
            </div>

            {/* 10% segment */}
            <div 
              className="bg-gradient-to-r from-teal-400 to-amber-500 h-full relative group cursor-help flex items-center justify-center" 
              style={{ width: "10%" }}
              title="10% Accent Sparks: Vivid neon cyan, emerald, and electric amber interactive highlights"
            >
              <span className="text-[7.5px] font-black text-black leading-none bg-white px-1 rounded-sm tracking-tighter animate-pulse scale-90 font-mono">10%</span>
            </div>
          </div>

          {/* Quick Color Chips */}
          <div className="flex items-center gap-3 mt-0.5 justify-start md:justify-end">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#04060a] border border-white/10" />
              <span className="text-[8px] font-mono text-zinc-500">60% Canvas</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#0c0f17] border border-white/10" />
              <span className="text-[8px] font-mono text-zinc-500">30% Panels</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              <span className="text-[8px] font-mono text-zinc-500">10% Accents</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
