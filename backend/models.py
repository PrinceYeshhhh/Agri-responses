"""
SQLAlchemy models matching the Agri Response schema.
Only defined when DATABASE_URL is set (database.Base is not None).
"""
from database import Base

Query = None
Feedback = None

if Base is not None:
    from datetime import datetime
    from sqlalchemy import Column, Integer, String, Text, DateTime

    class Query(Base):  # type: ignore
        __tablename__ = "queries"

        id = Column(Integer, primary_key=True, autoincrement=True)
        query_text = Column(Text, nullable=False)
        response_text = Column(Text, nullable=False)
        crop_context = Column(String(255), nullable=True)
        relevance_score = Column(Integer, nullable=True)
        created_at = Column(DateTime, default=datetime.utcnow)

    class Feedback(Base):  # type: ignore
        __tablename__ = "feedback"

        id = Column(Integer, primary_key=True, autoincrement=True)
        name = Column(String(255), nullable=False)
        message = Column(Text, nullable=False)
        created_at = Column(DateTime, default=datetime.utcnow)
