from datetime import datetime
from pydantic import BaseModel, Field
from app.schemas.common import ORMBaseModel


class InterviewStartRequest(BaseModel):
    organizer_id: int
    raw_brief: str = Field(min_length=10)


class InterviewTurnRequest(BaseModel):
    raw_brief: str
    answers: dict[str, str] = Field(default_factory=dict)


class FollowUpQuestionsResponse(BaseModel):
    questions: list[str]
    completion_ready: bool


class StructuredTaskPayload(BaseModel):
    title: str
    description: str
    date: datetime
    location: str
    required_skills: list[str]
    soft_skills: list[str]
    volunteers_needed: int


class TaskCreateRequest(BaseModel):
    organizer_id: int
    raw_brief: str
    answers: dict[str, str] = Field(default_factory=dict)


class TaskRead(ORMBaseModel):
    id: int
    organizer_id: int
    title: str
    description: str
    date: datetime
    location: str
    required_skills: list[str]
    soft_skills: list[str]
    volunteers_needed: int
    current_volunteers: int
    raw_brief: str
