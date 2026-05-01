"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Code2, Globe, Database, Volume2, ChevronRight, Cpu, 
  ShieldAlert, Sparkles, Terminal, ShoppingBag, Radio
} from "lucide-react";

const CATEGORIES = ["ALL_TOOLS", "AI_AGENTS", "DEVELOPER_X", "PRODUCTIVITY", "NEURAL_LINK"];

const TOOLS = [
  { id: 1, title: 'Neural Coder v2', desc: 'Auto-generate complex backend logic with specialized agents.', icon: Code2, tier: 'DEV_ELITE', price: '4,200 XP', tags: ["BACKEND", "AI"] },
  { id: 2, title: 'Social Oracle', desc: 'Predict market trends and optimize engagement metrics.', icon: Globe, tier: 'FREE', price: '0 XP', tags: ["SOCIAL", "DATA"] },
  { id: 3, title: 'Sentinel DB', desc: 'Automated DB scaling and backup protocol via neural sync.', icon: Database, tier: 'PRO_TIER', price: '1,500 XP', tags: ["INFRA", "SECURITY"] },
  { id: 4, title: 'Vox Commander', desc: 'Full system control via high-fidelity neural voice link.', icon: Volume2, tier: 'PRO_TIER', price: '2,000 XP', tags: ["UI", "ACCESSIBILITY"] },
  { id: 5, title: 'Aether Sync', desc: 'Low-latency multi-device state synchronization protocol.', icon: Radio, tier: 'FREE', price: '0 XP', tags: ["CORE", "SYNC"] },
  { id: 6, title: 'Jarvis Console', desc: 'Customizable AI command center with 3D telemetry.', icon: Terminal, tier: 'DEV_TIER', price: '1,000 XP', tags: ["UI", "TOOLS"] },
];

export const NexusMarket: React.FC = () => {
  return (
    <div className="flex-grow pt-8 max-w-7xl mx-auto px-4 h-[80vh] overflow-y-auto custom-scrollbar">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h3 className="text-[11px] font-black text-zinc-600 uppercase tracking-[0.6em] mb-4">The_Nexus_Manifest</h3>
          <h2 className="text-5xl font-space font-black tracking-tighter heading-gradient uppercase">Tool_Exchange</h2>
        </div>
        <div className="flex gap-4 p-2 bg-white/5 border border-white/5 rounded-[2rem] backdrop-blur-xl">
          {CATEGORIES.map(cat => (
             <button key={cat} className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${cat === "ALL_TOOLS" ? "bg-indigo-600 text-white shadow-lg" : "text-zinc-500 hover:text-white"}`}>
                {cat}
             </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-10">
        {TOOLS.map((tool, i) => (
          <motion.div 
            key={tool.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="obsidian-panel p-10 group hover:border-indigo-500/50 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/5 blur-3xl rounded-full group-hover:bg-indigo-500/10 transition-all" />
            
            <div className="flex justify-between items-start mb-8">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-all shadow-lg group-hover:shadow-indigo-500/40">
                 <tool.icon className="w-8 h-8 text-indigo-400 group-hover:text-white" />
              </div>
              <div className="flex flex-col items-end">
                <span className={`text-[10px] font-black tracking-widest px-3 py-1 rounded-full mb-2 ${tool.tier === "FREE" ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-500/10 text-indigo-500"}`}>
                   {tool.tier}
                </span>
                <span className="text-[10px] font-bold text-zinc-600">{tool.price}</span>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-indigo-400 transition-colors">{tool.title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed mb-10 h-12 overflow-hidden">{tool.desc}</p>

            <div className="flex flex-wrap gap-2 mb-10">
               {tool.tags.map(tag => (
                  <span key={tag} className="text-[8px] font-black text-zinc-700 border border-white/5 px-2 py-1 rounded-md uppercase tracking-widest">{tag}</span>
               ))}
            </div>

            <div className="flex justify-between items-center pt-8 border-t border-white/5">
              <div className="flex items-center gap-2">
                 <ShieldAlert className="w-3 h-3 text-zinc-800" />
                 <span className="text-[9px] font-bold text-zinc-800 uppercase tracking-widest italic">Dev_Verified</span>
              </div>
              <div className="flex items-center gap-2 text-indigo-500 font-black text-[10px] uppercase tracking-widest group-hover:gap-4 transition-all">
                 Manifest <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Developer Invite Card */}
      <div className="mt-20 p-16 obsidian-panel bg-gradient-to-r from-indigo-900/10 to-transparent flex justify-between items-center">
         <div>
            <h3 className="text-3xl font-space font-bold mb-3 tracking-tight text-white">Scale_Your_Neural_Tools</h3>
            <p className="text-zinc-500 text-lg">Join the Antigravity developer nexus and deploy your AI agents to 12K+ users.</p>
         </div>
         <button className="px-12 py-6 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] hover:scale-105 transition-transform flex items-center gap-4 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
            <Cpu className="w-5 h-5" /> Start_Deploying
         </button>
      </div>
    </div>
  );
};
