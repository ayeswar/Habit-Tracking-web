"use client";

import React, { useState, useEffect } from "react";
import { 
  Zap, Brain, Activity, Target, Shield, MessageSquare, Terminal, 
  Code, Cpu, Radio, Settings, Bell, ChevronRight, BarChart3, 
  Fingerprint, Sparkles, Send, Globe, Database, Volume2, RotateCcw,
  Wifi, BatteryCharging, HardDrive, Filter, Plus, Search, Layers, Flame,
  LayoutDashboard, ShoppingBag, Code2, Users, Lock, Crown,
  Clock, TrendingUp, History, Sliders
} from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useWarStore } from "@/store/useWarStore";
import { useWarSync } from "@/hooks/useWarSync";
import { useActivityTracker } from "@/hooks/useActivityTracker";
import { useVoiceCommands } from "@/hooks/useVoiceCommands";
import { useNotifications } from "@/hooks/useNotifications";

// Modular Aether Components
import { NeuralCore } from "@/components/Aether/NeuralCore";
import { IntelligenceHub } from "@/components/Aether/IntelligenceHub";
import { PulseFeed } from "@/components/Aether/PulseFeed";
import { NexusMarket } from "@/components/Aether/NexusMarket";
import { SystemConsole } from "@/components/Aether/SystemConsole";
import PerformanceChart from "@/components/PerformanceChart";

export default function AntigravityAetherZenith() {
  const { 
    isActive, timeLeft, currentBlock, mission, focusScore, streak, tasks, intensity,
    startWarMode, pauseWarMode, tick, toggleTask, fetchBriefing, setBlock, resetTimer
  } = useWarStore();

  const [isBooting, setIsBooting] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [systemLogs, setSystemLogs] = useState<string[]>([
    "INITIALIZING_ZENITH_PROTOCOL_v7.0",
    "UPLINK_STABLE_12.4_GB/S",
    "NEURAL_CACHE_OPTIMIZED"
  ]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  
  const rotateX = useTransform(springY, [-600, 600], [3, -3]);
  const rotateY = useTransform(springX, [-600, 600], [-3, 3]);

  const { sendNotification } = useNotifications();
  useWarSync("00000000-0000-0000-0000-000000000000");
  useActivityTracker();
  useVoiceCommands();

  useEffect(() => {
    const timer = setTimeout(() => setIsBooting(false), 3000);
    fetchBriefing("00000000-0000-0000-0000-000000000000");
    return () => clearTimeout(timer);
  }, [fetchBriefing]);

  useEffect(() => {
    let interval: any;
    if (isActive) {
      interval = setInterval(() => {
        tick();
        if (Math.random() > 0.9) {
          const events = ["FLUX_BALANCED", "MISSION_SYNC", "AGENTS_READY", "CORE_LOAD_NOMINAL"];
          setSystemLogs(prev => [...prev.slice(-3), events[Math.floor(Math.random() * events.length)]]);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, tick]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Canvas" },
    { id: "ai", icon: Sparkles, label: "Intelligence" },
    { id: "social", icon: Users, label: "Pulse" },
    { id: "market", icon: ShoppingBag, label: "Nexus" },
    { id: "console", icon: Code2, label: "Terminal" },
    { id: "settings", icon: Sliders, label: "Config" },
  ];

  return (
    <main 
      onMouseMove={handleMouseMove}
      className="bg-[#010103] overflow-hidden relative selection:bg-cyan-500/30 min-h-screen p-8"
    >
      <div className="liquid-mesh" />
      <div className="chromatic-scanline" />

      <AnimatePresence>
        {isBooting && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.1, filter: "blur(50px)" }}
            className="fixed inset-0 z-[200] bg-[#010103] flex flex-col items-center justify-center"
          >
             <motion.div 
              animate={{ rotate: 360, scale: [1, 1.2, 1], boxShadow: ["0 0 40px rgba(0,242,255,0.2)", "0 0 120px rgba(0,242,255,0.4)", "0 0 40px rgba(0,242,255,0.2)"] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="w-56 h-56 border-[0.1px] border-cyan-500/40 rounded-[3rem] flex items-center justify-center relative bg-black/80 backdrop-blur-3xl shadow-2xl"
             >
                <div className="absolute inset-0 bg-cyan-500/10 blur-[60px] animate-pulse" />
                <Fingerprint className="w-20 h-20 text-cyan-500" />
             </motion.div>
             <div className="mt-20 text-5xl font-space font-black tracking-[1.5em] text-cyan-500 uppercase flicker">ZENITH_OS_PRO</div>
             <div className="mt-4 text-[10px] text-zinc-800 font-mono tracking-[1em] uppercase">Tactical_Release_v7.0.4</div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        style={{ rotateX, rotateY }}
        className="jarvis-grid h-full w-full relative z-10"
      >
        {/* Universal Navigation */}
        <nav className="obsidian-panel flex flex-col items-center py-14 gap-10 z-50">
           <div className="w-16 h-16 bg-gradient-to-tr from-cyan-600 to-indigo-700 rounded-3xl flex items-center justify-center border border-white/10 mb-12 shadow-[0_0_50px_rgba(0,242,255,0.3)] hover:scale-110 transition-transform cursor-pointer">
              <Zap className="w-8 h-8 text-white animate-pulse" />
           </div>
           {navItems.map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative group p-4 rounded-2xl transition-all duration-700 ${activeTab === item.id ? 'bg-cyan-500/20 border border-cyan-500/50 scale-110 shadow-2xl shadow-cyan-500/20' : 'hover:bg-white/5 border border-transparent hover:scale-105'}`}
              >
                 <item.icon className={`w-8 h-8 transition-all duration-700 ${activeTab === item.id ? 'text-cyan-400 drop-shadow-[0_0_15px_rgba(0,242,255,0.8)]' : 'text-zinc-800 group-hover:text-cyan-400'}`} />
                 <div className="absolute left-24 px-8 py-4 rounded-[1.5rem] bg-black border border-cyan-500/30 text-[10px] font-black uppercase tracking-[0.5em] opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-50 shadow-[0_0_40px_rgba(0,242,255,0.3)]">
                    {item.label}
                 </div>
              </button>
           ))}
           <div className="mt-auto flex flex-col gap-8 opacity-60 hover:opacity-100 transition-opacity">
              <button className="p-4 text-zinc-800 hover:text-white transition-colors"><Settings className="w-6 h-6" /></button>
              <div className="w-12 h-12 rounded-full bg-zinc-950 border border-white/5 flex items-center justify-center shadow-inner group cursor-pointer">
                 <Lock className="w-5 h-5 text-zinc-900 group-hover:text-cyan-500 transition-colors" />
              </div>
           </div>
        </nav>

        {/* Dynamic Multi-Tab Workspace */}
        <section className="relative flex flex-col px-12 pt-12 overflow-hidden">
           <header className="flex justify-between items-center mb-20">
              <div className="flex gap-14 text-[10px] font-black tracking-[0.4em] text-cyan-500/60 uppercase">
                 <div className="flex items-center gap-4 transition-all hover:text-cyan-400 cursor-default"><Cpu className="w-5 h-5" /> KERNEL: ACTIVE</div>
                 <div className="flex items-center gap-4 transition-all hover:text-cyan-400 cursor-default"><Wifi className="w-5 h-5" /> LINK: SECURE</div>
                 <div className="flex items-center gap-4 transition-all hover:text-cyan-400 cursor-default"><BatteryCharging className="w-5 h-5" /> REGEN: 100%</div>
              </div>
              <div className="flex items-center gap-12">
                 <div className="text-[11px] font-black text-zinc-800 tracking-[0.8em] uppercase">SECTOR_//_{activeTab.toUpperCase()}</div>
                 <button className="p-5 rounded-[1.5rem] bg-white/5 border border-white/5 relative group hover:border-cyan-500/30 transition-all">
                    <Bell className="w-6 h-6 text-zinc-800 group-hover:text-cyan-500 transition-colors" />
                    <div className="absolute top-5 right-5 w-2.5 h-2.5 bg-pink-500 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
                 </button>
              </div>
           </header>

           <div className="flex-grow">
              <AnimatePresence mode="wait">
                 {activeTab === "dashboard" && (
                    <motion.div key="dashboard" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }}>
                       <NeuralCore 
                        isActive={isActive}
                        timeLeft={timeLeft}
                        formatTime={formatTime}
                        startWarMode={startWarMode}
                        pauseWarMode={pauseWarMode}
                        resetTimer={resetTimer}
                        streak={streak}
                       />
                       
                       {/* Mission Progress Timeline */}
                       <div className="mt-20 max-w-5xl mx-auto obsidian-panel p-10 flex items-center justify-between border-glow-cyan">
                          <div className="flex items-center gap-6">
                             <Clock className="w-8 h-8 text-cyan-500" />
                             <div>
                                <div className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">Mission_Timeline</div>
                                <div className="text-xl font-bold tracking-tight">PHASE_II: EXECUTION</div>
                             </div>
                          </div>
                          <div className="flex-grow mx-16 h-1 bg-zinc-950 rounded-full relative overflow-hidden">
                             <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: "65%" }}
                               className="h-full bg-cyan-500 shadow-[0_0_20px_rgba(0,242,255,0.6)]"
                             />
                          </div>
                          <div className="text-right">
                             <div className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">Target_Eta</div>
                             <div className="text-xl font-bold text-cyan-500">02:45:00</div>
                          </div>
                       </div>
                    </motion.div>
                 )}
                 {activeTab === "ai" && <motion.div key="ai" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><IntelligenceHub /></motion.div>}
                 {activeTab === "social" && <motion.div key="social" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><PulseFeed /></motion.div>}
                 {activeTab === "market" && <motion.div key="market" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><NexusMarket /></motion.div>}
                 {activeTab === "console" && <motion.div key="console" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><SystemConsole /></motion.div>}
                 {activeTab === "settings" && (
                    <motion.div key="settings" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-4xl mx-auto space-y-10">
                       <h2 className="text-4xl font-space font-black tracking-tighter uppercase heading-gradient mb-16 text-center">System_Configuration</h2>
                       <div className="grid grid-cols-2 gap-10">
                          {[
                             { label: 'Neural_Intensity', desc: 'Adjust agent processing depth.', icon: Zap, val: 'ULTRA' },
                             { label: 'Uplink_Encryption', desc: 'Secure links via AES-512.', icon: Shield, val: 'ACTIVE' },
                             { label: 'Haptic_Feedback', desc: 'Interface tactile resonance.', icon: Activity, val: 'ENABLED' },
                             { label: 'Dark_Sync', desc: 'Obsidian-level night optimization.', icon: Database, val: 'LEVEL_X' },
                          ].map((s, i) => (
                             <div key={i} className="obsidian-panel p-10 group hover:border-cyan-500/30 transition-all cursor-pointer">
                                <div className="flex justify-between items-center mb-6">
                                   <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-cyan-500/20 transition-all">
                                      <s.icon className="w-6 h-6 text-zinc-600 group-hover:text-cyan-400" />
                                   </div>
                                   <div className="px-4 py-1 bg-cyan-500/10 rounded-full text-[9px] font-black text-cyan-500 tracking-widest uppercase">{s.val}</div>
                                </div>
                                <h4 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">{s.label}</h4>
                                <p className="text-sm text-zinc-600">{s.desc}</p>
                             </div>
                          ))}
                       </div>
                       <button className="w-full py-8 bg-indigo-600 rounded-[2rem] font-space font-black text-xs uppercase tracking-[0.6em] shadow-[0_0_60px_rgba(79,70,229,0.3)] hover:scale-[1.02] transition-all">Apply_New_Manifest</button>
                    </motion.div>
                 )}
              </AnimatePresence>
           </div>
        </section>

        {/* Multi-Dimensional Analytics Wing */}
        <aside className="insights-wing space-y-12 overflow-y-auto pr-3 custom-scrollbar">
           {/* Biometric User ID */}
           <div className="obsidian-panel p-12 relative overflow-hidden group hover:border-indigo-500/30 transition-all cursor-pointer">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 blur-[80px] rounded-full group-hover:bg-indigo-500/20 transition-all" />
              <div className="flex items-center gap-8 mb-12">
                 <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-tr from-cyan-400 via-indigo-600 to-purple-600 p-[1px] shadow-2xl group-hover:scale-105 transition-transform">
                    <div className="w-full h-full rounded-[2rem] bg-[#05050a] flex items-center justify-center">
                       <Fingerprint className="w-12 h-12 text-cyan-400" />
                    </div>
                 </div>
                 <div>
                    <div className="text-[12px] font-black text-zinc-800 uppercase tracking-[0.2em] mb-2">Soldier_ID_//_42</div>
                    <div className="text-4xl font-black text-white glow-cyan tracking-tighter">ZENITH_PRIME</div>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-8">
                 <div className="bg-white/5 rounded-[2rem] p-8 border border-white/5 relative group/card">
                    <History className="absolute top-6 right-6 w-4 h-4 text-zinc-900 group-hover/card:text-cyan-500 transition-colors" />
                    <div className="text-[10px] font-black text-zinc-800 uppercase mb-4 tracking-widest">Global_Rank</div>
                    <div className="text-3xl font-black text-cyan-500">PLATINUM_V</div>
                 </div>
                 <div className="bg-white/5 rounded-[2rem] p-8 border border-white/5 relative group/card">
                    <TrendingUp className="absolute top-6 right-6 w-4 h-4 text-zinc-900 group-hover/card:text-purple-500 transition-colors" />
                    <div className="text-[10px] font-black text-zinc-800 uppercase mb-4 tracking-widest">XP_Total</div>
                    <div className="text-3xl font-black text-purple-500">{(streak * 1250).toLocaleString()}</div>
                 </div>
              </div>
           </div>

           {/* Real-time Telemetry */}
           <div className="obsidian-panel p-12">
              <div className="flex justify-between items-center mb-12">
                 <div className="flex items-center gap-5">
                    <Activity className="w-6 h-6 text-cyan-400 animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-widest text-zinc-500">Neural_Synergy_Flux</span>
                 </div>
                 <BarChart3 className="w-6 h-6 text-zinc-900" />
              </div>
              <PerformanceChart />
              <div className="mt-14 space-y-10">
                 <div>
                    <div className="flex justify-between text-[11px] font-black text-zinc-800 uppercase mb-5 tracking-widest">Execution_Index</div>
                    <div className="h-2.5 w-full bg-zinc-950 rounded-full overflow-hidden p-[1px] border border-white/5 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]">
                       <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${focusScore}%` }} 
                          className="h-full bg-gradient-to-r from-cyan-600 via-indigo-500 to-cyan-400 shadow-[0_0_25px_rgba(0,242,255,0.6)] rounded-full" 
                       />
                    </div>
                 </div>
              </div>
           </div>

           {/* Live Operational Logs */}
           <div className="obsidian-panel p-12 flex-grow flex flex-col relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,242,255,0.05),transparent_60%)]" />
              <div className="flex justify-between items-center mb-12 pb-8 border-b border-white/5 relative">
                 <div className="flex items-center gap-5">
                    <Terminal className="w-6 h-6 text-cyan-500" />
                    <span className="text-xs font-black uppercase tracking-widest text-zinc-700">Aether_Prime_Logs</span>
                 </div>
                 <div className="flex gap-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.6)]" />
                    <div className="w-3 h-3 bg-zinc-900 rounded-full" />
                 </div>
              </div>
              <div className="space-y-6 font-mono text-[11px] text-zinc-800 flex-grow relative">
                 {systemLogs.map((log, i) => (
                    <div key={i} className="flex gap-8 group/log">
                       <span className="text-zinc-950 font-black opacity-30 group-hover/log:opacity-100 transition-opacity">[{new Date().toLocaleTimeString()}]</span>
                       <span className={i === systemLogs.length - 1 ? "text-cyan-500/80 animate-pulse font-bold" : "group-hover:text-zinc-600 transition-colors"}>{log}</span>
                    </div>
                 ))}
              </div>
              <button className="w-full mt-12 py-7 bg-white/5 rounded-[2rem] border border-white/5 text-[11px] font-black uppercase tracking-[0.5em] text-zinc-800 hover:text-white hover:bg-cyan-500/10 transition-all shadow-2xl relative">
                 Request_Strategic_Report
              </button>
           </div>
        </aside>
      </motion.div>
    </main>
  );
}
