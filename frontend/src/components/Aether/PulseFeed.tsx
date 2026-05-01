"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, MessageSquare, Share2, Zap, MoreHorizontal, ShieldCheck } from "lucide-react";

const SAMPLE_POSTS = [
  { id: 1, user: "COMMANDER_ONE", rank: "ELITE", content: "Just initiated a high-intensity 6-hour code block for the Neural Link API. Focus stability at 99%.", streak: 42, ignites: 1250, echoes: 42 },
  { id: 2, user: "SOLDIER_X", rank: "PLATINUM", content: "Execution streak verified. 12 days of 18-hour cycles. Antigravity OS is the only way to play the game.", streak: 12, ignites: 850, echoes: 12 },
  { id: 3, user: "NEURAL_ARCHITECT", rank: "LEGEND", content: "New 'Neural Scan' module deployed to the Nexus. Check out the telemetry upgrades.", streak: 156, ignites: 4200, echoes: 89 },
  { id: 4, user: "DEV_ZERO", rank: "GOLD", content: "Starting the day with a 2-hour strategic briefing. Goal: Complete the Marketplace manifest.", streak: 5, ignites: 120, echoes: 5 },
];

export const PulseFeed: React.FC = () => {
  return (
    <div className="flex-grow pt-8 max-w-6xl mx-auto px-4 overflow-y-auto custom-scrollbar h-[80vh]">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-space font-black tracking-tighter heading-gradient uppercase">Global_Neural_Pulse</h2>
        <div className="flex gap-4">
           <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-white transition-all cursor-pointer">Most_Ignited</div>
           <div className="px-6 py-2 bg-indigo-600 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white shadow-lg shadow-indigo-500/20 cursor-pointer">Live_Executions</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10">
        {SAMPLE_POSTS.map((post, i) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="obsidian-panel p-10 group hover:border-cyan-500/30 transition-all cursor-pointer relative"
          >
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full group-hover:bg-cyan-500/10 transition-all" />
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-[1px] shadow-lg shadow-indigo-500/20">
                  <div className="w-full h-full rounded-2xl bg-[#080810] flex items-center justify-center font-black text-xl">
                    {post.user[0]}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-black tracking-tight text-white">{post.user}</span>
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-zinc-600">
                    <span className="text-cyan-500">{post.rank}</span>
                    <div className="w-1 h-1 bg-zinc-800 rounded-full" />
                    <span>STREAK: {post.streak}D</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                 <span className="text-[10px] font-black text-emerald-500 tracking-widest">LIVE</span>
              </div>
            </div>

            <p className="text-zinc-300 text-lg leading-relaxed mb-10 font-medium italic opacity-90">
              "{post.content}"
            </p>

            <div className="flex items-center justify-between pt-8 border-t border-white/5">
              <div className="flex items-center gap-8">
                <button className="flex items-center gap-3 text-[11px] font-black text-zinc-600 hover:text-orange-500 transition-colors group/btn">
                  <Flame className="w-5 h-5 group-hover/btn:scale-125 transition-transform" /> {post.ignites}
                </button>
                <button className="flex items-center gap-3 text-[11px] font-black text-zinc-600 hover:text-cyan-400 transition-colors group/btn">
                  <MessageSquare className="w-5 h-5 group-hover/btn:scale-125 transition-transform" /> {post.echoes}
                </button>
              </div>
              <button className="flex items-center gap-3 text-[11px] font-black text-zinc-600 hover:text-white transition-colors group/btn">
                <Share2 className="w-5 h-5 group-hover/btn:scale-125 transition-transform" /> Transmit
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Footer Load More */}
      <div className="mt-16 pb-20 text-center">
         <button className="px-12 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] text-zinc-600 hover:text-white hover:border-cyan-500/50 transition-all">
            Decrypt_More_Executions
         </button>
      </div>
    </div>
  );
};
