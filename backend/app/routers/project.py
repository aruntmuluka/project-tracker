
from fastapi import APIRouter, HTTPException, status
from deps import SessionDep, CurrentUserDep
from models.project import Project, ProjectCreate, ProjectPublic, ProjectPublicSimple
from sqlmodel import select


router = APIRouter(prefix="/project", tags=["project"])

@router.post('/', response_model=ProjectPublicSimple)
async def create_project(project_in: ProjectCreate, current_user: CurrentUserDep, session: SessionDep):
    if not current_user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Login to create Project")
    db_project = Project(**project_in.model_dump())
    session.add(db_project)
    session.commit()
    session.refresh(db_project)
    return db_project

@router.get('/', response_model=list[ProjectPublicSimple])
async def get_projects(session: SessionDep):
    return session.exec(select(Project)).all() 


@router.get('/{project_id}', response_model=ProjectPublic)
async def get_proejct_id(project_id: int, session: SessionDep):
    project = session.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Project not found')
    for task in project.tasks:
        _ = task.user
    return project
    
