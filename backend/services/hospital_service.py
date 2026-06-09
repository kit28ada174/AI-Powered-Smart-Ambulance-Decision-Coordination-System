from typing import Optional, List, Dict, Any
from services.db_service import SupabaseManager
from services.ai_service import AIService
import math

class HospitalService:
    @staticmethod
    async def recommend_hospital(emergency_id: int) -> Dict[str, Any]:
        """
        Ranks hospitals and recommends the best one for an emergency.
        """
        # 1. Fetch Emergency
        emergency = await SupabaseManager.fetch_by_id("emergencies", emergency_id)
        if not emergency:
            raise ValueError(f"Emergency {emergency_id} not found")

        # 2. Fetch Hospitals
        hospitals = await SupabaseManager.fetch_all("hospitals")
        if not hospitals:
            raise ValueError("No hospitals found")

        # 3. Use AI to recommend
        incident_coords = [float(emergency["latitude"]), float(emergency["longitude"])]
        # Map DB model names to the fields AI service expects
        ai_hospitals = []
        for h in hospitals:
            ai_hospitals.append({
                "id": h["id"],
                "name": h["name"],
                "latitude": float(h["latitude"]),
                "longitude": float(h["longitude"]),
                "specialists": h.get("speciality", []), # Array
                "occupancy": h.get("occupancy_rate", 50)
            })
        
        condition = emergency.get("description", "General Emergency")
        recommendation = AIService.recommend_hospital(incident_coords, condition, ai_hospitals)

        # 4. Find the hospital in our original list to get more data
        recommended_hospital = next(h for h in hospitals if h["name"] == recommendation["name"])

        return {
            "hospital_id": recommended_hospital["id"],
            "name": recommended_hospital["name"],
            "distance_km": float(recommendation["reason"].split("(")[1].split("km")[0]) if "km" in recommendation["reason"] else 0.0,
            "eta_mins": int(recommendation["estimated_travel_time"].split(" mins")[0]),
            "reason": recommendation["reason"]
        }

    @staticmethod
    async def notify_hospital(emergency_id: int, hospital_id: int, message: str) -> Dict[str, Any]:
        """
        Persists a notification record for a hospital.
        """
        notification_data = {
            "emergency_id": emergency_id,
            "hospital_id": hospital_id,
            "message": message,
            "status": "PENDING"
        }
        notification = await SupabaseManager.insert("hospital_notifications", notification_data)
        return notification
