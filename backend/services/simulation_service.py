from typing import List, Dict, Any, Optional
from services.db_service import SupabaseManager
import random

class SimulationService:
    @staticmethod
    async def simulate_route(emergency_id: int, ambulance_id: int, hospital_id: int) -> Dict[str, Any]:
        """
        Calculates the optimal route and persists it to the database.
        """
        # 1. Fetch Locations (Mocking the geocoding/routing logic)
        ambulance = await SupabaseManager.fetch_by_id("ambulances", ambulance_id)
        hospital = await SupabaseManager.fetch_by_id("hospitals", hospital_id)
        
        if not ambulance or not hospital:
            raise ValueError("Ambulance or Hospital not found")

        # 2. Mock Route Data
        route_data = {
            "emergency_id": emergency_id,
            "origin_lat": float(ambulance["latitude"]),
            "origin_lon": float(ambulance["longitude"]),
            "dest_lat": float(hospital["latitude"]),
            "dest_lon": float(hospital["longitude"]),
            "waypoints": [
                {"lat": float(ambulance["latitude"]), "lng": float(ambulance["longitude"])},
                {"lat": (float(ambulance["latitude"]) + float(hospital["latitude"])) / 2, "lng": (float(ambulance["longitude"]) + float(hospital["longitude"])) / 2},
                {"lat": float(hospital["latitude"]), "lng": float(hospital["longitude"])}
            ],
            "eta_mins": random.randint(5, 20),
            "traffic_factor": round(random.uniform(1.0, 1.5), 1),
            "preemption_required": True
        }

        # 3. Persist Route
        route = await SupabaseManager.insert("route_recommendations", route_data)
        return route

    @staticmethod
    async def simulate_green_corridor(route_id: int, sector_ids: List[str]) -> Dict[str, Any]:
        """
        Simulates traffic signal preemption for a series of junctions.
        """
        results = []
        for sector_id in sector_ids:
            # In a real app, we'd find the signal near the route.
            # Here we'll update the status for the given sector_ids.
            update_data = {
                "current_status": "EMERGENCY_CORRIDOR",
                "duration_secs": 60
            }
            # Mocking the update for existing sectors in DB
            # We'd usually look them up by sector_id.
            results.append({"sector_id": sector_id, "status": "PREEMPTED", "duration": 60})
            
        return {
            "route_id": route_id,
            "sectors_preempted": len(results),
            "status": "GREEN_CORRIDOR_ACTIVE",
            "details": results
        }
