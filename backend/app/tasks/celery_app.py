from celery import Celery
from app.core.config import get_settings

settings = get_settings()
celery_app = Celery('sun_proactive', broker=settings.redis_url, backend=settings.redis_url)
celery_app.conf.beat_schedule = {
    'run-ai-manager-every-15-minutes': {
        'task': 'app.tasks.manager.run_manager_cycle',
        'schedule': 900.0,
    }
}
celery_app.conf.timezone = 'UTC'
