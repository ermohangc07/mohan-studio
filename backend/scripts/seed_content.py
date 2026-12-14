"""Copy the two resume projects into an empty database (safe to re-run)."""

from sqlalchemy import select

from app.db import SessionLocal
from app.models import Project

PROJECTS = [
    {
        "slug": "ai-news-anchoring-system",
        "title": "AI-Based News Anchoring System",
        "kind": "Final Year Project",
        "summary": "A Django platform that manages news content through REST APIs and uses "
        "machine learning models to process news automatically.",
        "stack": ["Python", "Django", "REST APIs", "Machine Learning"],
        "team": "Team of 4",
        "preview": "news",
        "sort_order": 1,
        "highlights": [
            "Led backend and frontend development.",
            "Built a Django architecture with REST APIs for content management.",
            "Integrated machine learning models for automated news processing.",
            "Wrote the technical documentation submitted to IOE.",
        ],
    },
    {
        "slug": "e-commerce-web-application",
        "title": "E-Commerce Web Application",
        "kind": "Minor Project",
        "summary": "A full-stack online store with accounts, a product catalogue, a shopping "
        "cart and order tracking for the admin.",
        "stack": ["Python", "Django", "Bootstrap"],
        "preview": "shop",
        "sort_order": 2,
        "highlights": [
            "User authentication: sign up, log in and log out.",
            "Product catalogue with full create, read, update and delete (CRUD).",
            "Shopping cart.",
            "Admin order tracking.",
        ],
    },
]


def main() -> None:
    with SessionLocal() as db:
        added = 0
        for data in PROJECTS:
            if db.scalar(select(Project).where(Project.slug == data["slug"])) is None:
                db.add(Project(**data))
                added += 1
        db.commit()
    print(f"Seeded {added} project(s).")


if __name__ == "__main__":
    main()
