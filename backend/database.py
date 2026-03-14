"""
Database connection and session for Agri Response backend.
Optional: only used when DATABASE_URL is set. Otherwise the app runs with Gemini/mock only (no persistence).
"""
import os
from pathlib import Path

# Load .env from backend folder if present (works even when cwd is project root)
try:
    from dotenv import load_dotenv
    _backend_dir = Path(__file__).resolve().parent
    load_dotenv(_backend_dir / ".env")
except ImportError:
    pass

DATABASE_URL = (os.getenv("DATABASE_URL") or "").strip()

engine = None
SessionLocal = None
Base = None

if DATABASE_URL:
    from sqlalchemy import create_engine
    from sqlalchemy.orm import sessionmaker, declarative_base
    engine = create_engine(DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base = declarative_base()


def get_db():
    """Dependency that yields a DB session. Use get_db_optional if DB may be disabled."""
    if SessionLocal is None:
        raise ValueError("DATABASE_URL is not set. Set it in .env for persistence, or use get_db_optional in routes.")
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_db_optional():
    """Yields a DB session if DATABASE_URL is set, otherwise yields None."""
    if SessionLocal is None:
        yield None
        return
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
