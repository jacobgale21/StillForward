# backend/app/routers/personal_router.py
from fastapi import APIRouter, Query

from app.ingestion.personal_data import get_sleep, get_steps, get_summary, get_hrv
from schemas import PersonalOverview

router = APIRouter(prefix="/api/personal", tags=["personal"])

@router.get("/sleep")
def read_sleep(
    start_date: str = Query(..., examples=["2026-12-24"]),
    end_date: str = Query(..., examples=["2026-12-25"]),
):
    return get_sleep(start_date, end_date)

@router.get("/steps")
def read_steps(
    start_date: str = Query(..., examples=["2026-12-24"]),
    end_date: str = Query(..., examples=["2026-12-25"]),
):
    return get_steps(start_date, end_date)

@router.get("/summary", response_model=PersonalOverview)
def read_summary(
    start_date: str = Query(..., examples=["2026-12-24"]),
    end_date: str = Query(..., examples=["2026-12-25"]),
) -> PersonalOverview:
    return PersonalOverview(
        summary=get_summary(start_date, end_date),
        sleep=get_sleep(start_date, end_date),
        hrv=get_hrv(start_date, end_date),
    )