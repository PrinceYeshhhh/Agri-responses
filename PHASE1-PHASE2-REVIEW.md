# Phase 1 & 2 Implementation Review – FE/BE Connections

## Summary

| Area | Status | Notes |
|------|--------|--------|
| **Phase 1 – Backend** | ✅ Solid | FastAPI, PostgreSQL, routes, validation, CORS, table creation |
| **Phase 1 – FE↔BE** | ✅ Aligned | Paths, methods, request/response shapes match |
| **Phase 2 – Retrieval** | ✅ Done | More crops, advisory context, PHASE2.md |
| **Phase 2 – FE display** | ✅ Done | advisoryContext shown in Query result card |
| **Gaps / risks** | Minor | See below |

---

## 1. API contract alignment

### POST `/api/queries`

| Item | Frontend | Backend | Match |
|------|----------|---------|--------|
| Path | `api.queries.submit.path` → `/api/queries` | `@app.post("/api/queries")` | ✅ |
| Method | `POST` | POST | ✅ |
| Request body | `{ queryText: string }` (min 3 chars) | `SubmitQueryRequest.queryText` (Pydantic validator min 3) | ✅ |
| 200 response | `id`, `queryText`, `responseText`, `cropContext`, `relevanceScore`, `createdAt` | Same + optional `advisoryContext` | ✅ |
| 400 response | `{ message, field? }` | Validation handler + HTTPException return same shape | ✅ |

- FE uses relative URL `/api/queries` → in dev, Vite proxy sends to `http://127.0.0.1:8000/api/queries`. ✅  
- Response parsing: FE uses `z.custom<...>().parse(await res.json())`. Zod keeps extra keys, so `advisoryContext` is present; FE casts to `QueryResponseWithContext` for display. ✅  

### GET `/api/queries`

| Item | Frontend | Backend | Match |
|------|----------|---------|--------|
| Path | `api.queries.list.path` → `/api/queries` | `@app.get("/api/queries")` | ✅ |
| 200 response | Array of query objects | `list[QueryResponse]`, no `advisoryContext` | ✅ |

- No component currently calls GET `/api/queries`; backend is implemented for future use. ✅  

### POST `/api/feedback`

| Item | Frontend | Backend | Match |
|------|----------|---------|--------|
| Path | `api.feedback.submit.path` → `/api/feedback` | `@app.post("/api/feedback")` | ✅ |
| Method | `POST` | POST | ✅ |
| Request body | `{ name, message }` (Contact form + `insertFeedbackSchema`) | `SubmitFeedbackRequest`: `name`, `message` | ✅ |
| 201 response | `id`, `name`, `message`, `createdAt` | `FeedbackResponse` same shape | ✅ |
| 400 response | `{ message, field? }` | Same via validation handler | ✅ |

- Contact page uses `useSubmitFeedback()` and sends `{ name, message }` from the form. ✅  

---

## 2. Phase 1 implementation

### Backend

- **database.py**: Reads `DATABASE_URL`; `get_db()` dependency; tables created in `main.py` lifespan. ✅  
- **models.py**: `Query`, `Feedback` with correct column names (`query_text`, etc.). ✅  
- **schemas.py**: Request/response Pydantic models in camelCase; validators (e.g. query min length). ✅  
- **main.py**:  
  - `load_dotenv()` called before importing `database`, so `.env` is loaded when DB URL is read (when running from `backend/` with `uvicorn main:app`). ✅  
  - CORS allows `localhost:5173` and `127.0.0.1:5173`. ✅  
  - `RequestValidationError` → 400 with `{ message, field }`. ✅  
  - POST/GET queries and POST feedback implemented; 1.5s delay on submit query. ✅  

### Frontend

- **use-queries.ts**: Uses `api.*.path`, `api.*.method`, `api.*.input.parse()`, and response/error schemas; toasts on error and feedback success. ✅  
- **Query page**: Form → `useSubmitQuery` → success → set result; shows response, crop context, relevance, advisory context. ✅  
- **Contact page**: Form → `useSubmitFeedback` → success toast + reset. ✅  

### Dev connection

- **vite.config.ts**: `proxy: { "/api": { target: "http://127.0.0.1:8000" } }`. ✅  
- **package.json**: `dev:client` runs Vite only (no Node server). ✅  
- Flow: run Python backend on 8000, then `npm run dev:client` → browser hits 5173, `/api/*` proxied to 8000. ✅  

---

## 3. Phase 2 implementation

### Backend

- **mock_retrieval.py**: More crops (tomato, chilli, maize, sugarcane, groundnut); `get_advisory_context()` returns `{ weather, soilMoisture, note }`. ✅  
- **schemas.py**: `QueryResponse.advisoryContext` optional; `from_orm_row(..., advisory_context=...)`. ✅  
- **main.py**: POST `/api/queries` returns `QueryResponse.from_orm_row(row, advisory_context=get_advisory_context())`. ✅  

### Frontend

- **shared/routes.ts**: `QueryResponseWithContext = QueryResponse & { advisoryContext?: Record<string, string> }`. ✅  
- **Query.tsx**: State `QueryResponseWithContext`; on success `setResult(data as QueryResponseWithContext)`; badge "Real-time: {weather}, {soilMoisture}" when `result.advisoryContext` exists. ✅  

### Report alignment

- **backend/PHASE2.md**: Describes NLP (keyword-based), knowledge base, real-time placeholder, crops, viva summary. ✅  

---

## 4. Gaps and minor risks

1. **GET `/api/queries` unused**  
   - No UI calls it. Backend is ready for a future “history” or admin view. No change required for current scope.

2. **Date type**  
   - Backend sends `createdAt` as ISO string; shared type can imply `Date`. The UI does not display `createdAt`, so no bug. If you later show it, parse the string (e.g. `new Date(result.createdAt)`).

3. **Running backend from another directory**  
   - If you run `uvicorn` from project root, `load_dotenv()` in `main.py` looks for `.env` in the current working directory. README says to run from `backend/`; following that keeps `.env` in the right place. Optional: in `database.py` add `load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))` so `backend/.env` is loaded even when cwd is not `backend/`.

4. **Non-400 errors**  
   - For 500 or network errors, FE shows "Failed to process query" / "Failed to submit feedback". Backend logs the error. Acceptable for a college project.

5. **Zod and `advisoryContext`**  
   - Response schema is `z.custom<...>()`, so it doesn’t validate or strip `advisoryContext`. The extra field is preserved and used via `QueryResponseWithContext`. No change needed.

---

## 5. Quick verification checklist

- [ ] Backend: `cd backend`, set `DATABASE_URL` in `.env`, `pip install -r requirements.txt`, `uvicorn main:app --reload --port 8000`  
- [ ] Frontend: from project root, `npm run dev:client`  
- [ ] Ask Query: submit e.g. "leaf curl in cotton" → loading → response card with text, crop context, relevance, "Real-time: Normal, Adequate"  
- [ ] Contact: submit name + message → success toast; optionally check DB for new row  
- [ ] Validation: submit query with 1–2 characters → 400 and error message in toast  

---

## 6. Conclusion

Phase 1 and Phase 2 are implemented consistently. FE and BE agree on:

- Paths and methods for all three endpoints  
- Request bodies (queryText; name, message)  
- Success response shapes (query with optional advisoryContext; feedback)  
- Validation error shape (400 with `message` and optional `field`)  

The only items above are minor (unused GET, date type, dotenv when not run from `backend/`). No blocking issues for demo or report.
