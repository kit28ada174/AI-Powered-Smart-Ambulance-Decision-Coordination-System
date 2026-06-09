# AI Voice Assistance API

The system uses a multimodal approach for voice coordination.

## Frontend (Web Speech API)
- **Speech Recognition:** Captured via `window.SpeechRecognition` (or `webkitSpeechRecognition`).
- **Processing:** AI extracts location, priority, and caller details using local or server-side NLP.
- **Synthesis:** Status updates and critical alerts are narrated using `window.speechSynthesis`.

## Backend (Optional Python TTS)
If server-side voice generation is needed:
- **Engine:** `gTTS` or `pyttsx3`.
- **API:**
    - `POST /api/voice/synthesize`: Converts text to audio stream.
    - `POST /api/voice/process`: Receives audio and returns transcribed intent.

## Sample Prompts
- "Ambulance needed at Central Station, car accident, one unconscious male."
- "What is the status of unit AMB-A22?"
- "Activate green corridor for the route to City General."
