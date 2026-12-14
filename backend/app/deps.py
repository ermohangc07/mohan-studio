"""Shared FastAPI dependencies."""

from datetime import UTC, datetime
from typing import Annotated

from fastapi import Depends, HTTPException, Request, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import hash_token
from app.db import get_db
from app.models import AdminSession, AdminUser

DB = Annotated[Session, Depends(get_db)]


def client_ip(request: Request) -> str:
    """The visitor's IP.

    The API is private on Vercel: only the Next.js proxy can reach it, and the
    proxy sets X-Client-IP from Vercel's own x-forwarded-for header.
    """
    return (
        request.headers.get("x-client-ip")
        or (request.client.host if request.client else None)
        or "unknown"
    )


def current_admin(request: Request, db: DB) -> AdminUser:
    token = request.cookies.get(get_settings().session_cookie_name)
    if not token:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not signed in")
    session = db.scalar(select(AdminSession).where(AdminSession.token_hash == hash_token(token)))
    if session is None or _aware(session.expires_at) < datetime.now(UTC):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Session expired")
    user = db.get(AdminUser, session.user_id)
    if user is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not signed in")
    return user


def _aware(value: datetime) -> datetime:
    # SQLite returns naive datetimes; treat them as UTC.
    return value if value.tzinfo else value.replace(tzinfo=UTC)


Admin = Annotated[AdminUser, Depends(current_admin)]
