import { useEffect, useState } from "react";
import { 
  Ambulance, 
  Hospital, 
  Activity, 
  TrendingUp, 
  AlertCircle,
  Clock,
  ArrowRight
} from "lucide-react";
import { useAppContext } from "@/lib/context";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { activeMissions, addMission } = useAppContext();
  const [analytics, setAnalytics] = useState<any>({
    total_emergencies: 0,
    avg_response_time: 0,
    hospital_stats: [],
    ambulance_utilization: 0
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const resp = await fetch("http://localhost:8000/api/analytics/");
        const data = await resp.json();
        setAnalytics(data);
      } catch (err) {
        console.error("Failed to fetch analytics:", err);
      }
    };
    fetchAnalytics();
  }, []);

  useEffect(() => {
    const fetchMissions = async () => {
      try {
        const resp = await fetch("http://localhost:8000/api/emergency/");
        const data = await resp.json();
        // Clear and add all to keep in sync for demo
        if (data.length > activeMissions.length) {
          const newMissions = data.slice(activeMissions.length);
          newMissions.forEach((m: any) => {
            addMission({
              id: `EM-${String(m.id).padStart(3, '0')}`,
              location: m.location,
              priority: (m.priority_score * 10 > 7) ? "CRITICAL" : (m.priority_score * 10 > 4) ? "HIGH" : "MEDIUM",
              time: "Just now",
              status: m.status
            });
          });
        }
      } catch (err) {
        console.error("Failed to fetch missions:", err);
      }
    };

    const interval = setInterval(fetchMissions, 3000);
    return () => clearInterval(interval);
  }, [activeMissions, addMission]);

  const stats = [
    { label: "Active Ambulances", value: "24", sub: `${Math.round(analytics.ambulance_utilization * 100)}% utilization`, icon: Ambulance, color: "text-blue-400" },
    { label: "Hospitals Ready", value: analytics.hospital_stats.length.toString(), sub: "Connected hospitals", icon: Hospital, color: "text-green-400" },
    { label: "Total Emergencies", value: analytics.total_emergencies.toString(), sub: "Total cases logged", icon: AlertCircle, color: "text-primary-400" },
    { label: "Avg Response", value: `${Math.round(analytics.avg_response_time / 60)}m`, sub: "System Average", icon: Clock, color: "text-purple-400" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Dashboard</h1>
          <p className="text-gray-400 mt-1">Real-time status overview of emergency coordination.</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-mono text-cyan-400 uppercase tracking-widest">Local Server Time</div>
          <div className="text-2xl font-bold text-white tabular-nums">14:00:34</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-6 group hover:border-white/20 transition-all duration-300 cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-gray-300">{stat.label}</div>
            <div className="text-xs text-gray-500 mt-2">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Emergencies */}
        <div className="lg:col-span-2 glass-card p-6 overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-500" />
              Live Emergency Stream
            </h3>
            <button className="text-xs font-semibold uppercase text-cyan-400 hover:underline tracking-widest">View All</button>
          </div>
          
          <div className="space-y-4">
            {activeMissions.map((err: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/[0.07] transition-colors group">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-2 h-10 rounded-full",
                    err.priority === "CRITICAL" ? "bg-primary-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : 
                    err.priority === "HIGH" ? "bg-orange-500" : "bg-blue-500"
                  )} />
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      {err.id}
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-400">{err.priority}</span>
                    </div>
                    <div className="text-sm text-gray-400">{err.location}</div>
                  </div>
                </div>
                <div className="text-right flex items-center gap-6">
                  <div>
                    <div className="text-xs font-mono text-gray-500">{err.time}</div>
                    <div className="text-sm font-medium text-cyan-400">{err.status}</div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Health */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-lg text-white mb-6">AI Decision Confidence</h3>
          <div className="space-y-6">
            {[
              { label: "Ambulance Routing", value: 98, color: "bg-blue-500" },
              { label: "Priority Prediction", value: 92, color: "bg-primary-500" },
              { label: "Hospital Availability", value: 85, color: "bg-green-500" },
              { label: "Traffic Forecasting", value: 78, color: "bg-cyan-500" },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300 font-medium">{item.label}</span>
                  <span className="text-white font-bold">{item.value}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", item.color)} 
                    style={{ width: `${item.value}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
            <div className="text-xs font-bold text-cyan-400 uppercase mb-1">AI Recommendation</div>
            <p className="text-sm text-cyan-200/80 leading-relaxed">
              Based on historical data and current traffic, activating "Sector 4 Green Corridor" will save {">"}45s on average.
            </p>
          </div>

          <div className="mt-8 glass-card p-6 border-white/5">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-white text-xs uppercase tracking-widest">Hospital Readiness</h3>
            </div>
            <div className="space-y-4">
              {[
                { name: "City General", status: "STANDBY", color: "text-green-400", specialty: "Cardiac Unit" },
                { name: "Metro Trauma", status: "PREPARING", color: "text-yellow-400", specialty: "Trauma Bay 2" }
              ].map((h, i) => (
                <div key={i} className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                  <div>
                    <div className="text-xs font-bold text-white">{h.name}</div>
                    <div className="text-[10px] text-gray-500">{h.specialty}</div>
                  </div>
                  <div className={cn("text-[8px] font-bold px-2 py-1 rounded bg-white/5", h.color)}>{h.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
