"""Mohan Studio API.

On Vercel this runs as a private service next to the Next.js site; the site
reaches it through its /api/backend/* proxy. Locally: uvicorn app.main:app --reload
"""

from fastapi import FastAPI

from app.routers import admin, auth, contact, content, health

app = FastAPI(
    title="Mohan Studio API",
    version="0.1.0",
    docs_url="/v1/docs",
    openapi_url="/v1/openapi.json",
    redoc_url=None,
)

for router in (health.router, contact.router, auth.router, content.router, admin.router):
    app.include_router(router, prefix="/v1")
