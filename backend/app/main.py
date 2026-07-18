from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine
from app.errors.handlers import register_error_handlers
from app.services.redis import close_redis
from app.utils.logger import setup_logging

from app.modules.auth.router import router as auth_router
from app.modules.events.router import router as events_router
from app.modules.admin.router import router as admin_router
from app.modules.registration.router import router as registration_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    setup_logging(debug=settings.debug)
    # Startup: verify DB connection
    async with engine.begin() as conn:
        await conn.run_sync(lambda _: None)
    yield
    # Shutdown
    await engine.dispose()
    await close_redis()


app = FastAPI(
    title='Hermes API',
    version='0.1.0',
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

register_error_handlers(app)

# Register routers
app.include_router(auth_router, prefix='/api')
app.include_router(events_router, prefix='/api')
app.include_router(admin_router, prefix='/api')
app.include_router(registration_router, prefix='/api')


@app.get('/api')
async def root():
    return {'message': 'Hermes API', 'version': '0.1.0'}