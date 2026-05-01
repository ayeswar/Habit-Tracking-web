"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Bot, Send, Brain, Fingerprint, RefreshCw, 
  Search, Shield, Layout, Target, Zap
} from "lucide-react";

const AGENTS = [
  { id: 'commander', name: 'COMMAND_ALPHA', role: 'STAIR_STRATEGIST', desc: 'High-intensity execution and mission planning.' },
  { id: 'researcher', name: 'NEURAL_ORACLE', role: 'DATA_MINER', desc: 'Global trend analysis and knowledge synthesis.' },
  { id: 'coder', name: 'KERNEL_SYNTH', role: 'CORE_ARCHITECT', desc: 'Backend optimization and agent-driven coding.' },
];

export const IntelligenceHub: React.FC = () => {
  const [activeAgent, setActiveAgent] = useState(AGENTS[0]);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Neural link established. Command Alpha active. What mission protocol shall we initiate?' }
  ]);

  return (
    <div className="flex-grow pt-8 max-w-7xl mx-auto px-4 h-[80vh] flex gap-10">
      
      {/* Agent Selection Sidebar */}
      <div className="w-80 flex flex-col gap-6">
         <h3 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.5em] mb-4">Neural_Cores</h3>
         {AGENTS.map(agent => (
            <button 
              key={agent.id}
              onClick={() => setActiveAgent(agent)}
              className={`p-8 obsidian-panel text-left group transition-all ${activeAgent.id === agent.id ? 'border-indigo-500/50 bg-indigo-500/5 shadow-2xl' : 'hover:border-white/10 opacity-50 hover:opacity-80'}`}
            >
               <div className="flex items-center gap-4 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${activeAgent.id === agent.id ? 'bg-indigo-600' : 'bg-white/5'}`}>
                     <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                     <div className="text-xs font-black tracking-tight">{agent.name}</div>
                     <div className="text-[8px] font-bold text-zinc-600 uppercase">{agent.role}</div>
                  </div>
               </div>
               <p className="text-[10px] text-zinc-500 leading-relaxed">{agent.desc}</p>
            </button>
         ))}
         
         <div className="mt-auto obsidian-panel p-8">
            <div className="flex items-center gap-3 mb-6">
               <Shield className="w-4 h-4 text-emerald-500" />
               <span className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Memory_Security</span>
            </div>
            <div className="space-y-4">
               <div className="flex justify-between text-[8px] font-black uppercase text-zinc-800"><span>Short_Term</span><span>Active</span></div>
               <div className="flex justify-between text-[8px] font-black uppercase text-zinc-800"><span>Long_Term</span><span>Vector_Indexed</span></div>
               <div className="flex justify-between text-[8px] font-black uppercase text-zinc-800"><span>Encryption</span><span>AES_X_512</span></div>
            </div>
         </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-grow flex flex-col gap-6 relative">
         <div className="absolute top-0 right-0 p-6 flex gap-4 text-[9px] font-black text-zinc-700 uppercase tracking-widest pointer-events-none">
            <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> SYNC: ACTIVE</div>
            <div className="flex items-center gap-2"><Layout className="w-3 h-3" /> BUFFER: 0MS</div>
         </div>

         <div className="flex-grow obsidian-panel p-12 overflow-y-auto custom-scrollbar flex flex-col gap-10">
            {messages.map((msg, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
               >
                  <div className={`max-w-[70%] p-8 rounded-[2.5rem] relative ${msg.role === 'user' ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-500/20' : 'bg-white/5 border border-white/5 text-zinc-200'}`}>
                     <div className="flex items-center gap-2 mb-4 text-[9px] font-black opacity-40 uppercase tracking-widest">
                        {msg.role === 'user' ? <Fingerprint className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                        {msg.role === 'user' ? 'AUTH_SOLDIER' : activeAgent.name}
                     </div>
                     <p className="text-base leading-relaxed font-medium">{msg.content}</p>
                     
                     {msg.role === 'assistant' && (
                        <div className="mt-8 flex gap-4">
                           <button className="px-4 py-2 bg-white/5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Optimize_Tactics</button>
                           <button className="px-4 py-2 bg-white/5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Verify_Links</button>
                        </div>
                     )}
                  </div>
               </motion.div>
            ))}
         </div>

         <div className="relative group mt-auto">
            <div className="absolute inset-0 bg-indigo-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative premium-glass rounded-[3rem] p-4 flex items-center gap-6 border-indigo-500/30">
               <div className="w-16 h-16 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-indigo-500/40">
                  <Sparkles className="w-8 h-8 text-white" />
               </div>
               <input 
                  type="text" 
                  placeholder={`Engage with ${activeAgent.name}... describe your objective`}
                  className="flex-grow bg-transparent border-none outline-none text-base font-medium placeholder:text-zinc-600 px-4"
               />
               <button className="bg-white text-black p-6 rounded-[1.5rem] hover:scale-110 transition-all shadow-xl">
                  <Send className="w-6 h-6" />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
