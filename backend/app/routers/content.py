"""Public, read-only content for the website."""

from fastapi import APIRouter, HTTPException, status
from sqlalchemy import select

from app.deps import DB
from app.models import Photo, Project
from app.schemas import PhotoOut, ProjectOut

router = APIRouter(tags=["content"])


@router.get("/projects")
def list_projects(db: DB) -> list[ProjectOut]:
    rows = db.scalars(
        select(Project).where(Project.published).order_by(Project.sort_order, Project.id)
    )
    return [ProjectOut.model_validate(r) for r in rows]


@router.get("/projects/{slug}")
def get_project(slug: str, db: DB) -> ProjectOut:
    row = db.scalar(select(Project).where(Project.slug == slug, Project.published))
    if row is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Project not found")
    return ProjectOut.model_validate(row)


@router.get("/photos")
def list_photos(db: DB) -> list[PhotoOut]:
    rows = db.scalars(select(Photo).where(Photo.published).order_by(Photo.sort_order, Photo.id))
    return [PhotoOut.model_validate(r) for r in rows]
