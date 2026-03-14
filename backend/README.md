# Agri Response – Python Backend (Phase 1)

FastAPI backend that implements the same API as the frontend expects: query submit/list and feedback submit.

## Setup

1. **Python 3.10+** recommended.

2. **Create a virtual environment** (optional but recommended):
   ```bash
   cd backend
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment variables** (in `backend/.env`):
   - **`GEMINI_API_KEY`** – Get a free key at [Google AI Studio](https://aistudio.google.com/apikey). Used for Ask Query (agriculture-only answers). If empty, built-in keyword responses are used.
   - **`DATABASE_URL`** – Optional. Leave empty to run without a database (just Gemini/mock). If set, query and feedback history are stored in PostgreSQL.

5. **Gemini (AI agricultural responses):**  
   Set `GEMINI_API_KEY` in `.env`. The system answers only agricultural questions; off-topic questions get a short refusal. If the key is not set, built-in keyword responses are used.

## Run the backend

```bash
cd backend
# Load .env from backend folder if you created .env there
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be at **http://127.0.0.1:8000**. API docs: http://127.0.0.1:8000/docs

## Run the frontend (Phase 1)

In a **separate terminal**, from the project root (`Prompt-Analyst`):

```bash
npm install
npm run dev:client
```

This runs only the Vite dev server (no Node server). Vite will start the React app (e.g. http://localhost:5173) and proxy `/api` requests to the Python backend. So:

1. Start **Python backend** first (port 8000).
2. Then start **frontend** with `npm run dev` (port 5173).
3. Open http://localhost:5173 and use **Ask Query** and **Contact**.

## API (matches frontend contract)

- `POST /api/queries` – body: `{ "queryText": "..." }` (min 3 chars). Returns saved query with response, crop context, relevance score.
- `GET /api/queries` – list recent queries.
- `POST /api/feedback` – body: `{ "name": "...", "message": "..." }`. Returns saved feedback.
- `GET /api/health` – health check.

For **demo steps, report/slides text, and viva prep**, see **`PHASE3.md`** in the project root.
