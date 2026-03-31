import base64
from pydantic import BaseModel
from app.core.config import get_settings
from app.models.task import Task
from app.services.openai_client import client

settings = get_settings()


class VisionDecision(BaseModel):
    approved: bool
    explanation: str


class VisionService:
    @staticmethod
    def verify_image(task: Task, image_path: str) -> tuple[bool, str]:
        with open(image_path, 'rb') as f:
            image_bytes = f.read()
        image_b64 = base64.b64encode(image_bytes).decode('utf-8')

        prompt = f"""
You are verifying whether a volunteer-submitted image matches the task expectations.
Task title: {task.title}
Task description: {task.description}
Return strict JSON with approved and explanation.
Approve only when the image is reasonably aligned with the task context.
"""
        response = client.responses.parse(
            model=settings.openai_vision_model,
            input=[
                {
                    'role': 'user',
                    'content': [
                        {'type': 'input_text', 'text': prompt},
                        {'type': 'input_image', 'image_url': f'data:image/jpeg;base64,{image_b64}'},
                    ],
                }
            ],
            text_format=VisionDecision,
        )
        decision = response.output_parsed
        return decision.approved, decision.explanation
