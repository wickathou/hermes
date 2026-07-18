from fastapi import APIRouter, Depends
from app.dependencies import require_permission
from app.modules.events.service import EventService

router = APIRouter(prefix='/events', tags=['events'])


@router.get('/public')
async def get_public_events(
    service: EventService = Depends(),
):
    return await service.get_public_events()


@router.get('/{slug}')
async def get_event_by_slug(
    slug: str,
    service: EventService = Depends(),
):
    return await service.get_event_by_slug(slug)


@router.post(
    '/',
    dependencies=[Depends(require_permission('manage:event'))],
)
async def create_event(
    data: dict,
    service: EventService = Depends(),
):
    return await service.create_event(data)