from typing import Annotated, TYPE_CHECKING

from fastapi import Depends, FastAPI, HTTPException, Query
from sqlmodel import Field, Session, SQLModel, create_engine, select, Relationship

from models.task import Task, TaskPublic



class Project(SQLModel, table=True):
    id: int = Field(primary_key=True)
    name: str
    description: str | None = None
    duration: int = 1

    tasks: list["Task"] | None = Relationship(back_populates="project")
    

class ProjectCreate(SQLModel):
    name: str
    description: str | None = None
    duration: int = 1

class ProjectDelete(SQLModel):
    id: int

class ProjectPublic(SQLModel):
    id: int
    name: str
    description: str | None = None
    duration: int
    tasks: list[TaskPublic] | None = None

class ProjectPublicSimple(SQLModel):
    id: int
    name: str
    duration: int
    description: str | None = None

