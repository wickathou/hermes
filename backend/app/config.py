from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Auth0
    auth0_domain: str = ''
    auth0_client_id: str = ''
    auth0_client_secret: str = ''
    auth0_audience: str = ''

    # Database
    database_url: str = 'postgresql+asyncpg://hermes_user:hermes_pass@localhost:5432/hermes_db'

    # Redis
    redis_url: str = 'redis://localhost:6379/0'

    # App
    debug: bool = False
    frontend_url: str = 'http://localhost:5173'
    port: int = 8000

    model_config = {'env_file': '.env', 'extra': 'ignore'}


settings = Settings()