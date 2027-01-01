from datetime import date

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.services.auth_services import get_current_user
from app.services.symptom_services import create_symptom, get_symptom, get_symptoms
from db import get_db
from models.user_model import User
from schemas import SymptomCreate, SymptomRead

router = APIRouter(prefix="/api/symptoms", tags=["symptoms"])

@router.post("/create", response_model=SymptomRead)
def create_symptom_route(
    payload: SymptomCreate,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return create_symptom(payload, db, user)

@router.get("/get", response_model=list[SymptomRead])
def get_symptoms_route(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return get_symptoms(db, user)

@router.get("/get_by_date", response_model=list[SymptomRead])
def get_symptom_by_date_route(
    logged_on: date,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return get_symptom(logged_on, db, user)