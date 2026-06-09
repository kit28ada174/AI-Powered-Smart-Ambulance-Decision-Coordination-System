"use client";

import { 
  LayoutDashboard, 
  MapPin, 
  Navigation, 
  BarChart3, 
  Settings, 
  Ambulance, 
  Hospital, 
  PlusCircle,
  Activity
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAppContext } from "@/lib/context";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: PlusCircle, label: "Emergency Request", href: "/request" },
  { icon: Navigation, label: "Live Tracking", href: "/tracking" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Activity, label: "Simulation Center", href: "/simulation" },
  { icon: Ambulance, label: "Ambulance Mgt.", href: "/ambulances" },
  { icon: Hospital, label: "Hospital Mgt.", href: "/hospitals" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { isVoiceListening } = useAppContext();

  return (
    <aside className="w-64 bg-black/20 backdrop-blur-xl border-r border-white/5 flex flex-col pt-8">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center neon-glow-red">
          <Ambulance className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight text-white">SmartAmb AI</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                isActive 
                  ? "bg-white/10 text-white border border-white/10 shadow-lg" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive && "text-primary-400")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="bg-white/5 p-4 rounded-xl border border-white/5">
          <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-2">Voice Assistant</div>
          <div className={cn(
            "flex items-center gap-2 text-sm font-medium transition-colors",
            isVoiceListening ? "text-cyan-400" : "text-gray-600"
          )}>
            <Activity className={cn("w-4 h-4", isVoiceListening && "animate-pulse")} />
            <span>{isVoiceListening ? "Listening..." : "Standby"}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
