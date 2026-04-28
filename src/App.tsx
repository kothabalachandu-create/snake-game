/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-sans overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Dynamic Background Noise/Texture */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Glowing Orbs for Atmosphere */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-500/10 blur-[120px] rounded-full" />

      {/* Navigation Header */}
      <header className="relative z-10 w-full p-6 flex justify-between items-center border-b border-white/5 backdrop-blur-sm bg-black/20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center border-2 border-cyan-400 rotate-45 group hover:rotate-90 transition-transform duration-500">
             <div className="bg-cyan-400 w-4 h-4 shadow-[0_0_15px_rgba(34,211,238,0.8)]" />
          </div>
          <div>
            <h1 className="text-xl font-black italic tracking-tighter uppercase leading-none">Neon Rhythm</h1>
            <span className="text-[10px] font-mono text-cyan-400/60 uppercase tracking-[0.3em]">Protocol OS // v1.0.4</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-8 text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
          <span className="hover:opacity-100 cursor-pointer transition-opacity">Neural Link</span>
          <span className="hover:opacity-100 cursor-pointer transition-opacity">Simulation</span>
          <span className="hover:opacity-100 cursor-pointer transition-opacity">Archives</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-500/60">System Online</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 container mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 p-8 h-full">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-2 lg:order-1"
        >
          <MusicPlayer />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2"
        >
          <SnakeGame />
        </motion.div>

        <motion.aside 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden xl:flex flex-col gap-8 order-3 w-[260px]"
        >
          <div className="p-6 border border-white/5 bg-white/5 rounded-2xl space-y-4 backdrop-blur-md">
            <h4 className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em]">Data Stream</h4>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-white/60">Buffer_{i}:</span>
                  <span className="text-cyan-400">{Math.random().toFixed(4)}</span>
                </div>
              ))}
            </div>
            <div className="h-[1px] w-full bg-white/5" />
            <div className="flex justify-between items-center text-[11px] font-mono">
              <span className="text-white/60">Latency:</span>
              <span className="text-emerald-400">12ms</span>
            </div>
          </div>

          <div className="p-6 border border-fuchsia-500/20 bg-fuchsia-500/5 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-mono text-fuchsia-400/60 uppercase tracking-[0.2em]">Protocol Logs</h4>
              <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-ping" />
            </div>
            <div className="space-y-1 text-[9px] font-mono text-fuchsia-200/40 uppercase leading-relaxed">
              <p>{'>'} LOADING GRID...</p>
              <p>{'>'} SYNCOPATING AUDIO...</p>
              <p>{'>'} NEURAL INTERFACE READY</p>
              <p>{'>'} STANDBY FOR INPUT</p>
            </div>
          </div>
        </motion.aside>
      </main>

      {/* Footer / Status Bar */}
      <footer className="relative z-10 w-full p-4 border-t border-white/5 bg-black/40 backdrop-blur-sm flex justify-between items-center px-12 overflow-hidden">
        <div className="flex gap-12 text-[9px] font-mono text-white/20 uppercase tracking-[0.3em]">
          <span>© 2026 CYBER_NEON_NET</span>
          <span className="hidden sm:inline">User identified: GUEST_0428</span>
          <span className="hidden md:inline">Region: TYO_SEC_01</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
               <div key={i} className="w-3 h-1 bg-cyan-400/40" />
            ))}
          </div>
          <span className="text-[9px] font-mono text-cyan-400 tracking-[0.4em]">CONNECTED</span>
        </div>
      </footer>
    </div>
  );
}

