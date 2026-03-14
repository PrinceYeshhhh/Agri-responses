"""
Pydantic schemas for API request/response.
Response models use camelCase to match the frontend contract.
"""
from datetime import datetime
from pydantic import BaseModel, Field, field_validator


# --- Query ---
class SubmitQueryRequest(BaseModel):
    queryText: str

    @field_validator("queryText")
    @classmethod
    def query_min_length(cls, v: str) -> str:
        if len(v.strip()) < 3:
            raise ValueError("Query must be at least 3 characters")
        return v


class QueryResponse(BaseModel):
    id: int
    queryText: str
    responseText: str
    cropContext: str | None
    relevanceScore: int | None
    createdAt: datetime
    # Phase 2: optional real-time advisory context (weather, soil placeholder)
    advisoryContext: dict | None = None

    model_config = {"from_attributes": True}

    @classmethod
    def from_orm_row(cls, row, advisory_context: dict | None = None) -> "QueryResponse":
        return cls(
            id=row.id,
            queryText=row.query_text,
            responseText=row.response_text,
            cropContext=row.crop_context,
            relevanceScore=row.relevance_score,
            createdAt=row.created_at,
            advisoryContext=advisory_context,
        )

    @classmethod
    def from_result(cls, query_text: str, result: dict, advisory_context: dict | None = None) -> "QueryResponse":
        """Build response from Gemini/mock result when not using DB (id=0, createdAt=now)."""
        from datetime import datetime
        return cls(
            id=0,
            queryText=query_text,
            responseText=result["response"],
            cropContext=result.get("context"),
            relevanceScore=result.get("score"),
            createdAt=datetime.utcnow(),
            advisoryContext=advisory_context,
        )


# --- Feedback ---
class SubmitFeedbackRequest(BaseModel):
    name: str
    message: str


class FeedbackResponse(BaseModel):
    id: int
    name: str
    message: str
    createdAt: datetime

    model_config = {"from_attributes": True}

    @classmethod
    def from_orm_row(cls, row) -> "FeedbackResponse":
        return cls(
            id=row.id,
            name=row.name,
            message=row.message,
            createdAt=row.created_at,
        )

    @classmethod
    def from_payload(cls, name: str, message: str) -> "FeedbackResponse":
        """Build response when not using DB (id=0, createdAt=now)."""
        from datetime import datetime
        return cls(id=0, name=name, message=message, createdAt=datetime.utcnow())


# --- Validation error (400) ---
class ValidationErrorResponse(BaseModel):
    message: str
    field: str | None = None
