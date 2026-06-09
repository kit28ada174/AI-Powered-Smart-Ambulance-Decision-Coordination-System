"use client";

import { Wifi, Shield, Cpu } from "lucide-react";

export default function DemoHeader() {
  return (
    <header className="h-14 bg-black/40 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">System Online</span>
        </div>
        <div className="h-4 w-px bg-white/10" />
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
          <Cpu className="w-3 h-3" />
          <span>v1.0.4-BETA</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="bg-primary-900/40 border border-primary-500/30 px-3 py-1 rounded-full flex items-center gap-2">
          <Shield className="w-3 h-3 text-primary-400" />
          <span className="text-[10px] font-bold text-primary-400 uppercase tracking-tighter neon-text-red">Demo Mode Active</span>
        </div>
        <div className="flex items-center gap-1 text-gray-500">
          <Wifi className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
