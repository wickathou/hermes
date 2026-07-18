from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_session
from app.models.event import Event


class EventService:
    def __init__(self, session: AsyncSession = Depends(get_session)):
        self.session = session

    async def get_public_events(self) -> list[Event]:
        stmt = select(Event).where(Event.published.is_(True))
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_event_by_slug(self, slug: str) -> Event | None:
        stmt = select(Event).where(Event.slug == slug)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def create_event(self, data: dict) -> Event:
        event = Event(**data)
        self.session.add(event)
        await self.session.commit()
        await self.session.refresh(event)
        return event