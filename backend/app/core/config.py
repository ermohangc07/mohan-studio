"""Settings read from environment variables (never hard-code secrets).

Locally they come from backend/.env (git-ignored); on Vercel they are set in
Project Settings -> Environment Variables. See backend/.env.example.
"""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # postgresql+psycopg://user:pass@host/db?sslmode=require (Neon gives this).
    database_url: str = "sqlite:///./dev.db"

    # Email notifications through Resend. Empty key = log instead of sending.
    resend_api_key: str = ""
    contact_to_email: str = "gcmohan405@gmail.com"
    contact_from_email: str = "Mohan Studio <onboarding@resend.dev>"

    # Admin sessions.
    session_cookie_name: str = "ms_session"
    session_days: int = 7
    cookie_secure: bool = True

    # Secret salt for hashing client IPs before storing them. Set a long
    # random value in production (python -c "import secrets;print(secrets.token_hex(32))").
    ip_hash_salt: str = "dev-only-salt"

    # Contact form rate limit: at most N messages per IP per window.
    contact_rate_limit: int = 5
    contact_rate_window_minutes: int = 60

    # Login rate limit: at most N failed attempts per IP per window.
    login_rate_limit: int = 10
    login_rate_window_minutes: int = 15


@lru_cache
def get_settings() -> Settings:
    return Settings()
