"use client";

import React, { useState, useEffect } from "react";
import { 
  Hospital, 
  MapPin, 
  Users, 
  Activity, 
  ShieldCheck, 
  Search, 
  Plus, 
  MoreVertical,
  Cross
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_HOSPITALS = [
  { name: "City General Hospital", type: "Level 1 Trauma", capacity: 82, beds: 12, specialists: ["Cardiac", "Neuro", "ER"], status: "Ready" },
  { name: "North Medical Center", type: "General Hospital", capacity: 95, beds: 2, specialists: ["ER", "Pediatric"], status: "Near Capacity" },
  { name: "St. Jude Specialized", type: "Cardiac Center", capacity: 45, beds: 18, specialists: ["Cardiac", "Surgery"], status: "Ready" },
  { name: "West Valley Clinic", type: "Level 2 Trauma", capacity: 60, beds: 8, specialists: ["ER", "Orthopedic"], status: "Ready" },
];

export default function HospitalManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [hospitals, setHospitals] = useState<any[]>(MOCK_HOSPITALS);

  useEffect(() => {
    fetch("http://localhost:8000/api/hospitals/")
      .then(res => res.json())
      .then(data => setHospitals(data))
      .catch(err => console.error(err));
  }, []);
  
  const filteredHospitals = hospitals.filter(h => 
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.specialists.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Hospital Facilities</h1>
          <p className="text-gray-400 mt-1">Real-time capacity and specialty monitoring.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search facilities..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all"
            />
          </div>
          <button className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold px-4 py-2 rounded-xl flex items-center gap-2 transition-all">
            <Plus className="w-4 h-4" /> ADD FACILITY
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredHospitals.map((h, i) => (
          <div key={i} className="glass-card p-6 flex flex-col group hover:border-white/20 transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-white/5 rounded-2xl">
                <Hospital className="w-8 h-8 text-cyan-400" />
              </div>
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm",
                h.status === "Ready" ? "bg-green-500/10 text-green-400" : "bg-primary-500/10 text-primary-400"
              )}>
                {h.status}
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{h.name}</h3>
            <div className="text-xs font-medium text-gray-500 mb-6 flex items-center gap-2">
              <MapPin className="w-3 h-3" />
              {h.type}
            </div>

            <div className="space-y-4 flex-1">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">ICU Capacity</span>
                  <span className="text-white font-bold">{h.capacity}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", h.capacity > 90 ? "bg-primary-500" : "bg-cyan-500")} 
                    style={{ width: `${h.capacity}%` }} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Available Beds</div>
                  <div className="text-lg font-bold text-white">{h.beds}</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Ambulances En Route</div>
                  <div className="text-lg font-bold text-cyan-400">3</div>
                </div>
              </div>

              <div>
                <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-2">Specialties Available</div>
                <div className="flex flex-wrap gap-2">
                  {h.specialists.map(s => (
                    <span key={s} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold text-gray-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className="w-full mt-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white uppercase tracking-widest transition-all">
              FULL FACILITY REPORT
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
