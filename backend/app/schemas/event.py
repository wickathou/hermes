from datetime import datetime
from app.schemas import BaseSchema


class EventCreate(BaseSchema):
    name: str
    slug: str
    description: str | None = None
    start_date: datetime | None = None
    end_date: datetime | None = None
    location: str | None = None
    event_type: str = 'in_person'


class EventUpdate(BaseSchema):
    name: str | None = None
    description: str | None = None
    published: bool | None = None
    approved: bool | None = None
    start_date: datetime | None = None
    end_date: datetime | None = None
    location: str | None = None
    event_type: str | None = None


class EventRead(BaseSchema):
    id: str
    name: str
    slug: str
    description: str | None = None
    published: bool = False
    approved: bool = False
    start_date: datetime | None = None
    end_date: datetime | None = None
    location: str | None = None
    event_type: str = 'in_person'
    created_at: datetime | None = None