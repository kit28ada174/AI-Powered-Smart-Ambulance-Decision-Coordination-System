import { useState, useEffect } from "react";
import { Play, Settings, RefreshCw, Activity, Zap, Shield, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SimulationCenter() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeSector, setActiveSector] = useState(1);
  const [progress, setProgress] = useState(0);
  const [isManualOverride, setIsManualOverride] = useState(false);
  const [activeMission, setActiveMission] = useState<any>(null);

  useEffect(() => {
    const fetchLatestMission = async () => {
      try {
        const resp = await fetch("http://localhost:8000/api/requests/");
        const data = await resp.json();
        if (data.length > 0) {
          const latest = data[data.length - 1];
          if (latest.status === "Dispatching" || latest.status === "En Route") {
            setActiveMission(latest);
            // Optionally auto-start if it's a new mission
            if (!isRunning && progress === 0) {
              setIsRunning(true);
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch simulation mission:", err);
      }
    };

    const interval = setInterval(fetchLatestMission, 5000);
    return () => clearInterval(interval);
  }, [isRunning, progress]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setProgress((prev: number) => {
          if (prev >= 100) {
            setIsRunning(false);
            return 100;
          }
          const next = prev + 0.5;
          if (next > 75) setActiveSector(4);
          else if (next > 50) setActiveSector(3);
          else if (next > 25) setActiveSector(2);
          return next;
        });
      }, 50);
    } else {
      // Don't reset if we just finished, let them see 100%
      if (progress < 100) {
        setProgress(0);
        setActiveSector(1);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, progress]);

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">AI Simulation Center</h1>
          <p className="text-gray-400 mt-1">Advanced corridor preemption and emergency routing simulation.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsManualOverride(!isManualOverride)}
            className={cn(
              "px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all border",
              isManualOverride 
                ? "bg-cyan-500/10 border-cyan-500 text-cyan-400" 
                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
            )}
          >
            <Zap className="w-4 h-4" /> MANUAL OVERRIDE
          </button>
          <button 
            onClick={() => setIsRunning(!isRunning)}
            className={cn(
              "px-8 py-3 rounded-2xl font-bold text-white flex items-center gap-3 transition-all",
              isRunning 
                ? "bg-primary-600 shadow-[0_0_20px_rgba(239,68,68,0.4)]" 
                : "bg-green-600 shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            )}
          >
            {isRunning ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
            {isRunning ? "STOP SIMULATION" : "START SIMULATION"}
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        <div className="lg:col-span-8 glass-card relative overflow-hidden flex flex-col group">
          <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
            <div className="flex gap-4">
              {[1, 2, 3, 4].map(s => (
                <button 
                  key={s}
                  onClick={() => setActiveSector(s)}
                  className={cn(
                    "px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest transition-all",
                    activeSector === s ? "bg-cyan-500 text-white" : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  Sector 0{s}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span>Network Latency: 12ms</span>
            </div>
          </div>

          {/* Map Simulation Area */}
          <div className="flex-1 relative bg-[#0a0a0a] overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none" 
              style={{ backgroundImage: 'radial-gradient(#ffffff10 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            <svg className="absolute inset-0 w-full h-full p-12">
              <path 
                id="mainCoords"
                d="M 100 100 C 400 100 200 500 700 300" 
                fill="none" 
                stroke={isRunning ? "#06b6d440" : "#ffffff05"} 
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path 
                id="simPath"
                d="M 100 100 C 400 100 200 500 700 300" 
                fill="none" 
                stroke={isRunning ? "#06b6d4" : "#ffffff10"} 
                strokeWidth="2"
                strokeDasharray="8 8"
                className={isRunning ? "animate-[dash_10s_linear_infinite]" : ""}
              />
              {isRunning && (
                <g>
                  <circle r="12" fill="#ef4444" className="filter drop-shadow-[0_0_12px_#ef4444]">
                    <animateMotion dur="10s" repeatCount="indefinite">
                      <mpath href="#simPath" />
                    </animateMotion>
                  </circle>
                  <circle r="20" fill="none" stroke="#ef4444" strokeWidth="1" opacity="0.4">
                    <animateMotion dur="10s" repeatCount="indefinite">
                      <mpath href="#simPath" />
                    </animateMotion>
                    <animate attributeName="r" from="12" to="24" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.4" to="0" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                </g>
              )}
            </svg>

            {/* Interactive Junctions with State */}
            {[
              { id: 'J01', top: '100px', left: '100px', threshold: 0 },
              { id: 'J02', top: '140px', left: '380px', threshold: 30 },
              { id: 'J03', top: '380px', left: '250px', threshold: 65 },
              { id: 'J04', top: '300px', left: '700px', threshold: 95 }
            ].map((j) => (
              <div 
                key={j.id}
                className="absolute flex flex-col items-center gap-2"
                style={{ top: j.top, left: j.left, transform: 'translate(-50%, -50%)' }}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-700 font-mono text-[8px] font-bold",
                  progress >= j.threshold || isManualOverride
                    ? "bg-green-500/10 border-green-500 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.3)]" 
                    : "bg-red-500/10 border-red-500 text-red-400"
                )}>
                  {j.id}
                </div>
                {(progress >= j.threshold || isManualOverride) && (
                  <div className="absolute top-12 whitespace-nowrap px-2 py-0.5 rounded bg-green-500/20 text-green-400 text-[8px] font-bold uppercase animate-bounce">
                    PREEMPTED
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-6 bg-black/40 border-t border-white/5 backdrop-blur-md">
            <div className="grid grid-cols-3 gap-6">
              {[
                { label: "Signal Preemption", value: "98%", status: "OPTIMIZED", color: "text-green-400" },
                { label: "Congestion Bypass", value: "+4.2m", status: "GAINED", color: "text-cyan-400" },
                { label: "Avg Speed Increase", value: "+22%", status: "IMPROVED", color: "text-blue-400" },
              ].map((m, i) => (
                <div key={i}>
                  <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">{m.label}</div>
                  <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-bold text-white">{m.value}</div>
                    <div className={cn("text-[8px] font-bold px-1.5 py-0.5 rounded bg-white/5", m.color)}>{m.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6">
            <h3 className="font-bold text-white mb-6 uppercase tracking-widest text-sm flex items-center gap-2">
              <Settings className="w-4 h-4" /> Simulation Params
            </h3>
            <div className="space-y-6">
              {[
                { label: "Traffic Density", value: 65 },
                { label: "Weather Severity", value: 15 },
                { label: "Ambulance Speed", value: 85 },
              ].map((param, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-gray-400">{param.label}</span>
                    <span className="text-white">{param.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-white/20 rounded-full" style={{ width: `${param.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 border-orange-500/20 bg-orange-950/5">
            <h3 className="font-bold text-white mb-4 uppercase tracking-widest text-sm flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-400" /> Signal Overrides
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((s) => (
                <div 
                  key={s} 
                  className={cn(
                    "p-3 rounded-xl border transition-all duration-500 flex flex-col items-center gap-1",
                    isManualOverride || activeSector === s
                      ? "bg-orange-500/10 border-orange-500/50" 
                      : "bg-white/5 border-white/10"
                  )}
                >
                  <div className="text-[8px] font-bold text-gray-500 uppercase">Sector 0{s}</div>
                  <div className={cn(
                    "text-[10px] font-bold",
                    isManualOverride || activeSector === s ? "text-orange-400 shadow-sm" : "text-gray-700"
                  )}>
                    {isManualOverride || activeSector === s ? "PREEMPTED" : "AUTO"}
                  </div>
                </div>
              ))}
            </div>
            {isManualOverride && (
              <div className="mt-4 p-2 rounded bg-orange-500/10 border border-orange-500/20 text-center">
                <span className="text-[10px] font-bold text-orange-400 animate-pulse tracking-widest uppercase">
                  Manual Master Overide Active
                </span>
              </div>
            )}
          </div>

          <div className="glass-card p-6 border-green-500/10">
            <div className="flex items-center gap-3 text-green-400 mb-4">
              <Shield className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Hospital Status</span>
            </div>
            <div className="text-[10px] text-gray-500">
              {isRunning 
                ? "Emergency Alert transmitted to City General Hospital. Cardiac Team standby confirmed." 
                : "No active transmissions."}
            </div>
          </div>

          <div className="glass-card p-6 border-primary-500/10">
            <div className="flex items-center gap-3 text-primary-400 mb-4">
              <Activity className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Active Mission Info</span>
            </div>
            {activeMission ? (
              <div className="space-y-3">
                <div className="flex justify-between text-[10px]">
                  <span className="text-gray-500">ID:</span>
                  <span className="text-white font-bold">EM-{activeMission.id}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-gray-500">Unit:</span>
                  <span className="text-cyan-400 font-bold">{activeMission.assigned_ambulance_id}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-gray-500">Priority:</span>
                  <span className="text-red-400 font-bold">{(activeMission.priority_score * 10).toFixed(1)}/10</span>
                </div>
                <div className="text-[10px] text-gray-400 border-t border-white/5 pt-2">
                  Dest: <span className="text-gray-300">{activeMission.location}</span>
                </div>
              </div>
            ) : (
              <div className="text-[10px] text-gray-500 italic">No live mission synced. Start simulation or create a request.</div>
            )}
          </div>

          <div className="glass-card p-6 border-primary-500/10">
            <div className="flex items-center gap-3 text-primary-400 mb-4">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Active Conflicts</span>
            </div>
            <div className="text-[10px] text-gray-500">No signal conflicts detected in current simulation run.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
