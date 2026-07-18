class AppError(Exception):
    status: int = 500
    message: str = 'Unexpected error'


class NotFoundError(AppError):
    status: int = 404

    def __init__(self, message: str = 'Not found'):
        self.message = message


class ForbiddenError(AppError):
    status: int = 403

    def __init__(self, message: str = 'Forbidden'):
        self.message = message


class UnauthorizedError(AppError):
    status: int = 401

    def __init__(self, message: str = 'Unauthorized'):
        self.message = message


class ValidationError(AppError):
    status: int = 400

    def __init__(self, message: str = 'Validation error', errors: list | None = None):
        self.message = message
        self.errors = errors or []


class AlreadyExistsError(AppError):
    status: int = 409

    def __init__(self, message: str = 'Already exists'):
        self.message = message