from pydantic import BaseModel


class ImageVerificationResponse(BaseModel):
    approved: bool
    explanation: str
