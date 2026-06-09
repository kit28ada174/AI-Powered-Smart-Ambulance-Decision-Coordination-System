"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface AppState {
  isVoiceListening: boolean;
  setVoiceListening: (listening: boolean) => void;
  lastVoiceIntent: string | null;
  setLastVoiceIntent: (intent: string | null) => void;
  activeMissions: any[];
  addMission: (mission: any) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isVoiceListening, setVoiceListening] = useState(false);
  const [lastVoiceIntent, setLastVoiceIntent] = useState<string | null>(null);
  const [activeMissions, setActiveMissions] = useState([
    { id: "EM-902", location: "Downtown Central Pk", priority: "CRITICAL", time: "2m ago", status: "Dispatching" },
    { id: "EM-899", location: "North Industrial Zone", priority: "HIGH", time: "5m ago", status: "En Route" },
  ]);

  const addMission = (mission: any) => {
    setActiveMissions(prev => [mission, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      isVoiceListening, 
      setVoiceListening, 
      lastVoiceIntent, 
      setLastVoiceIntent,
      activeMissions,
      addMission
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
