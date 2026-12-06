from typing import Annotated, TYPE_CHECKING, Optional
from enum import StrEnum
from fastapi import Depends, FastAPI, HTTPException, Query
from sqlmodel import Field, Session, SQLModel, create_engine, select, Relationship

from models.user import UserPublic

class TaskType(StrEnum):
    DEV = "DEV"
    BUG = "BUG"

class TaskStatus(StrEnum):
    CREATED = "CREATED"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"

class TaskBase(SQLModel):
    name: str
    description : str | None = None
    type: TaskType = TaskType.DEV
    status: TaskStatus = TaskStatus.CREATED
    hours_asgnd: int = Field(default = 0, gt=0, le=20)
    hours_done: int = Field(default = 0, gt=0, le=20)


class Task(TaskBase, table=True):
    id: int = Field(primary_key=True)

    assigned_to: int | None = Field(default=None, foreign_key="user.id")
    project_id: int | None = Field(default=None, foreign_key="project.id")

    user: Optional["User"] | None = Relationship(back_populates="tasks")
    project: Optional["Project"] | None = Relationship(back_populates="tasks")


class TaskCreate(TaskBase):
    assigned_to: int | None = None
    project_id: int | None = None

class TaskPublic(TaskBase):
    id: int
    assigned_to: int | None = None
    project_id: int | None = None
    # user: UserPublic

class TaskUpdate(SQLModel):
    name: Optional[str] = None
    description: Optional[str] = None
    type: Optional[TaskType] = None
    status: Optional[TaskStatus] = None
    hours_asgnd: Optional[int] = None
    hours_done: Optional[int] = None
    assigned_to: Optional[int] = None
    project_id: Optional[int] = None



