from datetime import UTC, datetime, timedelta

from fastapi import APIRouter, HTTPException, Request, Response, status
from sqlalchemy import delete, select

from app.core.config import get_settings
from app.core.security import hash_token, new_session_token, verify_password
from app.deps import DB, Admin, client_ip
from app.models import AdminSession, AdminUser
from app.schemas import AdminOut, LoginIn
from app.services.rate_limit import is_limited, record_hit

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login")
def login(payload: LoginIn, request: Request, response: Response, db: DB) -> AdminOut:
    settings = get_settings()
    ip = client_ip(request)
    if is_limited(db, "login", ip, settings.login_rate_limit, settings.login_rate_window_minutes):
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, "Too many attempts. Try later.")

    user = db.scalar(select(AdminUser).where(AdminUser.email == str(payload.email).lower()))
    if not verify_password(user.password_hash if user else None, payload.password):
        record_hit(db, "login", ip)
        db.commit()
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong email or password")
    assert user is not None

    token = new_session_token()
    expires = datetime.now(UTC) + timedelta(days=settings.session_days)
    db.add(AdminSession(token_hash=hash_token(token), user_id=user.id, expires_at=expires))
    db.execute(delete(AdminSession).where(AdminSession.expires_at < datetime.now(UTC)))
    db.commit()

    response.set_cookie(
        settings.session_cookie_name,
        token,
        max_age=settings.session_days * 86400,
        httponly=True,
        secure=settings.cookie_secure,
        samesite="lax",
        path="/",
    )
    return AdminOut(email=user.email)


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(request: Request, response: Response, db: DB) -> None:
    settings = get_settings()
    token = request.cookies.get(settings.session_cookie_name)
    if token:
        db.execute(delete(AdminSession).where(AdminSession.token_hash == hash_token(token)))
        db.commit()
    response.delete_cookie(settings.session_cookie_name, path="/")


@router.get("/me")
def me(admin: Admin) -> AdminOut:
    return AdminOut(email=admin.email)
