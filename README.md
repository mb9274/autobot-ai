# AutoBot AI

AutoBot AI is an AI-powered digital employee that can operate a computer, browse websites, manage files, create documents, conduct research, and automate office tasks.

## 1. Project Structure

```text
autobot-ai/
├── .env.example              # Template for server-side secrets (never commit .env)
├── .gitignore                # Excludes node_modules, dist, and .env files
├── index.html                # Application entry point
├── package.json              # Frontend scripts and dependencies
├── vite.config.js            # Vite + React + Tailwind v4 + /api proxy config
├── README.md                 # Architecture plan and stage progress log
└── src/
    ├── main.jsx              # React root mount
    ├── index.css             # Tailwind CSS v4 styles
    ├── App.jsx               # Dashboard state and tab routing
    ├── data/
    │   └── mockWorkspace.js  # Stage 1 capabilities, tasks, and quick prompts
    └── components/
        ├── Sidebar.jsx       # Navigation rail and sandbox status
        ├── TopBar.jsx        # Header, task filter, and security indicators
        ├── MetricCards.jsx   # Operational KPI summary cards
        ├── TaskComposer.jsx  # Natural-language task dispatcher
        ├── ActivityFeed.jsx  # Live task queue and step audit trail
        ├── CapabilitiesPanel.jsx # Modular digital employee tools
        └── SecurityPanel.jsx # API proxy and guardrail overview
```

*(In Stage 2, a `server/` directory will be added for the backend AI gateway and tool runners.)*

## 2. Technology Stack

- **Frontend:** React, Vite, Tailwind CSS v4, Lucide Icons
- **Backend AI Gateway (Stage 2):** Node.js (Express/Fastify) or Python (FastAPI)
- **Browser & Document Automation (Stage 3+):** Playwright, sandboxed filesystem/document generators (Markdown/PDF/CSV)
- **Computer & Office Automation (Stage 4–5):** OS-level automation adapters with human-in-the-loop approval gates and job scheduling

## 3. Development Stages

1. **Stage 1 — Architecture & Operations Dashboard (Completed):** Clean React + Tailwind CSS command center with task composer, live queue, capability modules, and security view.
2. **Stage 2 — Secure Backend AI Gateway:** Server-side `/api` proxy connecting the organisation's paid AI API, streaming responses, and basic Document/Research tools.
3. **Stage 3 — Web Browser & File Management:** Sandboxed Playwright browsing and workspace-scoped file operations.
4. **Stage 4 — Computer Control & Guardrails:** Controlled OS/GUI automation with explicit user confirmation for high-impact actions.
5. **Stage 5 — Office Automation & Scheduling:** Recurring workflows, email/calendar integrations, and audit reporting.

## 4. Secure Organisation AI API Connection

- **Zero Client-Side Keys:** API keys are stored only on the backend in `.env` (or a cloud secrets manager) and are never prefixed with `VITE_`.
- **Backend Proxy:** The React app calls `/api/*`, and the backend attaches `AI_API_KEY` server-side before calling the paid AI provider.
- **Controls:** Rate limiting, token/spend caps, model allowlists, and audit logging live on the backend gateway.
