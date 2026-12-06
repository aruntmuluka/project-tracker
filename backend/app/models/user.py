from enum import StrEnum
from typing import Annotated, Optional, TYPE_CHECKING

from fastapi import Depends, FastAPI, HTTPException, Query
from sqlmodel import Field, Session, SQLModel, create_engine, select, Relationship

class Role(StrEnum):
    MANAGER = "manager"
    EMPLOYEE = "employee"

if TYPE_CHECKING:
    from models.team import Team
    from models.task import Task, TaskPublic
    


class UserBase(SQLModel):
    name: str
    role: Role


class UserCreate(UserBase):
    email: str
    password: str
    team_id: int | None = None
    role: Role = Role.EMPLOYEE

class User(UserBase, table=True):
    id: int = Field(primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    role: Role

    team_id : int | None = Field(default=None, foreign_key="team.id")
    team: Optional["Team"] | None = Relationship(back_populates="users")

    tasks: list["Task"] | None = Relationship(back_populates="user")

class UserUpdate(SQLModel):
    email: str
    name: str

class UserPublic(SQLModel):
    id: int
    name: str
    email: str
    role: Role
    team_id: int | None = None