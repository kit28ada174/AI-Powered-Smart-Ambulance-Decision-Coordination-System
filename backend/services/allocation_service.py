from typing import Optional, List, Dict, Any
from services.db_service import SupabaseManager
from services.ai_service import AIService
import math

class AllocationService:
    @staticmethod
    async def allocate_ambulance(emergency_id: int, ambulance_id: Optional[int] = None) -> Dict[str, Any]:
        """
        Allocates an ambulance to an emergency.
        If ambulance_id is provided, it assigns that specific unit.
        Otherwise, it finds the best available unit using AIService.
        """
        # 1. Fetch Emergency
        emergency = await SupabaseManager.fetch_by_id("emergencies", emergency_id)
        if not emergency:
            raise ValueError(f"Emergency {emergency_id} not found")

        # 2. Find/Validate Ambulance
        if ambulance_id:
            ambulance = await SupabaseManager.fetch_by_id("ambulances", ambulance_id)
            if not ambulance or ambulance["status"] != "AVAILABLE":
                raise ValueError(f"Ambulance {ambulance_id} is not available")
            selected_unit = ambulance
        else:
            # Auto-allocate best unit
            ambulances = await SupabaseManager.fetch_all("ambulances")
            available_units = [a for a in ambulances if a["status"] == "AVAILABLE"]
            if not available_units:
                raise ValueError("No ambulances currently available")
            
            incident_coords = [float(emergency["latitude"]), float(emergency["longitude"])]
            result = AIService.assign_ambulance(incident_coords, available_units)
            
            if "error" in result:
                raise ValueError(result["error"])
            
            # Find the unit in our list to get its ID
            selected_unit = next(a for a in available_units if a["unit_id"] == result["unit_id"])

        # 3. Update DB
        # Mark ambulance as DISPATCHED
        await SupabaseManager.update("ambulances", selected_unit["id"], {"status": "DISPATCHED"})
        # Update emergency with assigned ambulance
        # Note: 'emergencies' table doesn't have assigned_ambulance_id in the SQL schema provided earlier, 
        # but the user requested a POST /allocate-ambulance.
        # We might need a junction table or just update the status.
        await SupabaseManager.update("emergencies", emergency_id, {"status": "AMBULANCE_ALLOCATED"})

        return {
            "emergency_id": emergency_id,
            "ambulance_id": selected_unit["id"],
            "unit_id": selected_unit["unit_id"],
            "status": "DISPATCHED",
            "eta_mins": int(AIService.assign_ambulance([float(emergency["latitude"]), float(emergency["longitude"])], [selected_unit])["eta_mins"])
        }
