import random
import math
from typing import List, Dict

class RouteService:
    @staticmethod
    def calculate_optimal_route(start_coords: List[float], end_coords: List[float]) -> Dict:
        """
        Calculate route with coordinate-based waypoints.
        """
        # Mock route generation by interpolating between start and end
        waypoints = []
        steps = 5
        for i in range(steps + 1):
            lat = start_coords[0] + (end_coords[0] - start_coords[0]) * (i / steps)
            lng = start_coords[1] + (end_coords[1] - start_coords[1]) * (i / steps)
            waypoints.append([lat, lng])
            
        # Dynamic duration for demo
        import random
        distance = round(math.sqrt((start_coords[0]-end_coords[0])**2 + (start_coords[1]-end_coords[1])**2) * 111, 2)
        base_time = int(distance * 1.8)
        
        return {
            "mission_id": f"MISSION-{random.randint(1000, 9999)}",
            "primary_route_coords": waypoints,
            "distance_km": distance,
            "estimated_duration_minutes": base_time,
            "congestion_level": random.choice(["Low", "Moderate", "Heavy"]),
            "green_corridor_active": False
        }

    @staticmethod
    def simulate_green_corridor(route_coords: List[List[float]]) -> List[Dict]:
        """
        Simulate signal preemption along a coordinate path.
        """
        junctions = []
        for i, coord in enumerate(route_coords):
            if i % 2 == 0: # Mock junctions at every 2nd waypoint
                junctions.append({
                    "junction_id": f"JNC-{i:02d}",
                    "coords": coord,
                    "status": "PREEMPTED",
                    "preemption_lead_time": f"{random.randint(30, 90)}s",
                    "signal_state": "GREEN_FORCE"
                })
        return junctions
