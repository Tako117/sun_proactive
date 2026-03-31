from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', env_file_encoding='utf-8', extra='ignore')

    app_name: str = Field(default='Sun Proactive API', alias='APP_NAME')
    app_env: str = Field(default='development', alias='APP_ENV')
    app_debug: bool = Field(default=True, alias='APP_DEBUG')
    api_v1_prefix: str = Field(default='/api/v1', alias='API_V1_PREFIX')
    host: str = Field(default='0.0.0.0', alias='HOST')
    port: int = Field(default=8000, alias='PORT')

    database_url: str = Field(alias='DATABASE_URL')
    redis_url: str = Field(alias='REDIS_URL')

    openai_api_key: str = Field(alias='OPENAI_API_KEY')
    openai_chat_model: str = Field(default='gpt-4o-2024-08-06', alias='OPENAI_CHAT_MODEL')
    openai_embedding_model: str = Field(default='text-embedding-3-large', alias='OPENAI_EMBEDDING_MODEL')
    openai_vision_model: str = Field(default='gpt-4o-2024-08-06', alias='OPENAI_VISION_MODEL')

    file_storage: str = Field(default='local', alias='FILE_STORAGE')
    upload_dir: str = Field(default='storage/uploads', alias='UPLOAD_DIR')
    s3_endpoint_url: str | None = Field(default=None, alias='S3_ENDPOINT_URL')
    s3_bucket: str | None = Field(default=None, alias='S3_BUCKET')
    s3_access_key: str | None = Field(default=None, alias='S3_ACCESS_KEY')
    s3_secret_key: str | None = Field(default=None, alias='S3_SECRET_KEY')
    s3_region: str | None = Field(default=None, alias='S3_REGION')

    manager_window_hours: int = Field(default=24, alias='MANAGER_WINDOW_HOURS')
    manager_top_k: int = Field(default=10, alias='MANAGER_TOP_K')


@lru_cache
def get_settings() -> Settings:
    return Settings()
