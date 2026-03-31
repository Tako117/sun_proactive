from app.schemas.common import ORMBaseModel


class VolunteerCreate(ORMBaseModel):
    user_id: int
    bio: str
    skills: list[str]
    interests: list[str]
    experience: str


class VolunteerRead(VolunteerCreate):
    id: int


class VolunteerMatchRead(ORMBaseModel):
    volunteer_id: int
    volunteer_name: str
    score: float
    explanation: str
