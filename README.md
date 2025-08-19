# NPN Hackathon Sample — Team Collaboration Skeleton

This repo is a minimal full‑stack skeleton to help your team collaborate fast.

## Tech
- **Frontend:** vanilla HTML + JS (Bootstrap for styling)
- **Backend:** Node.js + Express (CORS + Multer for file upload)
- **Docs:** Architecture + PR/Issue templates

## Quick Start
```bash
# 1) Backend
cd server
npm install
npm start

# 2) Frontend (open client/index.html in Live Server or any static server)
```

## Endpoints
- `GET /ping` -> health check
- `POST /upload` -> accepts an image file field named `file` and returns a dummy prediction.

## Structure
```
server/         # Express API
client/         # Static frontend
docs/           # Diagrams & architecture notes
.github/        # Issue + PR templates
```

## How to Collaborate (short)
1. Create a **dev** branch from **main**.
2. Each task uses a feature branch: `feature/<area>-<short-desc>`.
3. Open a PR to **dev**; get a review; **squash & merge**.
4. Periodically merge **dev -> main** when a demo milestone is ready and tag it.
