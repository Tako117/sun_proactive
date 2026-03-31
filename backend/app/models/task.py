from datetime import datetime
from pgvector.sqlalchemy import Vector
from sqlalchemy import ForeignKey, DateTime, String, Text
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.base import Base


class Task(Base):
    __tablename__ = 'tasks'

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    organizer_id: Mapped[int] = mapped_column(ForeignKey('users.id', ondelete='CASCADE'), index=True)
    title: Mapped[str] = mapped_column(String(255), index=True)
    description: Mapped[str] = mapped_column(Text)
    date: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)
    location: Mapped[str] = mapped_column(String(255))
    required_skills: Mapped[list[str]] = mapped_column(ARRAY(Text), default=list)
    soft_skills: Mapped[list[str]] = mapped_column(ARRAY(Text), default=list)
    volunteers_needed: Mapped[int]
    current_volunteers: Mapped[int] = mapped_column(default=0)
    raw_brief: Mapped[str] = mapped_column(Text)
    embedding: Mapped[list[float] | None] = mapped_column(Vector(3072), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=datetime.utcnow)

    organizer = relationship('User', back_populates='organized_tasks')
    chunks = relationship('TaskChunk', back_populates='task', cascade='all, delete-orphan')
    matches = relationship('Match', back_populates='task', cascade='all, delete-orphan')
