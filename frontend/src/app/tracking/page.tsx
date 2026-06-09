"use client";

import { useState, useEffect } from "react";
import { MapPin, Navigation, Info, AlertCircle, Clock, Shield, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LiveTracking() {
  const [progress, setProgress] = useState(0);
  const [isOptimizing, setIsOptimizing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 0.2 : 0));
    }, 100);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Live Fleet Tracking</h1>
          <p className="text-gray-400 mt-1">Real-time GPS monitoring and route optimization.</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-sm font-medium text-white">24 Units Active</span>
          </div>
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
            <span className="text-sm font-medium text-white">3 Emergencies</span>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
        {/* Map Placeholder */}
        <div className="lg:col-span-3 glass-card overflow-hidden relative group">
          <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/-122.4194,37.7749,12,0/1200x800?access_token=none')] bg-cover opacity-60 mix-blend-luminosity filter contrast-125" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
          
          {/* Overlay Grid */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          {/* Map Controls */}
          <div className="absolute right-4 top-4 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-10 h-10 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 flex items-center justify-center text-white cursor-pointer hover:bg-white/10 transition-colors">
                {i === 1 ? '+' : i === 2 ? '-' : <Navigation className="w-4 h-4" />}
              </div>
            ))}
          </div>

          {/* Tracking Indicators */}
          <div 
            className="absolute transition-all duration-300 ease-linear"
            style={{ 
              left: `${20 + progress * 0.6}%`, 
              top: `${40 + Math.sin(progress / 10) * 10}%`,
              transform: `rotate(${progress % 20 < 10 ? 5 : -5}deg)`
            }}
          >
            <div className="relative">
              <div className="absolute inset-[-20px] rounded-full border-2 border-primary-500/50 animate-[ping_2s_infinite]" />
              <div className="absolute inset-[-40px] rounded-full border border-primary-500/30 animate-[ping_3s_infinite]" />
              <div className="bg-primary-600 p-2 rounded-full shadow-[0_0_20px_rgba(239,68,68,0.8)] border-2 border-white relative z-10 transition-transform">
                <Navigation className="text-white w-6 h-6 rotate-45" />
              </div>
              <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 whitespace-nowrap">
                <div className="text-[10px] font-bold text-primary-400 uppercase tracking-tighter">Unit AMB-A22</div>
                <div className="text-[9px] text-gray-500">{Math.round(4.5 - (progress / 100 * 4.5))} mins remaining</div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
            <div className="bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-cyan-500/20 max-w-sm">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">Route Optimizer</span>
              </div>
              <p className="text-xs text-gray-400">
                Alternative route detected via <span className="text-cyan-400">Sunset Blvd</span>. Saving approx. 120s due to sector 4 traffic congestion.
              </p>
            </div>
            
            <button className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg transition-all active:scale-95">
              RE-CALCULATE ALL ROUTES
            </button>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6 overflow-y-auto">
          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              Mission Details: EM-902
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm py-2 border-b border-white/5">
                <span className="text-gray-400">Assigned Unit</span>
                <span className="text-white font-mono">AMB-A22</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-white/5">
                <span className="text-gray-400">Target Hospital</span>
                <span className="text-white">City General</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-white/5">
                <span className="text-gray-400">Travel Distance</span>
                <span className="text-white">4.82 km (Optimized)</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-white/5">
                <span className="text-gray-400">Current Coords</span>
                <span className="text-cyan-400 font-mono text-[10px]">18.5204N, 73.8567E</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-5 space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary-400" />
              Green Corridor Status
            </h3>
            <div className="space-y-4">
              {[
                { name: "Junction 04", status: "Active", color: "text-green-400" },
                { name: "Main & 5th St", status: "Pending", color: "text-orange-400" },
                { name: "Hospital Entrance", status: "Queueing", color: "text-blue-400" },
              ].map((j) => (
                <div key={j.name} className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{j.name}</span>
                  <span className={cn("text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-white/5", j.color)}>
                    {j.status}
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-white/5">
                <p className="text-[10px] text-gray-500 leading-tight">
                  Signals are automated based on GPS proximity within 200m range.
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card p-5 border-primary-500/20 bg-primary-950/5">
            <button className="w-full flex items-center justify-between text-primary-400 hover:text-primary-300 transition-colors">
              <span className="text-xs font-bold uppercase tracking-widest">Emergency Override</span>
              <AlertCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
