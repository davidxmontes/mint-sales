from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app.models import Customer, Note, Interaction # triggers registration
from app.routes import customer, note, interaction

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Runs on startup
    Base.metadata.create_all(bind=engine)
    yield
    # Shutdown events, cleanup activities here
    

app = FastAPI(title="Sales Assistant API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(customer.router)
app.include_router(note.router)
app.include_router(interaction.router)