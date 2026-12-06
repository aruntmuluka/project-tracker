from typing import Annotated, TYPE_CHECKING

from fastapi import Depends, FastAPI, HTTPException, Query
from sqlmodel import Field, Session, SQLModel, create_engine, select, Relationship

from models.user import User, UserPublic

class Team(SQLModel, table=True):
    id: int = Field(primary_key=True)
    name: str
    description: str | None = None

    users: list[User] | None = Relationship(back_populates="team")

class TeamCreate(SQLModel):
    name: str
    description: str | None = None

class TeamDelete(SQLModel):
    id: int

class TeamPublic(SQLModel):
    id: int
    name: str
    description: str | None = None
    users: list[UserPublic] = []

class TeamOnly(SQLModel):
    id: int
    name: str

