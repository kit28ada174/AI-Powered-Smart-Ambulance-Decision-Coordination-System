from typing import List, Optional
import random

class GeoService:
    # A simple mock geocoding map for the demo city
    MOCK_GEO_MAP = {
        "downtown": [18.5204, 73.8567],
        "north station": [18.5300, 73.8600],
        "west end": [18.5100, 73.8400],
        "city park": [18.5250, 73.8500],
        "metro station": [18.5220, 73.8540],
    }

    @staticmethod
    def geocode(location_text: str) -> List[float]:
        """
        Convert location text to [lat, lng].
        In production, replace with Google Maps or Mapbox API call.
        """
        lower_text = location_text.toLowerCase() if hasattr(location_text, 'toLowerCase') else str(location_text).lower()
        
        for key, coords in GeoService.MOCK_GEO_MAP.items():
            if key in lower_text:
                return [coords[0] + random.uniform(-0.001, 0.001), coords[1] + random.uniform(-0.001, 0.001)]
        
        # Default fallback to city center if no match
        return [18.5204 + random.uniform(-0.01, 0.01), 73.8567 + random.uniform(-0.01, 0.01)]
