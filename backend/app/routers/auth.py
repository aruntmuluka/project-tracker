from fastapi import FastAPI, Query, Path, Depends, HTTPException, status, APIRouter
from enum import StrEnum
from pydantic import BaseModel, Field
from typing import Annotated
from sqlmodel import Session, select
from db import init_db, get_session
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from models.user import User, UserCreate
from models.team import Team
from util.security import hash_password, verify_password, create_access_token, decode_token
from deps import SessionDep, oauth2_scheme, CurrentUserDep

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post('/register')
async def user_create(user_id: UserCreate, session: SessionDep):
    
    if user_id.team_id is not None and session.get(Team, user_id.team_id) is None:
        raise HTTPException(status_code=404, detail="Team not found")

    user = session.exec(select(User).where(User.email == user_id.email)).first()
    if user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='User already exists')
    
    db_user = User(**user_id.model_dump(), hashed_password=hash_password(user_id.password))
    session.add(db_user)
    session.commit()
    session.refresh(db_user)
    return {"access_token": create_access_token(db_user.email), "token_type": "bearer"}

@router.post('/login')
async def login(form: Annotated[OAuth2PasswordRequestForm, Depends()], session: SessionDep):
    print(form)
    user = session.exec(select(User).where(User.email == form.username)).first()

    print("####", form.username, form.password, user.hashed_password)
    if not user or not verify_password(form.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid Credentials")
    return {"access_token": create_access_token(user.email), "token_type": "bearer"}

@router.get('/me')
async def me(current_user: CurrentUserDep):
    print(current_user)
    return {"id": current_user.id, "name": current_user.name, "email": current_user.email}



