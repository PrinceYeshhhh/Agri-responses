# Ask Query – Troubleshooting

## API status

The backend **POST /api/queries** was tested directly and **works**:
- Returns JSON with `responseText`, `cropContext`, `relevanceScore`, `advisoryContext`, etc.
- Test: `Invoke-RestMethod -Uri "http://127.0.0.1:8001/api/queries" -Method POST -Body '{"queryText":"leaf curl in cotton"}' -ContentType "application/json"`

So if you get no answer in the app, the problem is between the **browser** and the **backend** (proxy or frontend).

## Checklist

1. **Backend running on 8001**
   ```bash
   cd backend
   python -m uvicorn main:app --reload --host 0.0.0.0 --port 8001
   ```
   - Check: open http://127.0.0.1:8001/docs and try **POST /api/queries** with body `{"queryText": "test"}`.

2. **Frontend started with dev server (so proxy is active)**
   ```bash
   npm run dev:client
   ```
   - Use the URL Vite prints (e.g. http://localhost:5173 or 5176).
   - The proxy in `vite.config.ts` sends `/api` to `http://127.0.0.1:8001`. Do **not** change the proxy target unless you run the backend on another port.

3. **What you see in the app**
   - **"Answer received" toast + response card** → Everything is working.
   - **"Query Failed" toast** → Read the message:
     - "Cannot reach server..." → Backend not running or not on 8001.
     - "API not found..." → Proxy not used (e.g. wrong URL) or backend not on 8001.
     - "Invalid response..." → Backend returned 200 but without `responseText`.
     - Other message → From backend (e.g. 500); check backend terminal.
   - **Only "Analyzing..." for a long time** → Backend or Gemini slow; check backend terminal for errors.

4. **Backend .env**
   - `backend/.env` must contain `GEMINI_API_KEY=...` if you want Gemini. Without it, the backend uses built-in mock answers (still works).

## Quick test from the browser console

On the app page (e.g. http://localhost:5176/query), open DevTools → Console and run:

```js
fetch("/api/queries", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ queryText: "leaf curl in cotton" })
})
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
```

- If you see the response object with `responseText`, the proxy and backend are fine and the issue is in the React flow (state/UI).
- If you see a network error or 404, the proxy or backend is wrong (ports, not running).
