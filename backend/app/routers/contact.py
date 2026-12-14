from fastapi import APIRouter, HTTPException, Request, status

from app.core.config import get_settings
from app.deps import DB, client_ip
from app.models import ContactMessage
from app.schemas import ContactAccepted, ContactCreate
from app.services.email import send_contact_notification
from app.services.rate_limit import is_limited, record_hit

router = APIRouter(tags=["contact"])


@router.post("/contact", status_code=status.HTTP_201_CREATED)
def create_message(payload: ContactCreate, request: Request, db: DB) -> ContactAccepted:
    # Honeypot filled in: pretend success so bots learn nothing, store nothing.
    if payload.website:
        return ContactAccepted()

    settings = get_settings()
    ip = client_ip(request)
    if is_limited(
        db, "contact", ip, settings.contact_rate_limit, settings.contact_rate_window_minutes
    ):
        raise HTTPException(
            status.HTTP_429_TOO_MANY_REQUESTS,
            "Too many messages from your network. Please try again later or email directly.",
        )

    msg = ContactMessage(name=payload.name, email=str(payload.email), message=payload.message)
    db.add(msg)
    record_hit(db, "contact", ip)
    db.commit()

    msg.email_sent = send_contact_notification(msg)
    db.commit()
    return ContactAccepted()
