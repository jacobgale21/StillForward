from fastapi import APIRouter, Depends, HTTPException, Response, Cookie
from sqlalchemy.orm import Session
from schemas import UserCreate, UserRead, UserLogin
from db import get_db
from models.user_model import User
from app.services.auth_services import verify_password, new_session_token, hash_session_token, set_session_cookie, SESSION_DAYS, get_current_user, hash_password, clear_session_cookie
from datetime import datetime, timedelta
from models.session_model import Session

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register", response_model=UserRead)
def register(payload: UserCreate, response: Response, db: Session = Depends(get_db)):
    user = User(
        email=payload.email.lower(),
        password_hash=hash_password(payload.password),
        display_name=payload.display_name,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user

@router.post("/logout")
def logout(
    response: Response,
    db: Session = Depends(get_db),
    stillforward_session: str | None = Cookie(default=None),
):
    if stillforward_session:
        session = db.get(Session, hash_session_token(stillforward_session))
        if session is not None:
            db.delete(session)
            db.commit()
    clear_session_cookie(response)
    return {"message": "Logged out successfully"}

@router.post("/login", response_model=UserRead)
def login(payload: UserLogin, response: Response, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.lower()).first()
    if user is None or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = new_session_token()
    db.add(Session(
        id=hash_session_token(token),
        user_id=user.id,
        expires_at=datetime.utcnow() + timedelta(days=SESSION_DAYS),
    ))
    db.commit()
    set_session_cookie(response, token)
    return user

@router.get("/me", response_model=UserRead)
def me(user: User = Depends(get_current_user)):
    return user