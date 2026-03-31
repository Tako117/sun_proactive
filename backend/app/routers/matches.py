from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.match import MatchExplanationRequest, MatchRead
from app.services.matching_service import MatchingService

router = APIRouter(prefix='/matches', tags=['matches'])


@router.post('/tasks/{task_id}', response_model=list[MatchRead])
def generate_matches(task_id: int, payload: MatchExplanationRequest, db: Session = Depends(get_db)):
    matches = MatchingService.rank_volunteers(db, task_id=task_id, top_k=payload.top_k)
    return [MatchRead(volunteer_id=m.volunteer_id, score=m.score, explanation=m.explanation) for m in matches]
