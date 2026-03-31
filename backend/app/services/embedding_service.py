from sqlalchemy.orm import Session
from app.core.config import get_settings
from app.models.embedding_record import EmbeddingRecord
from app.services.openai_client import client

settings = get_settings()


class EmbeddingService:
    @staticmethod
    def embed_text(text: str) -> list[float]:
        response = client.embeddings.create(
            model=settings.openai_embedding_model,
            input=text,
        )
        return response.data[0].embedding

    @staticmethod
    def track_embedding(db: Session, owner_type: str, owner_id: int) -> None:
        db.add(
            EmbeddingRecord(
                owner_type=owner_type,
                owner_id=owner_id,
                model_name=settings.openai_embedding_model,
            )
        )
        db.commit()
