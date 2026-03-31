from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.match import Match
from app.models.task import Task
from app.models.user import User
from app.models.volunteer import Volunteer
from app.services.openai_client import client
from app.core.config import get_settings
from app.utils.math_utils import cosine_similarity

settings = get_settings()


class MatchingService:
    """
    Embeddings convert text into dense vectors.
    Cosine similarity measures how aligned two vectors are in semantic space.
    Higher similarity means the volunteer profile and task requirements are conceptually closer,
    even if they don't share exact keywords.
    """

    @staticmethod
    def rank_volunteers(db: Session, task_id: int, top_k: int = 5) -> list[Match]:
        task = db.get(Task, task_id)
        if not task or task.embedding is None:
            return []

        stmt = (
            select(Volunteer, User)
            .join(User, Volunteer.user_id == User.id)
            .order_by(Volunteer.embedding.cosine_distance(task.embedding))
            .limit(top_k)
        )
        results = db.execute(stmt).all()
        created_matches: list[Match] = []

        for volunteer, user in results:
            score = cosine_similarity(volunteer.embedding, task.embedding)
            explanation = MatchingService._generate_explanation(task, volunteer, user.full_name)
            match = db.query(Match).filter(Match.task_id == task_id, Match.volunteer_id == volunteer.id).first()
            if match:
                match.score = score
                match.explanation = explanation
            else:
                match = Match(task_id=task_id, volunteer_id=volunteer.id, score=score, explanation=explanation)
                db.add(match)
            created_matches.append(match)

        db.commit()
        return created_matches

    @staticmethod
    def _generate_explanation(task: Task, volunteer: Volunteer, volunteer_name: str) -> str:
        prompt = f"""
Explain why volunteer {volunteer_name} fits this task.
Task title: {task.title}
Task description: {task.description}
Required skills: {task.required_skills}
Soft skills: {task.soft_skills}
Volunteer skills: {volunteer.skills}
Volunteer interests: {volunteer.interests}
Volunteer experience: {volunteer.experience}
Give a short recruiter-style justification in 2 sentences max.
"""
        response = client.responses.create(
            model=settings.openai_chat_model,
            input=prompt,
        )
        return response.output_text.strip()
