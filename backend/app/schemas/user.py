from datetime import datetime
from app.schemas import BaseSchema


class UserRead(BaseSchema):
    id: str
    email: str
    name: str
    picture: str | None = None
    roles: list[str] = []
    is_active: bool = True
    created_at: datetime | None = None


class UserUpdate(BaseSchema):
    name: str | None = None
    picture: str | None = None