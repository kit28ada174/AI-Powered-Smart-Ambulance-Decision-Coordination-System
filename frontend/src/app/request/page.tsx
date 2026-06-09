import React, { useState, useEffect } from "react";
import { Mic, Phone, MapPin, AlertTriangle, Send, ShieldCheck, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { voiceService } from "@/lib/voice";

import { useAppContext } from "@/lib/context";

export default function EmergencyRequest() {
  const { isVoiceListening, setVoiceListening } = useAppContext();
  const [priority, setPriority] = useState<string | null>("Medium");
  const [description, setDescription] = useState("");
  const [callerPhone, setCallerPhone] = useState("");
  const [location, setLocation] = useState("");
  const [aiRecommendation, setAiRecommendation] = useState<{unit?: string, hospital?: string} | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!priority || !description || !callerPhone || !location) {
      alert("Please fill all fields.");
      return;
    }
    
    setIsSubmitting(true);
    try {
      const resp = await fetch("http://localhost:8000/api/requests/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caller_phone: callerPhone,
          location,
          priority: priority,
          description
        })
      });
      const data = await resp.json();
      setAiRecommendation({
        unit: data.assigned_ambulance_id,
        hospital: "City General Hospital" // Mock based on ID 1
      });
      voiceService.speak(`Emergency dispatch initiated. Unit ${data.assigned_ambulance_id} is en route.`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleListening = () => {
    if (isVoiceListening) {
      setVoiceListening(false);
    } else {
      setVoiceListening(true);
      voiceService.startListening((text: string) => {
        setDescription((prev: string) => prev + " " + text);
        
        // Smart Extraction for Demo
        const lowerText = text.toLowerCase();
        if (lowerText.includes("critical") || lowerText.includes("urgent")) setPriority("Critical");
        if (lowerText.includes("high") || lowerText.includes("serious")) setPriority("High");
        
        // Look for location keywords
        const locationMatch = text.match(/(?:at|in|near|near to)\s+([^,.?!]+)/i);
        if (locationMatch && locationMatch[1]) {
          setLocation(locationMatch[1].trim());
        }

        setVoiceListening(false);
        voiceService.speak("Details received. AI has updated priority and location accordingly.");
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">New Emergency Request</h1>
        <p className="text-gray-400 mt-1">Dispatch AI-coordinated assistance immediately.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Caller Information</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                <input 
                  type="text" 
                  value={callerPhone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCallerPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Incident Location</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                <input 
                  type="text" 
                  value={location}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocation(e.target.value)}
                  placeholder="Street address or landmark..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/50 transition-all"
                />
                <button 
                  onClick={() => setLocation("123 Downtown Ave, Metro City")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-cyan-400 hover:text-cyan-300"
                >
                  AUTO-DETECT
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Emergency Priority</label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Critical", color: "border-primary-500/30 text-primary-400 bg-primary-500/5" },
                  { label: "High", color: "border-orange-500/30 text-orange-400 bg-orange-500/5" },
                  { label: "Medium", color: "border-blue-500/30 text-blue-400 bg-blue-500/5" },
                ].map((p) => (
                  <button 
                    key={p.label}
                    onClick={() => setPriority(p.label)}
                    className={cn(
                      "py-4 rounded-xl border font-bold transition-all text-xs uppercase tracking-widest",
                      priority === p.label ? "scale-105 border-white ring-2 ring-white/20" : p.color,
                      "hover:brightness-125"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Incident Description</label>
              <textarea 
                rows={4}
                value={description}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
                placeholder="Details of the emergency..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-cyan-500/50 transition-all resize-none"
              />
            </div>

            <button 
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={cn(
                "w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)] active:scale-95 disabled:opacity-50",
                isSubmitting && "animate-pulse"
              )}
            >
              <AlertTriangle className={cn("w-6 h-6", isSubmitting && "animate-spin")} />
              {isSubmitting ? "PROCESSING DISPATCH..." : "INITIATE EMERGENCY DISPATCH"}
              <Send className="w-5 h-5 ml-2 opacity-50" />
            </button>
          </div>
        </div>

        {/* AI Assistance Section */}
        <div className="space-y-6">
          <div className="glass-card p-6 border-cyan-500/20 bg-cyan-950/10">
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
              <Mic className="w-5 h-5 text-cyan-400" />
              Voice Input
            </h3>
            <p className="text-sm text-gray-400 mb-6">Tap to dictate incident details. AI will automatically extract location and priority.</p>
            
            <div className="flex justify-center py-8">
              <button 
                onClick={toggleListening}
                className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 relative",
                  isVoiceListening 
                    ? "bg-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.6)]" 
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                )}
              >
                {isVoiceListening && (
                  <>
                    <div className="absolute inset-0 rounded-full border-4 border-cyan-500 animate-ping opacity-20" />
                    <div className="absolute inset-x-[-10px] inset-y-[-10px] rounded-full border border-cyan-500/20 animate-pulse" />
                  </>
                )}
                <Mic className={cn("w-10 h-10", isVoiceListening ? "text-white" : "text-cyan-400")} />
              </button>
            </div>
            
            {isVoiceListening && (
              <div className="mt-4 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                <div className="text-xs font-bold text-cyan-400 uppercase mb-2 animate-pulse">Processing...</div>
                <div className="text-sm italic text-cyan-200">"Male, approx 45 years old, unconscious near the main entrance..."</div>
              </div>
            )}
          </div>

          <div className="glass-card p-6 border-green-500/20 bg-green-950/10">
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              AI Recommendation
            </h3>
            <div className="space-y-4">
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="text-xs text-gray-400 font-medium tracking-widest uppercase">Nearest Unit</div>
                <div className={cn("font-bold", aiRecommendation ? "text-white" : "text-gray-600 italic")}>
                  {aiRecommendation?.unit || "Awaiting submission..."}
                </div>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="text-xs text-gray-400 font-medium tracking-widest uppercase">Best Hospital</div>
                <div className={cn("font-bold", aiRecommendation ? "text-white" : "text-gray-600 italic")}>
                  {aiRecommendation?.hospital || "Awaiting submission..."}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
