from schemas import SymptomCreate
from db import get_db
from sqlalchemy.orm import Session
from fastapi import Depends
from models.symptoms_model import Symptom
from models.user_model import User
from datetime import date
# service
def create_symptom(payload: SymptomCreate, db: Session, user: User) -> Symptom:
    row = Symptom(
        user_id=user.id,
        logged_on=payload.symptom_date,
        symptom=payload.symptom,
        severity=payload.severity,
        daily_function=payload.daily_function,
        note=payload.note,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return row

def get_symptoms(db: Session, user: User) -> list[Symptom]:
    return (
        db.query(Symptom)
        .filter(Symptom.user_id == user.id)
        .order_by(Symptom.logged_on.desc(), Symptom.created_at.desc())
        .all()
    )

def get_symptom(logged_on: date, db: Session, user: User) -> Symptom:
    return db.query(Symptom).filter(Symptom.user_id == user.id, Symptom.logged_on == logged_on).all()

def update_symptom(symptom_id: str, payload: SymptomCreate, db: Session, user: User) -> Symptom:
    row = db.get(Symptom, symptom_id)
    if row is None:
        raise HTTPException(status_code=404, detail="Symptom not found")
    if row.user_id != user.id:
        raise HTTPException(status_code=403, detail="Forbidden")

    row.logged_on = payload.symptom_date
    row.symptom = payload.symptom
    row.severity = payload.severity
    row.daily_function = payload.daily_function
    row.note = payload.note
    db.commit()
    db.refresh(row)
    return row