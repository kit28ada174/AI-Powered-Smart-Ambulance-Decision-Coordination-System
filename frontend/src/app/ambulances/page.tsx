"use client";

import React, { useState, useEffect } from "react";
import { 
  Ambulance, 
  MapPin, 
  Battery, 
  Signal, 
  Activity, 
  Search, 
  Plus, 
  MoreVertical,
  CheckCircle2,
  AlertCircle,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_AMBULANCES = [
  { id: "AMB-A22", model: "Sprinter 519 CDI", status: "On Mission", battery: 85, location: "Downtown", crew: 3, lastUpdate: "2m ago" },
  { id: "AMB-B05", model: "Transit 350 HD", status: "Available", battery: 92, location: "North Station", crew: 2, lastUpdate: "5m ago" },
  { id: "AMB-C11", model: "Sprinter 519 CDI", status: "Maintenance", battery: 45, location: "Main Depot", crew: 0, lastUpdate: "1h ago" },
  { id: "AMB-A08", model: "Transit 350 HD", status: "Available", battery: 78, location: "West Station", crew: 2, lastUpdate: "8s ago" },
];

export default function AmbulanceManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [ambulances, setAmbulances] = useState<any[]>(MOCK_AMBULANCES);

  useEffect(() => {
    fetch("http://localhost:8000/api/ambulances/")
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          // Map backend fields to frontend fields
          const mapped = data.map((amb: any) => ({
            id: amb.unit_id,
            model: amb.model,
            status: amb.status,
            battery: amb.battery_level,
            location: amb.current_location,
            crew: amb.crew_count,
            lastUpdate: "Just now"
          }));
          setAmbulances(mapped);
        }
      })
      .catch(err => console.error(err));
  }, []);
  
  const filteredAmbulances = ambulances.filter(amb => 
    amb.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    amb.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
    amb.location.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Ambulance Fleet</h1>
          <p className="text-gray-400 mt-1">Manage and monitor your emergency response units.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search fleet..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all"
            />
          </div>
          <button className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" /> ADD UNIT
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Units", value: "24", sub: "Operational", color: "text-green-400" },
          { label: "On Mission", value: "08", sub: "High Load", color: "text-primary-400" },
          { label: "Total Fleet", value: "32", sub: "+2 this month", color: "text-white" },
          { label: "Avg Service", value: "94%", sub: "Efficiency", color: "text-cyan-400" },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-4">
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</div>
            <div className={cn("text-2xl font-bold", stat.color)}>{stat.value}</div>
            <div className="text-[10px] text-gray-600 mt-1 uppercase font-semibold">{stat.sub}</div>
          </div>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-xs font-bold text-gray-500 uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Unit ID</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Battery/Fuel</th>
              <th className="px-6 py-4">Current Station</th>
              <th className="px-6 py-4">Updates</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredAmbulances.map((amb) => (
              <tr key={amb.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg">
                      <Ambulance className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <div className="font-bold text-white">{amb.id}</div>
                      <div className="text-[10px] text-gray-500">{amb.model}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight",
                    amb.status === "Available" ? "bg-green-500/10 text-green-400" :
                    amb.status === "On Mission" ? "bg-primary-500/10 text-primary-400" :
                    "bg-orange-500/10 text-orange-400"
                  )}>
                    {amb.status === "Available" ? <CheckCircle2 className="w-3 h-3" /> : 
                     amb.status === "On Mission" ? <Activity className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {amb.status}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden max-w-[60px]">
                      <div className={cn("h-full rounded-full", amb.battery > 50 ? "bg-cyan-500" : "bg-orange-500")} style={{ width: `${amb.battery}%` }} />
                    </div>
                    <span className="text-xs font-mono text-gray-400">{amb.battery}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-gray-500" />
                    {amb.location}
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-gray-500 font-mono">
                  {amb.lastUpdate}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-600 hover:text-white transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
