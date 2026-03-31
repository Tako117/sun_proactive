from app.schemas.common import ORMBaseModel


class UserCreate(ORMBaseModel):
    email: str
    full_name: str
    role: str


class UserRead(UserCreate):
    id: int
