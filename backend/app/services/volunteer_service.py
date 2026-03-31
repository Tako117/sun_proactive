from sqlalchemy.orm import Session
from app.models.volunteer import Volunteer
from app.schemas.volunteer import VolunteerCreate
from app.services.embedding_service import EmbeddingService


class VolunteerService:
    @staticmethod
    def create_or_update_profile(db: Session, payload: VolunteerCreate) -> Volunteer:
        volunteer = db.query(Volunteer).filter(Volunteer.user_id == payload.user_id).first()
        embedding_text = (
            f"Bio: {payload.bio}\n"
            f"Skills: {', '.join(payload.skills)}\n"
            f"Interests: {', '.join(payload.interests)}\n"
            f"Experience: {payload.experience}"
        )
        vector = EmbeddingService.embed_text(embedding_text)

        if volunteer:
            volunteer.bio = payload.bio
            volunteer.skills = payload.skills
            volunteer.interests = payload.interests
            volunteer.experience = payload.experience
            volunteer.embedding = vector
        else:
            volunteer = Volunteer(**payload.model_dump(), embedding=vector)
            db.add(volunteer)
        db.commit()
        db.refresh(volunteer)
        EmbeddingService.track_embedding(db, 'volunteer', volunteer.id)
        return volunteer
