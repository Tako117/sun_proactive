from datetime import datetime
from sqlalchemy import ForeignKey, DateTime, Float, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Match(Base):
    __tablename__ = 'matches'
    __table_args__ = (UniqueConstraint('task_id', 'volunteer_id', name='uq_task_volunteer_match'),)

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    task_id: Mapped[int] = mapped_column(ForeignKey('tasks.id', ondelete='CASCADE'), index=True)
    volunteer_id: Mapped[int] = mapped_column(ForeignKey('volunteers.id', ondelete='CASCADE'), index=True)
    score: Mapped[float] = mapped_column(Float, index=True)
    explanation: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    task = relationship('Task', back_populates='matches')
    volunteer = relationship('Volunteer', back_populates='matches')
