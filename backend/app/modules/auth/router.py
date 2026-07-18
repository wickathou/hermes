from fastapi import APIRouter, Depends
from app.dependencies import get_current_user

router = APIRouter(prefix='/auth', tags=['auth'])


@router.get('/me')
async def get_current_user_info(user: dict = Depends(get_current_user)):
    return user


@router.post('/login')
async def login():
    """Initiates Auth0 login flow (frontend handles OAuth redirect)."""
    return {'message': 'Redirect to Auth0'}


@router.post('/logout')
async def logout():
    return {'message': 'Logged out'}