# backend/app/schemas.py
from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class DailyRecordCreate(BaseModel):
    record_date: date
    headache_severity: int | None = Field(default=None, ge=0, le=10)
    condition: str | None = None
    notes: str | None = None
    steps: int | None = None
    sleep_seconds: int | None = None
    resting_heart_rate: int | None = None
    avg_stress: float | None = None


class DailyRecordRead(DailyRecordCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime