
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.auth import router as auth_router
from app.api.chats import router as chats_router
from app.api.messages import router as messages_router

from app.services.ai_service import (
    initialize_ai_client,
    close_ai_client
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize the reusable HTTP client.
    await initialize_ai_client()

    yield

    # Close the HTTP client when the application shuts down.
    await close_ai_client()


app = FastAPI(
    title="Akhil AI 2.0 API",
    description="Backend API for Akhil AI 2.0",
    version="1.0.0",
    lifespan=lifespan
)


# Frontend-backend communication (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://akhilai1.netlify.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
async def home():
    return {
        "message": "Akhil AI 2.0 Backend is running!"
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy"
    }


# API routes
app.include_router(
    auth_router,
    prefix="/api/v1"
)

app.include_router(
    chats_router,
    prefix="/api/v1"
)

app.include_router(
    messages_router,
    prefix="/api/v1"
)
