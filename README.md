# AI-Powered Smart Ambulance Decision & Coordination System

A premium, full-stack AI coordination platform for emergency response.

## 🚀 Getting Started

### Backend (FastAPI)
1. Navigate to `backend/`
2. Install dependencies: `pip install -r requirements.txt` (or manually: `pip install fastapi uvicorn pydantic`)
3. Run the server: `python main.py` or `uvicorn main:app --reload`
4. API will be available at: `http://localhost:8000`
5. Docs available at: `http://localhost:8000/docs`

### Frontend (Next.js)
1. Navigate to `frontend/`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. The dashboard will be available at: `http://localhost:3000`

## 🧠 Key Features
- **AI Priority Scoring:** Weighted 1-10 classification for incidents.
- **Facility Recommendations:** Specialty-aware hospital ranking.
- **Signal Preemption:** Simulation of "Green Corridors" for emergency units.
- **Voice Intelligence:** Intent extraction and hands-free dispatch logging.
- **Relational Data:** PostgreSQL-ready schema for Supabase.

## 🛠️ Tech Stack
- **Frontend:** Next.js 15, Tailwind CSS, Lucide React, Framer Motion.
- **Backend:** FastAPI, Python, Pydantic.
- **Database:** PostgreSQL (Supabase Compatible).
- **Voice:** Web Speech API.

---
**Note:** The system is in "Demo Mode" and uses mock data with fallbacks to the backend API when available.
