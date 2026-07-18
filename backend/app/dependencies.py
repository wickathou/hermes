from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    """Verify JWT from Auth0 and return user claims."""
    token = credentials.credentials
    # TODO: verify token via python-jose + Auth0 JWKS endpoint
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail='Invalid or missing token',
        )
    # Placeholder: return minimal claims
    return {'sub': token, 'roles': [], 'permissions': []}


async def require_permission(permission: str):
    """Dependency factory: require a specific permission."""

    async def _check(user: dict = Depends(get_current_user)) -> dict:
        perms = user.get('permissions', [])
        if 'SuperAdmin' not in user.get('roles', []) and permission not in perms:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f'Missing permission: {permission}',
            )
        return user

    return _check


async def require_role(role: str):
    """Dependency factory: require a specific role."""

    async def _check(user: dict = Depends(get_current_user)) -> dict:
        roles = user.get('roles', [])
        if 'SuperAdmin' not in roles and role not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f'Missing role: {role}',
            )
        return user

    return _check