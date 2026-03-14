"""
Agri Response – Python backend.
Serves /api/queries (Gemini or mock, no DB required) and /api/feedback.
Database is optional: set DATABASE_URL in .env only if you want persistence.
"""
import asyncio
from contextlib import asynccontextmanager
from pathlib import Path

from dotenv import load_dotenv

# Load .env from backend folder so GEMINI_API_KEY is found even when cwd is project root
_backend_dir = Path(__file__).resolve().parent
load_dotenv(_backend_dir / ".env")
load_dotenv()

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from sqlalchemy.orm import Session

from database import engine, get_db_optional, Base
from models import Query, Feedback
from schemas import (
    SubmitQueryRequest,
    QueryResponse,
    SubmitFeedbackRequest,
    FeedbackResponse,
    ValidationErrorResponse,
)
from mock_retrieval import get_mock_response, get_advisory_context
from gemini_service import get_agricultural_response


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create DB tables on startup if DATABASE_URL is set."""
    if engine is not None and Base is not None:
        Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="Agri Response API",
    description="Real-time agricultural query-response backend (Gemini or mock; DB optional)",
    lifespan=lifespan,
)

# CORS so the React dev server (any port) can call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173", "http://127.0.0.1:5173",
        "http://localhost:5174", "http://127.0.0.1:5174",
        "http://localhost:5175", "http://127.0.0.1:5175",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request, exc: RequestValidationError):
    """Return 400 with { message, field } so frontend gets expected shape."""
    errs = exc.errors()
    first = errs[0] if errs else {}
    msg = first.get("msg", "Validation error")
    field = ".".join(str(loc) for loc in first.get("loc", ()) if loc != "body")
    from fastapi.responses import JSONResponse
    return JSONResponse(
        status_code=400,
        content={"message": msg, "field": field or None},
    )


# --- Root and /api so browsers/bookmarks never get 404 ---
@app.get("/")
def root():
    return {
        "service": "Agri Response API",
        "docs": "/docs",
        "health": "/health",
        "api": "/api/queries (POST), /api/feedback (POST), /api/queries (GET)",
    }


@app.get("/api")
def api_root():
    return {
        "queries": {"POST": "/api/queries", "GET": "/api/queries"},
        "feedback": {"POST": "/api/feedback"},
        "health": "/api/health",
    }


# --- POST /api/queries (Gemini or mock; no DB required) ---
# Also register /queries so we work even if proxy strips /api
@app.post(
    "/api/queries",
    response_model=QueryResponse,
    responses={400: {"model": ValidationErrorResponse}},
)
@app.post(
    "/queries",
    response_model=QueryResponse,
    responses={400: {"model": ValidationErrorResponse}},
)
async def submit_query(body: SubmitQueryRequest, db: Session | None = Depends(get_db_optional)):
    try:
        result = await asyncio.to_thread(
            get_agricultural_response,
            body.queryText,
            get_mock_response,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail={"message": str(e), "field": "queryText"})
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail={"message": f"Query failed: {str(e)}"})

    if not result or "response" not in result:
        raise HTTPException(status_code=500, detail={"message": "No response from service. Check GEMINI_API_KEY or try again."})

    await asyncio.sleep(0.3)

    if db is not None and Query is not None:
        row = Query(
            query_text=body.queryText,
            response_text=result["response"],
            crop_context=result["context"],
            relevance_score=result["score"],
        )
        db.add(row)
        db.commit()
        db.refresh(row)
        return QueryResponse.from_orm_row(row, advisory_context=get_advisory_context())

    return QueryResponse.from_result(
        body.queryText,
        result,
        advisory_context=get_advisory_context(),
    )


# --- GET /api/queries ---
@app.get("/api/queries", response_model=list[QueryResponse])
@app.get("/queries", response_model=list[QueryResponse])
def list_queries(db: Session | None = Depends(get_db_optional)):
    if db is None or Query is None:
        return []
    rows = db.query(Query).order_by(Query.created_at.desc()).limit(10).all()
    return [QueryResponse.from_orm_row(r) for r in rows]


# --- POST /api/feedback ---
@app.post(
    "/api/feedback",
    status_code=201,
    response_model=FeedbackResponse,
    responses={400: {"model": ValidationErrorResponse}},
)
@app.post(
    "/feedback",
    status_code=201,
    response_model=FeedbackResponse,
    responses={400: {"model": ValidationErrorResponse}},
)
def submit_feedback(body: SubmitFeedbackRequest, db: Session | None = Depends(get_db_optional)):
    if db is not None and Feedback is not None:
        row = Feedback(name=body.name, message=body.message)
        db.add(row)
        db.commit()
        db.refresh(row)
        return FeedbackResponse.from_orm_row(row)
    return FeedbackResponse.from_payload(body.name, body.message)


@app.get("/api/health")
@app.get("/health")
def health():
    return {"status": "ok"}
