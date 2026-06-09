# System Architecture

The Smart Ambulance System follows a modern decoupled architecture.

## Frontend (Next.js)
- **State Management:** React Context/Hooks.
- **Styling:** Tailwind CSS with custom "Anti-Gravity" glassmorphism theme.
- **Maps:** Leaflet.js with OpenStreetMap.
- **Charts:** Recharts for data visualization.
- **Voice:** Web Speech API (SpeechRecognition and SpeechSynthesis).

## Backend (FastAPI)
- **API Design:** RESTful endpoints.
- **Data Validation:** Pydantic models.
- **Database:** Supabase (PostgreSQL).
- **AI Logic:** Simulated prediction models for priority and hospital routing.

## Data Flow
1. User/Dispatcher triggers an emergency request (via UI or Voice).
2. Backend receives request, calculates priority, and identifies best ambulance/hospital.
3. Real-time updates sent to Live Tracking view.
4. Voice feedback provides status updates to the dispatcher.
