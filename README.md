# SC.dev — AI/ML Engineer Portfolio

A dark cyber-minimalist portfolio built with React, Vite, Framer Motion and Sonner.

## Run the frontend

```bash
npm install
npm run dev
```

The site runs at the local Vite URL shown in the terminal.

## Frontend animations

The portfolio includes:
- staggered hero text reveal
- animated hero actions
- scroll-progress indicator
- drifting technical grid
- subtle scanline effect
- project card lift/scale interactions
- animated terminal tab transitions
- scroll-triggered section/card reveals
- hover motion on skills and navigation

Animations respect `prefers-reduced-motion`.

## Optional FastAPI backend

The portfolio does **not** need a backend just to host the website. The frontend can be deployed as a static Vite site.

The backend is useful for the contact form.

```text
React/Vite
   │
   │ POST /api/contact
   ▼
FastAPI
   │
   ▼
SMTP provider
   │
   ▼
Your inbox
```

### Local backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Copy `.env.example` to `.env` if you want the frontend to call the backend:

```bash
cp .env.example .env
```

For local frontend development:

```text
VITE_API_URL=http://localhost:8000
```

The backend expects SMTP variables:

```text
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASSWORD=
CONTACT_TO_EMAIL=sriramchinmay@gmail.com
ALLOWED_ORIGINS=http://localhost:5173
```

Do not commit real secrets.

## Hosting layout

A clean production setup is:

```text
GitHub
  ├── React/Vite frontend → Vercel
  │                         ↓
  │                    VITE_API_URL
  │                         ↓
  └── FastAPI backend  → Render
                            ↓
                         SMTP
```

Vercel can deploy a Vite/React site directly. Render supports FastAPI web services with a `pip install -r requirements.txt` build and an Uvicorn start command. See the platform docs for current configuration details.

### Frontend

Build:

```bash
npm run build
```

For Vercel, connect the GitHub repository and let it detect Vite; the standard Vite/React deployment is zero-config in Vercel's template.

### Backend

The included `render.yaml` configures the FastAPI service. Connect the GitHub repository to Render and deploy the `sc-dev-api` web service.

Set these environment variables on Render:

```text
ALLOWED_ORIGINS=https://your-portfolio-domain.com
SMTP_HOST=...
SMTP_PORT=587
SMTP_USER=...
SMTP_PASSWORD=...
CONTACT_TO_EMAIL=sriramchinmay@gmail.com
```

Then set the frontend environment variable:

```text
VITE_API_URL=https://your-backend.onrender.com
```

Rebuild/redeploy the frontend after changing that value.

## Featured projects

- [VICE-MIND](https://github.com/SRIRAMCHINMAY/VICE-MIND) — local Qwen + LoRA autonomous agent for Tommy Vercetti.
- [E-Commerce Voice Assistant](https://github.com/SRIRAMCHINMAY/Ecommerce-VoiceBot) — real-time voice commerce assistant with LiveKit, MCP, Qdrant, RAG and order tracking.
- [WatchOut](https://github.com/SRIRAMCHINMAY/WatchOut) — AWID wireless intrusion detection and multi-class attack classification using Random Forest and a neural network.

## Current portfolio content

Project and experience content is based on the supplied resume. Replace project repository links and any placeholders with the final URLs before publishing.
