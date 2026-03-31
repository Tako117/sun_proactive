from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.task_chunk import TaskChunk
from app.services.embedding_service import EmbeddingService
from app.services.openai_client import client
from app.core.config import get_settings

settings = get_settings()


class RagService:
    @staticmethod
    def answer_question(db: Session, task_id: int, question: str) -> tuple[str, list[str]]:
        question_embedding = EmbeddingService.embed_text(question)

        stmt = (
            select(TaskChunk)
            .where(TaskChunk.task_id == task_id)
            .order_by(TaskChunk.embedding.cosine_distance(question_embedding))
            .limit(3)
        )
        chunks = db.execute(stmt).scalars().all()
        chunk_texts = [chunk.content for chunk in chunks]

        system_prompt = """
You are a task consultant.
Answer ONLY from the retrieved task chunks.
If the answer is not explicitly present, say exactly: The organizer did not specify this.
Do not use prior knowledge.
""".strip()

        response = client.responses.create(
            model=settings.openai_chat_model,
            input=[
                {'role': 'system', 'content': system_prompt},
                {
                    'role': 'user',
                    'content': f'Question: {question}\n\nRetrieved chunks:\n' + '\n\n'.join(chunk_texts),
                },
            ],
        )
        return response.output_text.strip(), chunk_texts
