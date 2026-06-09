"use client";

import React, { useState, useEffect } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  Calendar, 
  Download, 
  Filter, 
  TrendingDown, 
  TrendingUp,
  Activity,
  MapPin,
  Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

const timeData = [
  { name: "00:00", value: 4.2 },
  { name: "04:00", value: 3.8 },
  { name: "08:00", value: 6.5 },
  { name: "12:00", value: 5.2 },
  { name: "16:00", value: 7.1 },
  { name: "20:00", value: 4.9 },
];

const priorityData = [
  { name: "Critical", value: 124, color: "#ef4444" },
  { name: "High", value: 256, color: "#f97316" },
  { name: "Medium", value: 489, color: "#3b82f6" },
];

export default function Analytics() {
  const [totalMissions, setTotalMissions] = useState(869);

  useEffect(() => {
    fetch("http://localhost:8000/api/requests/")
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setTotalMissions(860 + data.length); // Offset for demo data
        }
      })
      .catch(err => console.error(err));
  }, []);
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">System Analytics</h1>
          <p className="text-gray-400 mt-1">Advanced metrics and AI-driven performance reports.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-gray-300 flex items-center gap-2 hover:bg-white/10 transition-all">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-xl text-sm font-bold text-white flex items-center gap-2 transition-all">
            <Download className="w-4 h-4" /> Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Missions", value: totalMissions.toString(), trend: "+14%", up: true, icon: Activity },
          { label: "Hotspot Response", value: "3.2m", trend: "-1.1m", up: false, icon: MapPin },
          { label: "Dispatch Latency", value: "18s", trend: "-4s", up: false, icon: Clock },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="p-3 rounded-xl bg-white/5 text-gray-400">
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={cn("flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full", stat.up ? "bg-green-500/10 text-green-400" : "bg-primary-500/10 text-primary-400")}>
                {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <div className="text-3xl font-bold text-white">{stat.value}</div>
            <div className="text-sm font-medium text-gray-400 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Response Time Area Chart */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-white mb-6">Avg Response Time (24h)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0891b2" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0891b2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}m`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000000e0', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  itemStyle={{ color: '#0891b2' }}
                />
                <Area type="monotone" dataKey="value" stroke="#0891b2" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Distribution Pie Chart */}
        <div className="glass-card p-6">
          <h3 className="font-bold text-white mb-6">Mission Priority Distribution</h3>
          <div className="flex h-[300px] items-center">
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000000e0', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-40 space-y-4">
              {priorityData.map((p) => (
                <div key={p.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                  <div className="flex-1">
                    <div className="text-xs text-gray-400">{p.name}</div>
                    <div className="text-sm font-bold text-white">{p.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
