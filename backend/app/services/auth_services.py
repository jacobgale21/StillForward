import hashlib
import secrets
from pwdlib import PasswordHash
from fastapi import Response
from fastapi import Cookie, Depends, HTTPException
from db import get_db
from models.user_model import User
from models.session_model import Session
from datetime import datetime

password_hash = PasswordHash.recommended()

def hash_password(password: str) -> str:
    return password_hash.hash(password)

def verify_password(password: str, hashed: str) -> bool:
    return password_hash.verify(password, hashed)

def new_session_token() -> str:
    return secrets.token_urlsafe(32)

def hash_session_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


COOKIE_NAME = "stillforward_session"
SESSION_DAYS = 14

def set_session_cookie(response: Response, token: str) -> None:
    response.set_cookie(
        key=COOKIE_NAME,
        value=token,
        httponly=True,
        secure=False,  # True in production over HTTPS
        samesite="lax",
        max_age=SESSION_DAYS * 24 * 60 * 60,
        path="/",
    )

def clear_session_cookie(response: Response) -> None:
    response.delete_cookie(key=COOKIE_NAME, path="/")

def get_current_user(
    db: Session = Depends(get_db),
    stillforward_session: str | None = Cookie(default=None),
) -> User:
    if not stillforward_session:
        raise HTTPException(status_code=401, detail="Not authenticated")

    session = db.get(Session, hash_session_token(stillforward_session))
    if session is None or session.expires_at < datetime.utcnow():
        raise HTTPException(status_code=401, detail="Not authenticated")

    user = db.get(User, session.user_id)
    if user is None or not user.is_active:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user