import os
import uuid
from fastapi import UploadFile
from app.core.config import get_settings

settings = get_settings()


class FileService:
    @staticmethod
    async def save_upload(upload: UploadFile) -> str:
        os.makedirs(settings.upload_dir, exist_ok=True)
        ext = os.path.splitext(upload.filename or '')[1]
        filename = f'{uuid.uuid4()}{ext}'
        path = os.path.join(settings.upload_dir, filename)
        with open(path, 'wb') as f:
            while chunk := await upload.read(1024 * 1024):
                f.write(chunk)
        return path
