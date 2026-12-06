from fastapi import FastAPI, Query, Path, Depends, HTTPException, status, APIRouter
from enum import StrEnum
from pydantic import BaseModel, Field
from typing import Annotated
from sqlmodel import Session, select
from db import init_db, get_session
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from models.user import User, UserPublic
from models.team import Team
from util.security import hash_password, verify_password, create_access_token, decode_token
from deps import SessionDep, oauth2_scheme, CurrentUserDep

router = APIRouter(prefix="/user", tags=["user"])

@router.get('/', response_model=list[UserPublic])
async def get_users(session: SessionDep):
    
    return session.exec(select(User)).all()

@router.get('/{user_id}', response_model=UserPublic)
async def get_user(user_id: int, session: SessionDep):
    return session.get(User, user_id)



