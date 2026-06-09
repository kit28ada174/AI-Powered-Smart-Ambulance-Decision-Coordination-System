from typing import List, Dict, Any
from services.db_service import SupabaseManager
from datetime import datetime

class AnalyticsService:
    @staticmethod
    async def get_analytics() -> Dict[str, Any]:
        """
        Aggregates analytics data from the database.
        """
        # 1. Fetch Logs
        logs = await SupabaseManager.fetch_all("analytics_logs")
        emergencies = await SupabaseManager.fetch_all("emergencies")
        ambulances = await SupabaseManager.fetch_all("ambulances")
        hospitals = await SupabaseManager.fetch_all("hospitals")

        # 2. Calculate Stats
        total_emergencies = len(emergencies)
        
        # Calculate Average Response Time if missions are logged
        total_resp_time = sum(log.get("response_time_secs", 0) for log in logs if log.get("response_time_secs"))
        mission_count = sum(1 for log in logs if log.get("response_time_secs"))
        avg_response_time = (total_resp_time / mission_count) if mission_count > 0 else 0.0

        # Calculate Hospital Stats
        hospital_stats = []
        for h in hospitals:
            hospital_stats.append({
                "name": h["name"],
                "occupancy": h.get("occupancy_rate", 0),
                "icu_beds": h.get("icu_beds", 0)
            })

        # Calculate Ambulance Utilization
        busy_ambulances = sum(1 for a in ambulances if a["status"] != "AVAILABLE")
        utilization = (busy_ambulances / len(ambulances)) if ambulances else 0.0

        return {
            "total_emergencies": total_emergencies,
            "avg_response_time": avg_response_time,
            "hospital_stats": hospital_stats,
            "ambulance_utilization": utilization
        }
