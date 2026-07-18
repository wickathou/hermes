import math
from fastapi import Query


def pagination_params(
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=100),
) -> dict:
    return {'page': page, 'per_page': per_page, 'skip': (page - 1) * per_page}


def paginated_response(items: list, total: int, page: int, per_page: int) -> dict:
    return {
        'items': items,
        'total': total,
        'page': page,
        'per_page': per_page,
        'pages': math.ceil(total / per_page) if per_page > 0 else 0,
    }