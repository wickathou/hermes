from fastapi import Request
from fastapi.responses import JSONResponse
from app.errors.exceptions import (
    AppError,
    NotFoundError,
    ForbiddenError,
    UnauthorizedError,
    ValidationError,
    AlreadyExistsError,
)


async def global_error_handler(request: Request, exc: Exception) -> JSONResponse:
    if isinstance(exc, AppError):
        return JSONResponse(
            status_code=exc.status,
            content={
                'message': exc.message,
                'status': exc.status,
                **({'errors': exc.errors} if isinstance(exc, ValidationError) else {}),
            },
        )

    return JSONResponse(
        status_code=500,
        content={'message': 'Internal server error', 'status': 500},
    )


def register_error_handlers(app):
    """Register custom exception handlers on a FastAPI app."""
    app.add_exception_handler(NotFoundError, global_error_handler)
    app.add_exception_handler(ForbiddenError, global_error_handler)
    app.add_exception_handler(UnauthorizedError, global_error_handler)
    app.add_exception_handler(ValidationError, global_error_handler)
    app.add_exception_handler(AlreadyExistsError, global_error_handler)
    app.add_exception_handler(AppError, global_error_handler)

    return app