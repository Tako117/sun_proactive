from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.volunteer import VolunteerCreate, VolunteerRead
from app.services.volunteer_service import VolunteerService

router = APIRouter(prefix='/volunteers', tags=['volunteers'])


@router.post('', response_model=VolunteerRead)
def create_or_update_volunteer(payload: VolunteerCreate, db: Session = Depends(get_db)):
    return VolunteerService.create_or_update_profile(db, payload)
