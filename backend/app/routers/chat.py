from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.chat import RagChatRequest, RagChatResponse
from app.services.rag_service import RagService

router = APIRouter(prefix='/tasks/{task_id}/chat', tags=['rag'])


@router.post('', response_model=RagChatResponse)
def ask_about_task(task_id: int, payload: RagChatRequest, db: Session = Depends(get_db)):
    answer, chunks = RagService.answer_question(db, task_id, payload.question)
    return RagChatResponse(answer=answer, retrieved_chunks=chunks)
