"""Send contact notifications through the Resend HTTP API."""

import html
import logging

import httpx

from app.core.config import get_settings
from app.models import ContactMessage

log = logging.getLogger(__name__)

RESEND_URL = "https://api.resend.com/emails"


def send_contact_notification(msg: ContactMessage) -> bool:
    """Email the message to Mohan. Returns True if Resend accepted it.

    Failure never loses the message: it is already saved in the database
    and visible in the admin panel.
    """
    settings = get_settings()
    if not settings.resend_api_key:
        log.warning("RESEND_API_KEY not set; skipping email for message %s", msg.id)
        return False

    body = (
        f"<p><strong>From:</strong> {html.escape(msg.name)} "
        f"&lt;{html.escape(msg.email)}&gt;</p>"
        f"<p style='white-space:pre-wrap'>{html.escape(msg.message)}</p>"
    )
    try:
        response = httpx.post(
            RESEND_URL,
            headers={"Authorization": f"Bearer {settings.resend_api_key}"},
            json={
                "from": settings.contact_from_email,
                "to": [settings.contact_to_email],
                "reply_to": msg.email,
                "subject": f"New message from {msg.name} via mohangc.com.np",
                "html": body,
            },
            timeout=10,
        )
    except httpx.HTTPError:
        log.exception("Resend request failed for message %s", msg.id)
        return False
    if response.status_code >= 400:
        log.error("Resend rejected message %s: %s", msg.id, response.text[:300])
        return False
    return True
