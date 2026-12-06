from fastapi import FastAPI, Query, Path, Depends, HTTPException, status
from pydantic import BaseModel, Field

from db import init_db, get_session
from routers import auth, user, team, project, task
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# @app.on_event("startup")
# def on_startup():
#     init_db()



app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth.router)
app.include_router(user.router)
app.include_router(team.router)
app.include_router(project.router)
app.include_router(task.router)


@app.get('/')
async def root():
    return {"message" : "Hello World!"}


