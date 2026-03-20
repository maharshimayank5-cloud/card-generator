# G-SAT Admit Card Portal

Node.js + Express web app for admit-card lookup and PDF download.

## Local run

```bash
npm install
npm start
```

App starts on `http://localhost:3000` (or `PORT` if provided).

## Deploy to Render

This repo includes `render.yaml`, so Render can auto-detect settings.

1. Push this project to GitHub.
2. In Render, create a **Blueprint** service from that GitHub repo.
3. Render will use:
   - Build command: `npm install`
   - Start command: `npm start`
   - Health check: `/health`

## Notes

- `students.json` is loaded from the app root at runtime.
- Keep `students.json` valid JSON before deploying updates.
