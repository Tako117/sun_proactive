from typing import Any
from pydantic import BaseModel
from app.core.config import get_settings
from app.schemas.task import StructuredTaskPayload
from app.services.openai_client import client

settings = get_settings()


class FollowUpResponse(BaseModel):
    questions: list[str]
    completion_ready: bool


class InterviewerService:
    """
    AI interviewer that turns a loose organizer brief into a complete task definition.

    The model asks only the minimum missing questions instead of forcing the organizer into a rigid form.
    """

    SYSTEM_PROMPT = """
You are the Sun Proactive task interviewer.
Your goal is to convert a rough organizer brief into a complete structured task.
Rules:
1. Ask only missing follow-up questions.
2. Ask concise, high-signal questions.
3. Never invent facts.
4. If enough information exists, set completion_ready=true.
5. Output must follow the response schema exactly.
""".strip()

    STRUCTURE_PROMPT = """
Convert the organizer brief and answers into strict structured JSON.
Do not invent details. If a field is still unknown, infer only when the user explicitly implied it.
Normalize date to ISO datetime.
""".strip()

    @classmethod
    def generate_followups(cls, raw_brief: str, answers: dict[str, str]) -> FollowUpResponse:
        user_payload = {
            'raw_brief': raw_brief,
            'answers_so_far': answers,
            'required_fields': [
                'title', 'description', 'date', 'location',
                'required_skills', 'soft_skills', 'volunteers_needed'
            ],
        }
        response = client.responses.parse(
            model=settings.openai_chat_model,
            input=[
                {'role': 'system', 'content': cls.SYSTEM_PROMPT},
                {'role': 'user', 'content': str(user_payload)},
            ],
            text_format=FollowUpResponse,
        )
        return response.output_parsed

    @classmethod
    def build_structured_task(cls, raw_brief: str, answers: dict[str, str]) -> StructuredTaskPayload:
        payload: dict[str, Any] = {'raw_brief': raw_brief, 'answers': answers}
        response = client.responses.parse(
            model=settings.openai_chat_model,
            input=[
                {'role': 'system', 'content': cls.STRUCTURE_PROMPT},
                {'role': 'user', 'content': str(payload)},
            ],
            text_format=StructuredTaskPayload,
        )
        return response.output_parsed
