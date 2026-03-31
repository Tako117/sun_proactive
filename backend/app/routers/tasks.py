from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.task import Task
from app.schemas.task import (
    FollowUpQuestionsResponse,
    InterviewStartRequest,
    InterviewTurnRequest,
    StructuredTaskPayload,
    TaskCreateRequest,
    TaskRead,
)
from app.services.interviewer_service import InterviewerService
from app.services.task_service import TaskService

router = APIRouter(prefix='/tasks', tags=['tasks'])


@router.post('/interview/questions', response_model=FollowUpQuestionsResponse)
def generate_questions(payload: InterviewTurnRequest):
    result = InterviewerService.generate_followups(payload.raw_brief, payload.answers)
    return FollowUpQuestionsResponse(**result.model_dump())


@router.post('/interview/preview', response_model=StructuredTaskPayload)
def preview_structured_task(payload: InterviewTurnRequest):
    return InterviewerService.build_structured_task(payload.raw_brief, payload.answers)


@router.post('', response_model=TaskRead)
def create_task(payload: TaskCreateRequest, db: Session = Depends(get_db)):
    structured = InterviewerService.build_structured_task(payload.raw_brief, payload.answers)
    return TaskService.create_task(db, payload.organizer_id, payload.raw_brief, structured)


@router.get('/{task_id}', response_model=TaskRead)
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail='Task not found')
    return task
