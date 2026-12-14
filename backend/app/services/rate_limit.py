"""Database-backed rate limiting that survives serverless cold starts."""

from datetime import UTC, datetime, timedelta

from sqlalchemy import delete, func, select
from sqlalchemy.orm import Session

from app.core.security import hash_ip
from app.models import RateLimitHit


def is_limited(db: Session, bucket: str, ip: str, limit: int, window_minutes: int) -> bool:
    since = datetime.now(UTC) - timedelta(minutes=window_minutes)
    count = db.scalar(
        select(func.count())
        .select_from(RateLimitHit)
        .where(
            RateLimitHit.bucket == bucket,
            RateLimitHit.ip_hash == hash_ip(ip),
            RateLimitHit.created_at >= since,
        )
    )
    return (count or 0) >= limit


def record_hit(db: Session, bucket: str, ip: str) -> None:
    db.add(RateLimitHit(bucket=bucket, ip_hash=hash_ip(ip)))
    # Housekeeping: drop hits older than a day so the table stays small.
    db.execute(
        delete(RateLimitHit).where(RateLimitHit.created_at < datetime.now(UTC) - timedelta(days=1))
    )
