from fastapi import FastAPI
from app.core.config import get_settings
from app.core.logging import setup_logging
from app.db.init_db import init_db
from app.routers import users, volunteers, tasks, chat, matches, images, health

settings = get_settings()
setup_logging()
app = FastAPI(title=settings.app_name, debug=settings.app_debug)

app.include_router(health.router)
app.include_router(users.router, prefix=settings.api_v1_prefix)
app.include_router(volunteers.router, prefix=settings.api_v1_prefix)
app.include_router(tasks.router, prefix=settings.api_v1_prefix)
app.include_router(chat.router, prefix=settings.api_v1_prefix)
app.include_router(matches.router, prefix=settings.api_v1_prefix)
app.include_router(images.router, prefix=settings.api_v1_prefix)


@app.on_event('startup')
def on_startup() -> None:
    init_db()
