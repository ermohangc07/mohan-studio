"""Admin-only endpoints. Every route requires a valid session cookie."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from app.deps import DB, current_admin
from app.models import ContactMessage, Photo, Project
from app.schemas import MessageOut, MessageUpdate, PhotoIn, PhotoOut, ProjectIn, ProjectOut

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(current_admin)])


def _get_or_404(db, model, item_id: int):
    item = db.get(model, item_id)
    if item is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Not found")
    return item


# Messages -----------------------------------------------------------------


@router.get("/messages")
def list_messages(db: DB) -> list[MessageOut]:
    rows = db.scalars(select(ContactMessage).order_by(ContactMessage.created_at.desc()).limit(500))
    return [MessageOut.model_validate(r) for r in rows]


@router.patch("/messages/{item_id}")
def update_message(item_id: int, payload: MessageUpdate, db: DB) -> MessageOut:
    msg = _get_or_404(db, ContactMessage, item_id)
    msg.is_read = payload.is_read
    db.commit()
    return MessageOut.model_validate(msg)


@router.delete("/messages/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_message(item_id: int, db: DB) -> None:
    db.delete(_get_or_404(db, ContactMessage, item_id))
    db.commit()


# Projects -----------------------------------------------------------------


@router.get("/projects")
def admin_projects(db: DB) -> list[ProjectOut]:
    rows = db.scalars(select(Project).order_by(Project.sort_order, Project.id))
    return [ProjectOut.model_validate(r) for r in rows]


@router.post("/projects", status_code=status.HTTP_201_CREATED)
def create_project(payload: ProjectIn, db: DB) -> ProjectOut:
    project = Project(**payload.model_dump())
    db.add(project)
    _commit_unique(db, "A project with this slug already exists")
    return ProjectOut.model_validate(project)


@router.put("/projects/{item_id}")
def update_project(item_id: int, payload: ProjectIn, db: DB) -> ProjectOut:
    project = _get_or_404(db, Project, item_id)
    for key, value in payload.model_dump().items():
        setattr(project, key, value)
    _commit_unique(db, "A project with this slug already exists")
    return ProjectOut.model_validate(project)


@router.delete("/projects/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(item_id: int, db: DB) -> None:
    db.delete(_get_or_404(db, Project, item_id))
    db.commit()


# Photos -------------------------------------------------------------------


@router.get("/photos")
def admin_photos(db: DB) -> list[PhotoOut]:
    rows = db.scalars(select(Photo).order_by(Photo.sort_order, Photo.id))
    return [PhotoOut.model_validate(r) for r in rows]


@router.post("/photos", status_code=status.HTTP_201_CREATED)
def create_photo(payload: PhotoIn, db: DB) -> PhotoOut:
    photo = Photo(**payload.model_dump())
    db.add(photo)
    db.commit()
    return PhotoOut.model_validate(photo)


@router.put("/photos/{item_id}")
def update_photo(item_id: int, payload: PhotoIn, db: DB) -> PhotoOut:
    photo = _get_or_404(db, Photo, item_id)
    for key, value in payload.model_dump().items():
        setattr(photo, key, value)
    db.commit()
    return PhotoOut.model_validate(photo)


@router.delete("/photos/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_photo(item_id: int, db: DB) -> None:
    db.delete(_get_or_404(db, Photo, item_id))
    db.commit()


def _commit_unique(db, message: str) -> None:
    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, message) from exc
