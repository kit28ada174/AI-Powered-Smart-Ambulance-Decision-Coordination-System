import random
import math
from typing import Dict, List, Optional
from datetime import datetime

class AIService:
    @staticmethod
    def predict_priority(description: str) -> Dict:
        """
        AI priority prediction based on weighted keywords.
        Returns score (1-10) and priority label.
        """
        desc = description.lower()
        score = 5 # Base score
        
        critical_keywords = ["unconscious", "breathing", "heart", "cardiac", "stroke", "bleeding", "arrest"]
        high_keywords = ["accident", "broken", "severe", "pain", "fall", "injury"]
        
        for k in critical_keywords:
            if k in desc: score += 3
        for k in high_keywords:
            if k in desc: score += 2
            
        score = min(max(score, 1), 10)
        
        label = "MEDIUM"
        if score >= 8: label = "CRITICAL"
        elif score >= 6: label = "HIGH"
        
        return {"score": score, "label": label}

    @staticmethod
    def recommend_hospital(incident_coords: List[float], condition: str, hospitals: List[Dict]) -> Dict:
        """
        Recommend hospital based on distance and specialized departments.
        """
        best_match = None
        min_distance = float('inf')
        
        for h in hospitals:
            # Handle coordinate mapping from DB structure
            h_coords = [h.get("latitude", 18.52), h.get("longitude", 73.85)]
            dist = math.sqrt((h_coords[0]-incident_coords[0])**2 + (h_coords[1]-incident_coords[1])**2)
            
            # Boost hospitals matching conditions
            score = dist
            specs = [s.upper() for s in h.get("specialists", [])]
            if any(s in condition.upper() for s in specs):
                score *= 0.5 # Specialization is preferred
            
            occupancy = h.get("occupancy", 50) / 100
            if occupancy > 0.9:
                score *= 1.5 # Avoid overcrowded hospitals
                
            if score < min_distance:
                min_distance = score
                best_match = h
                
        if not best_match:
            return {"name": "General Hospital", "reason": "Default fallback", "estimated_travel_time": "10 mins"}

        return {
            "name": best_match["name"],
            "reason": f"Optimal balance of distance ({round(min_distance*111, 1)}km) and current specialization capacity.",
            "estimated_travel_time": f"{int(min_distance*200)} mins"
        }

    @staticmethod
    def assign_ambulance(incident_coords: List[float], ambulances: List[Dict]) -> Dict:
        """
        Optimal ambulance assignment based on distance and battery/resource status.
        """
        best_unit = None
        best_score = float('inf')
        
        for amb in ambulances:
            if amb.get("status", "").upper() != "AVAILABLE": continue
            
            a_lat = amb.get("latitude", 18.52)
            a_lng = amb.get("longitude", 73.85)
            dist = math.sqrt((a_lat-incident_coords[0])**2 + (a_lng-incident_coords[1])**2)
            
            # Resource score: prefers units with more battery/fuel
            battery = amb.get("battery_level", 100)
            resource_penalty = (100 - battery) / 100
            
            score = dist + (resource_penalty * 0.1)
            
            if score < best_score:
                best_score = score
                best_unit = amb
                
        if not best_unit:
            return {"error": "No available units"}

        return {
            "unit_id": best_unit.get("unit_id"),
            "distance_km": round(best_score * 111, 1),
            "eta_mins": int(best_score * 150)
        }
