# Phase 3 – Demo, Report & Viva Prep

Use this for **live demo**, **report/slides text**, and **viva** answers.

---

## 1. Before the demo (setup)

1. **Backend**
   - Open a terminal: `cd backend`
   - Activate venv (if used): `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
   - Ensure `.env` has `DATABASE_URL` (PostgreSQL)
   - Run: `uvicorn main:app --reload --host 0.0.0.0 --port 8000`
   - Wait until you see: “Uvicorn running on …”

2. **Frontend**
   - Open another terminal: go to project root (`Prompt-Analyst`)
   - Run: `npm run dev:client`
   - Wait until you see the local URL (e.g. `http://localhost:5173`)

3. **Browser**
   - Open `http://localhost:5173` (or the URL Vite shows)
   - Keep one tab for the app; you can keep backend docs open in another: `http://localhost:8000/docs`

---

## 2. Demo flow (what to show and say)

### Step 1 – Home and navigation
- **Do:** Open the app, show the **sticky navbar** (Home, Ask Query, How It Works, About, Contact).
- **Say:** *“This is Agri Response — a real-time agricultural query–response system. Farmers can ask questions and get expert-style advice from our knowledge base.”*

### Step 2 – Ask a query (main feature)
- **Do:** Click **Ask Query** (or “Ask a Query” in nav).
- **Do:** Type a clear example, e.g.  
  **“My cotton crop has leaf curl. What should I do?”**
- **Do:** Click **Get Answer**.
- **Do:** Point out:
  - **Loading:** “Analyzing…” with spinner (simulated NLP delay).
  - **Result card:** “Analysis Complete”, **Recommended Solution** (the advisory text), **Context: Cotton**, **Relevance score (e.g. 95%)**, and **Real-time: Normal, Adequate** (advisory context placeholder).
- **Say:** *“The backend understands the query using keyword-based NLP, finds the best match in our knowledge base, and returns the response with crop context and relevance. The real-time badge shows where we’d plug in weather or soil data later.”*

### Step 3 – Another crop (optional)
- **Do:** Submit a second query, e.g. **“Yellow rust in wheat”** or **“Stem borer in maize.”**
- **Say:** *“We support multiple crops and diseases; the system picks the right advisory and score.”*

### Step 4 – Contact / feedback
- **Do:** Go to **Contact**.
- **Do:** Fill **Full Name** and **Message** (e.g. “Great tool for farmers”).
- **Do:** Click **Send Message**.
- **Do:** Show the **success toast**: “Feedback Received – Thank you for contacting us.”
- **Say:** *“Feedback is stored in the database for future improvement and analytics.”*

### Step 5 – Validation (optional)
- **Do:** Go back to **Ask Query**, type **“ab”** (too short), click **Get Answer**.
- **Do:** Show the **error toast**: “Query must be at least 3 characters.”
- **Say:** *“We validate input on both frontend and backend and return clear error messages.”*

---

## 3. Copy-paste text for report / slides

### One-paragraph system description (for report or “How it works” slide)

*“Agri Response is a real-time agricultural query–response system. The user enters a text query (crop, pest, or disease) on the Ask Query page. The frontend sends this to the backend API, which applies keyword-based NLP to understand the query and retrieves the most relevant expert-style response from a domain-specific knowledge base. The response is returned with crop context and a relevance score; an optional real-time advisory context (e.g. weather, soil) is included as a placeholder for future integration. Queries and user feedback are stored in a PostgreSQL database for persistence and future model improvement.”*

### Bullet summary (for slides or abstract)

- **Input:** Farmer’s text query (crop/disease/pest).
- **Processing:** Keyword-based NLP → retrieval from domain knowledge base.
- **Output:** Expert-style advisory + crop context + relevance score (+ optional real-time context).
- **Persistence:** Queries and feedback saved in PostgreSQL.
- **Stack:** React (Vite) frontend, Python (FastAPI) backend, shared API contract.

---

## 4. Viva prep – short answers

**Q: How does the system understand the farmer’s query?**  
*“We use a simplified NLP approach: the query is normalized (e.g. lowercase) and matched against domain keywords — crop names and disease terms — in the backend. That gives us intent and crop context without a full NLP pipeline.”*

**Q: Where is the knowledge base?**  
*“The knowledge base is implemented as rules in the backend: each rule maps a set of keywords to an expert-style response, crop context, and relevance score. It’s designed to mirror the kind of data you’d get from helpline or extension services.”*

**Q: What about real-time data (weather, soil)?**  
*“We have the structure in place: the API returns an optional advisory context object, and the UI shows it (e.g. weather, soil moisture). Right now it’s mock data; we can later integrate real APIs for weather and soil.”*

**Q: How are FE and BE connected?**  
*“The frontend uses a shared API contract (paths and types). In development, the React app runs on one port and proxies `/api` to the Python backend. All API calls use relative URLs, so the same frontend works with the proxy in dev or a single origin in production.”*

**Q: Why keyword-based and not full ML/NLP?**  
*“For this project we focused on a clear, explainable flow and a working demo. Keyword-based retrieval is interpretable and good for a college timeline. The architecture allows swapping in a stronger NLP or retrieval model later without changing the frontend.”*

**Q: What if the query doesn’t match any crop?**  
*“There’s a fallback rule that returns general agricultural advice and recommends contacting the local extension officer. Every query gets a response and a relevance score.”*

---

## 5. Quick demo checklist (print or keep open)

| Step | Action | Done |
|------|--------|------|
| 1 | Start backend (port 8000) | ☐ |
| 2 | Start frontend (`npm run dev:client`, port 5173) | ☐ |
| 3 | Open app in browser | ☐ |
| 4 | Show Home + navbar | ☐ |
| 5 | Ask Query: e.g. “leaf curl in cotton” → show loading then result card | ☐ |
| 6 | Point out: response, crop context, relevance, real-time badge | ☐ |
| 7 | (Optional) Second query: wheat rust or maize stem borer | ☐ |
| 8 | Contact: submit feedback → show success toast | ☐ |
| 9 | (Optional) Short query “ab” → show validation error toast | ☐ |

---

## 6. Where to find more detail

- **Phase 1 & 2 implementation:** `PHASE1-PHASE2-REVIEW.md`
- **Report wording (NLP, KB, real-time):** `backend/PHASE2.md`
- **Backend run instructions:** `backend/README.md`
