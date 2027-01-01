# backend/schemas.py
from datetime import datetime, date 

from pydantic import BaseModel, ConfigDict, Field


class DailySummary(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    calendar_date: date = Field(alias="calendarDate")
    steps: int | None = None
    distance_meters: float | None = Field(default=None, alias="distanceMeters")
    resting_heart_rate: int | None = Field(default=None, alias="restingHeartRate")
    avg_stress: float | None = Field(default=None, alias="avgStress")
    body_battery: int | None = Field(default=None, alias="bodyBattery")
    avg_respiration: float | None = Field(default=None, alias="avgRespiration")


class SleepSummary(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    calendar_date: date = Field(alias="calendarDate")
    sleep_seconds: int | None = Field(default=None, alias="sleepSeconds")
    deep_sleep_seconds: int | None = Field(default=None, alias="deepSleepSeconds")
    light_sleep_seconds: int | None = Field(default=None, alias="lightSleepSeconds")
    rem_sleep_seconds: int | None = Field(default=None, alias="remSleepSeconds")
    unmeasurable_sleep_seconds: int | None = Field(default=None, alias="unmeasurableSleepSeconds")
    awake_count: int | None = Field(default=None, alias="awakeCount")
    avg_sleep_stress: float | None = Field(default=None, alias="avgSleepStress")
    overall_sleep_quality: int | None = Field(default=None, alias="overallSleepQuality")

class HRVSummary(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    calendar_date: date = Field(alias="calendarDate")
    hrv_value: float | None = Field(default=None, alias="hrvValue")
    feedback: str | None = Field(default=None, alias="feedback")

class PersonalOverview(BaseModel):
    summary: list[DailySummary]
    sleep: list[SleepSummary]
    hrv: list[HRVSummary]

class UserCreate(BaseModel):
    email: str
    password: str
    display_name: str | None = None

class UserRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    email: str
    display_name: str | None
    email_verified: bool
    created_at: datetime

class UserLogin(BaseModel):
    email: str
    password: str

class SymptomCreate(BaseModel):
    symptom_date: date
    symptom: str
    severity: int
    daily_function: int
    note: str | None = None

class SymptomRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: str
    logged_on: date
    symptom: str
    severity: int
    daily_function: int
    note: str | None = None