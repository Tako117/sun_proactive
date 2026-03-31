from pydantic import BaseModel


class MatchExplanationRequest(BaseModel):
    task_id: int
    top_k: int = 5


class MatchRead(BaseModel):
    volunteer_id: int
    score: float
    explanation: str
