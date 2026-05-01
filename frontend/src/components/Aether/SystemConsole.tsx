"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Shield, Network, Cpu, Lock } from "lucide-react";

export const SystemConsole: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([
    "ANTIGRAVITY_KERNEL_v5.0.1_INITIALIZING",
    "UPLINK_SYNERGY: STABLE [1.2 GB/S]",
    "NEURAL_CACHE: 100% HIT",
    "AES_X_512_ENCRYPTION: ENABLED",
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const systemEvents = [
        "EVENT: MISSION_SYNC_COMPLETE",
        "SYNC: TELEMETRY_PUSH_SUCCESS",
        "AI: COMMANDER_RE_EVALUATION",
        "XP: STREAK_VALIDATED",
        "NETWORK: LATENCY_12MS",
      ];
      setLogs(prev => [...prev.slice(-12), systemEvents[Math.floor(Math.random() * systemEvents.length)]]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-grow pt-8 max-w-7xl mx-auto px-4 h-[80vh]">
      <div className="grid grid-cols-12 gap-10 h-full">
        
        {/* Main Terminal Window */}
        <div className="col-span-8 flex flex-col gap-6">
           <div className="bg-zinc-950/80 backdrop-blur-3xl rounded-[2.5rem] border border-white/5 p-12 font-mono text-sm relative overflow-hidden flex-grow shadow-2xl">
              <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                 <div className="flex items-center gap-4">
                    <Terminal className="w-5 h-5 text-emerald-500" />
                    <span className="text-[10px] font-black text-zinc-500 tracking-[0.4em] uppercase">Tactical_Kernel_Log</span>
                 </div>
                 <div className="flex gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-zinc-800 rounded-full" />
                    <div className="w-2 h-2 bg-zinc-800 rounded-full" />
                 </div>
              </div>
              
              <div className="space-y-3 mb-12">
                 {logs.map((log, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-6"
                    >
                       <span className="text-zinc-800 font-bold">[{new Date().toLocaleTimeString()}]</span>
                       <span className={i === logs.length - 1 ? "text-emerald-500 animate-pulse" : "text-zinc-500"}>{log}</span>
                    </motion.div>
                 ))}
              </div>

              <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-zinc-950 to-transparent pt-32">
                 <div className="flex items-center gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 group focus-within:border-emerald-500/50 transition-all">
                    <span className="text-emerald-500 font-black">$</span>
                    <input 
                       type="text" 
                       className="bg-transparent border-none outline-none flex-grow text-emerald-400 placeholder:text-zinc-800"
                       placeholder="Enter_Tactical_Override_Command..."
                    />
                    <div className="px-3 py-1 bg-white/5 rounded-md text-[8px] font-black text-zinc-700 uppercase tracking-widest">Execute_v5</div>
                 </div>
              </div>
           </div>
        </div>

        {/* System Diagnostics Sidebar */}
        <div className="col-span-4 space-y-8">
           <div className="obsidian-panel p-10">
              <div className="flex items-center gap-4 mb-8">
                 <Shield className="w-5 h-5 text-indigo-400" />
                 <span className="text-xs font-black uppercase tracking-widest text-zinc-500">Security_Node</span>
              </div>
              <div className="space-y-6">
                 {[
                   { label: "ENCRYPTION", val: "X_512_STABLE", color: "text-emerald-500" },
                   { label: "FIREWALL", val: "ACTIVE", color: "text-indigo-500" },
                   { label: "IP_ADDRESS", val: "192.168.1.104", color: "text-zinc-600" },
                 ].map(s => (
                    <div key={s.label} className="flex justify-between items-center">
                       <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">{s.label}</span>
                       <span className={`text-[10px] font-black uppercase ${s.color}`}>{s.val}</span>
                    </div>
                 ))}
              </div>
           </div>

           <div className="obsidian-panel p-10 flex-grow">
              <div className="flex items-center gap-4 mb-10">
                 <Network className="w-5 h-5 text-pink-500" />
                 <span className="text-xs font-black uppercase tracking-widest text-zinc-500">Neural_Synergy</span>
              </div>
              <div className="space-y-8">
                 {[
                   { label: "CORES", val: "128_VIRTUAL", progress: 42 },
                   { label: "TRAFFIC", val: "1.2GB/S", progress: 85 },
                   { label: "LOAD", val: "MEDIUM", progress: 65 },
                 ].map(s => (
                    <div key={s.label}>
                       <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] font-black text-zinc-700 uppercase tracking-widest">{s.label}</span>
                          <span className="text-[10px] font-black text-white">{s.val}</span>
                       </div>
                       <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${s.progress}%` }}
                             className="h-full bg-indigo-600"
                          />
                       </div>
                    </div>
                 ))}
              </div>
              
              <div className="mt-auto pt-10 border-t border-white/5 flex flex-col gap-6">
                 <button className="w-full flex items-center justify-center gap-4 py-6 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 hover:text-white transition-all">
                    <Cpu className="w-4 h-4" /> REBOOT_CORE
                 </button>
                 <button className="w-full flex items-center justify-center gap-4 py-6 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 hover:text-red-500 transition-all">
                    <Lock className="w-4 h-4" /> LOCK_SYSTEM
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
