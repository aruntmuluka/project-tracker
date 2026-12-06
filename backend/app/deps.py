
from fastapi import FastAPI, Query, Path, Depends, HTTPException, status
from enum import StrEnum
from pydantic import BaseModel, Field
from typing import Annotated
from sqlmodel import Session, select
from db import init_db, get_session
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from models.user import UserCreate, User, UserPublic
from models.team import TeamCreate, Team, TeamPublic
from util.security import hash_password, verify_password, create_access_token, decode_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

SessionDep = Annotated[Session, Depends(get_session)]

def get_current_user(token: Annotated[str, Depends(oauth2_scheme)], session: SessionDep):
    email = decode_token(token)
    
    user = session.exec(select(User).where(User.email == email)).first() if email else None
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or exprired token")
    return user

CurrentUserDep = Annotated[User, Depends(get_current_user)]