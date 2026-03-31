from datetime import datetime, timedelta, timezone
from sqlalchemy.orm import Session
from app.core.config import get_settings
from app.db.session import SessionLocal
from app.models.task import Task
from app.services.matching_service import MatchingService
from app.tasks.celery_app import celery_app

settings = get_settings()


@celery_app.task(name='app.tasks.manager.run_manager_cycle')
def run_manager_cycle() -> list[dict]:
    """
    AI manager job:
    - finds tasks starting soon
    - checks if they are understaffed
    - computes best volunteer matches
    - simulates notification dispatch
    """
    db: Session = SessionLocal()
    try:
        now = datetime.now(timezone.utc)
        window_end = now + timedelta(hours=settings.manager_window_hours)
        tasks = (
            db.query(Task)
            .filter(Task.date >= now)
            .filter(Task.date <= window_end)
            .filter(Task.current_volunteers < Task.volunteers_needed)
            .all()
        )
        notifications: list[dict] = []
        for task in tasks:
            matches = MatchingService.rank_volunteers(db, task.id, top_k=settings.manager_top_k)
            for match in matches:
                notifications.append(
                    {
                        'task_id': task.id,
                        'volunteer_id': match.volunteer_id,
                        'score': round(match.score, 4),
                        'message': f'[SIMULATED] Notify volunteer {match.volunteer_id} about task {task.title}',
                    }
                )
        return notifications
    finally:
        db.close()
