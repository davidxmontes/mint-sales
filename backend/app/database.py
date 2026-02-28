from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

# 1. Engine — the connection to your SQLite file
engine = create_engine(
    "sqlite:///./sales.db",
    connect_args={"check_same_thread": False}  # SQLite-specific, needed for FastAPI
)

# 2. Session factory — creates database sessions for each request
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)

# 3. Base class — every model inherits from this
class Base(DeclarativeBase):
    pass

