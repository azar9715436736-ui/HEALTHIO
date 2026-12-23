# HEALTHIO — AI Powered Healthcare Copilot

> **Your Health, Powered by Intelligence.**

HEALTHIO is a modern React healthcare technology platform featuring a futuristic dark-navy & cyan glassmorphic experience alongside a clean clinical light mode, interactive 3D-inspired anatomy telemetry, an educational AI Health Assistant with medical safety guardrails, a Medicine Information Hub, Health Education & Terminology Explorer, and a Wellness & Schedule Reminder system.

## Quick Start (VS Code)

1. Open the `healthio` folder in VS Code.
2. Make sure [Node.js](https://nodejs.org/) (v18+) is installed.
3. Install dependencies and launch the development server:

```bash
npm install
npm run dev
```

## Architecture & Demo vs. Production Integration

- **Authentication (`src/context/AuthContext.jsx`)**: Implements WebCrypto SHA-256 salted password hashing and session management in `localStorage` for offline/frontend demonstration, structured behind a clean `authService` adapter ready to swap to your REST/OAuth backend (`/api/auth/*`).
- **AI Health Copilot (`src/utils/aiSafetyEngine.js`)**: Runs an interactive local educational reasoning engine in Demo Mode, featuring emergency red-flag detection, non-diagnostic guardrails, and a configurable `VITE_AI_API_URL` integration hook for connecting a real backend LLM service.
- **Hospital Discovery Map (`src/pages/HospitalMapPage.jsx`)**: Uses Leaflet/OpenStreetMap tiles, Overpass for visible-area healthcare facilities, Nominatim for worldwide location search, OSRM for driving directions and the OpenStreetMap routing service for walking directions. Public map services are rate-limited; zoom in to load facility data. Browser location access requires user permission and a secure context.
- **Medical Safety**: HEALTHIO strictly provides general health education and medication awareness. It never diagnoses diseases, generates prescriptions, or recommends changing medication doses.
