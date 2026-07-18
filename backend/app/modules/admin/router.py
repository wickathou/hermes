from fastapi import APIRouter, Depends
from app.dependencies import require_role

router = APIRouter(prefix='/admin', tags=['admin'])


@router.get('/health', dependencies=[Depends(require_role('SuperAdmin'))])
async def admin_health():
    return {'status': 'ok'}