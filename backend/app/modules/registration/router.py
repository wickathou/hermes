from fastapi import APIRouter, Depends
from app.dependencies import require_permission

router = APIRouter(prefix='/registrations', tags=['registrations'])


@router.get('/{event_id}', dependencies=[Depends(require_permission('manage:event'))])
async def list_registrations(event_id: str):
    return {'event_id': event_id, 'registrations': []}