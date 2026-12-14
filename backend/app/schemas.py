"""Request and response shapes, validated by Pydantic."""

from datetime import datetime
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, StringConstraints

Str = Annotated[str, StringConstraints(strip_whitespace=True)]


class ContactCreate(BaseModel):
    name: Annotated[Str, StringConstraints(min_length=2, max_length=100)]
    email: EmailStr
    message: Annotated[Str, StringConstraints(min_length=10, max_length=5000)]
    # Honeypot: a field hidden from people. Bots fill it; humans leave it empty.
    website: str = Field(default="", max_length=200)


class ContactAccepted(BaseModel):
    ok: bool = True


class MessageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    message: str
    is_read: bool
    email_sent: bool
    created_at: datetime


class MessageUpdate(BaseModel):
    is_read: bool


class LoginIn(BaseModel):
    email: EmailStr
    password: Annotated[str, StringConstraints(min_length=1, max_length=200)]


class AdminOut(BaseModel):
    email: str


class ProjectBase(BaseModel):
    slug: Annotated[Str, StringConstraints(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$", max_length=80)]
    title: Annotated[Str, StringConstraints(min_length=2, max_length=160)]
    kind: Annotated[Str, StringConstraints(min_length=2, max_length=80)]
    summary: Annotated[Str, StringConstraints(min_length=10, max_length=1000)]
    stack: list[Annotated[Str, StringConstraints(min_length=1, max_length=40)]] = Field(
        default_factory=list, max_length=20
    )
    team: Annotated[Str, StringConstraints(max_length=80)] | None = None
    highlights: list[Annotated[Str, StringConstraints(min_length=1, max_length=300)]] = Field(
        default_factory=list, max_length=12
    )
    preview: Literal["news", "shop"] = "news"
    image: Annotated[Str, StringConstraints(max_length=500)] | None = None
    sort_order: int = 0
    published: bool = True


class ProjectIn(ProjectBase):
    pass


class ProjectOut(ProjectBase):
    model_config = ConfigDict(from_attributes=True)

    id: int


class PhotoBase(BaseModel):
    src: Annotated[Str, StringConstraints(min_length=1, max_length=500)]
    alt: Annotated[Str, StringConstraints(min_length=3, max_length=300)]
    width: int = Field(gt=0, le=10000)
    height: int = Field(gt=0, le=10000)
    category: Annotated[Str, StringConstraints(min_length=1, max_length=60)]
    sort_order: int = 0
    published: bool = True


class PhotoIn(PhotoBase):
    pass


class PhotoOut(PhotoBase):
    model_config = ConfigDict(from_attributes=True)

    id: int
