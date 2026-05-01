"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface NeuralCoreProps {
  isActive: boolean;
  timeLeft: number;
  formatTime: (s: number) => string;
  startWarMode: () => void;
  pauseWarMode: () => void;
  resetTimer: () => void;
  streak: number;
}

export const NeuralCore: React.FC<NeuralCoreProps> = ({ 
  isActive, timeLeft, formatTime, startWarMode, pauseWarMode, resetTimer, streak 
}) => {
  return (
    <section className="relative flex flex-col items-center justify-center z-10 py-20">
      <div className="relative group">
        {/* Visualizer Bars */}
        <div className="absolute inset-[-120px] flex items-center justify-center pointer-events-none">
          {[...Array(36)].map((_, i) => (
            <motion.div 
              key={i}
              style={{ rotate: `${i * 10}deg`, transformOrigin: 'center 200px' }}
              animate={{ 
                height: isActive ? [40, Math.random() * 100 + 40, 40] : 12,
                opacity: isActive ? [0.2, 0.9, 0.2] : 0.1,
                backgroundColor: isActive ? "#00f2ff" : "#333"
              }}
              transition={{ repeat: Infinity, duration: 0.4 + Math.random() * 0.4 }}
              className="absolute w-[2px] rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"
            />
          ))}
        </div>

        <motion.div 
          className="w-[600px] h-[600px] rounded-full border border-white/5 relative flex items-center justify-center shadow-[0_0_150px_rgba(0,242,255,0.05)]"
        >
          <div className="absolute inset-4 rounded-full border-[0.5px] border-cyan-500/10 animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-12 rounded-full border-[0.5px] border-purple-500/10 animate-[reverse-spin_20s_linear_infinite]" />
          <div className="absolute inset-24 rounded-full border border-cyan-500/20 shadow-[inset_0_0_80px_rgba(0,242,255,0.1)]" />
          
          <div className="relative z-10 text-center">
            <motion.div 
              animate={{ opacity: isActive ? [0.8, 1, 0.8] : 1, scale: isActive ? [1, 1.02, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-[15rem] font-space font-black tracking-tighter text-white leading-none drop-shadow-[0_0_80px_rgba(0,242,255,0.3)]"
            >
              {formatTime(timeLeft)}
            </motion.div>
            <div className="flex flex-col gap-1 mt-4">
               <div className="text-[12px] font-black tracking-[1.2em] text-cyan-500/50 uppercase ml-4">Temporal_Sync_Lock</div>
               <div className="text-[10px] font-bold text-zinc-700 tracking-[0.5em] uppercase">Uplink_Streak: {streak}_Cycles</div>
            </div>
          </div>
        </motion.div>

        {/* Tactical Engagement HUD Overlay */}
        <div className="absolute -top-10 -left-10 w-24 h-24 border-t-2 border-l-2 border-cyan-500/30 rounded-tl-3xl" />
        <div className="absolute -top-10 -right-10 w-24 h-24 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-3xl" />
        <div className="absolute -bottom-10 -left-10 w-24 h-24 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-3xl" />
        <div className="absolute -bottom-10 -right-10 w-24 h-24 border-b-2 border-r-2 border-cyan-500/30 rounded-br-3xl" />
      </div>

      {/* Engagement Action */}
      <div className="flex gap-10 mt-48 scale-110">
        <button 
          onClick={() => isActive ? pauseWarMode() : startWarMode()}
          className={`group relative px-32 py-10 rounded-[2.5rem] font-space font-black text-2xl tracking-[0.7em] uppercase transition-all duration-1000 overflow-hidden ${isActive ? 'bg-zinc-950 border border-cyan-500/40 text-cyan-400' : 'bg-cyan-600 text-white shadow-[0_0_100px_rgba(0,242,255,0.5)] border border-white/20'}`}
        >
          <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
          <span className="relative z-10">{isActive ? "PAUSE_ENGAGEMENT" : "IGNITE_WARP"}</span>
        </button>
        <button onClick={resetTimer} className="obsidian-panel p-10 hover:border-cyan-500/50 transition-all shadow-xl active:scale-95">
          <RotateCcw className="w-10 h-10 text-zinc-600" />
        </button>
      </div>
    </section>
  );
};
