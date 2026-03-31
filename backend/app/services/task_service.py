from sqlalchemy.orm import Session
from app.models.task import Task
from app.models.task_chunk import TaskChunk
from app.schemas.task import StructuredTaskPayload
from app.services.chunking_service import chunk_text
from app.services.embedding_service import EmbeddingService


class TaskService:
    @staticmethod
    def create_task(db: Session, organizer_id: int, raw_brief: str, structured: StructuredTaskPayload) -> Task:
        task = Task(
            organizer_id=organizer_id,
            raw_brief=raw_brief,
            title=structured.title,
            description=structured.description,
            date=structured.date,
            location=structured.location,
            required_skills=structured.required_skills,
            soft_skills=structured.soft_skills,
            volunteers_needed=structured.volunteers_needed,
            current_volunteers=0,
            embedding=EmbeddingService.embed_text(
                f"Title: {structured.title}\nDescription: {structured.description}\n"
                f"Required skills: {', '.join(structured.required_skills)}\n"
                f"Soft skills: {', '.join(structured.soft_skills)}"
            ),
        )
        db.add(task)
        db.commit()
        db.refresh(task)
        EmbeddingService.track_embedding(db, 'task', task.id)

        chunks = chunk_text(task.description)
        for index, content in enumerate(chunks):
            chunk = TaskChunk(
                task_id=task.id,
                chunk_index=index,
                content=content,
                embedding=EmbeddingService.embed_text(content),
            )
            db.add(chunk)
        db.commit()
        EmbeddingService.track_embedding(db, 'chunk', task.id)
        return task
