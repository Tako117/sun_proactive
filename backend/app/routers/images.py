from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.task import Task
from app.schemas.image import ImageVerificationResponse
from app.services.file_service import FileService
from app.services.vision_service import VisionService

router = APIRouter(prefix='/tasks/{task_id}/images', tags=['image-verification'])


@router.post('/verify', response_model=ImageVerificationResponse)
async def verify_task_image(task_id: int, file: UploadFile = File(...), db: Session = Depends(get_db)):
    task = db.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail='Task not found')
    file_path = await FileService.save_upload(file)
    approved, explanation = VisionService.verify_image(task, file_path)
    return ImageVerificationResponse(approved=approved, explanation=explanation)
