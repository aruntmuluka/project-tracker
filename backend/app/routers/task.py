
from fastapi import APIRouter, HTTPException, status
from deps import SessionDep, CurrentUserDep
from models.task import Task, TaskCreate, TaskPublic, TaskUpdate

router = APIRouter(prefix="/task", tags=["tasks"])

@router.post('/', response_model=TaskPublic)
async def create_task(task_in: TaskCreate, session: SessionDep):
    db_task = Task(**task_in.model_dump())
    session.add(db_task)
    session.commit()
    session.refresh(db_task)
    return db_task

@router.get('/{task_id}', response_model=TaskPublic)
async def get_task(task_id : int, session: SessionDep):
    task = session.get(Task, task_id)
    _ = task.user
    return task

@router.patch('/{task_id}', response_model=TaskPublic) 
async def update_task(task_id: int, task_update: TaskUpdate, session: SessionDep):
    task = session.get(Task, task_id)

    if not task:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Task not found")

    update_data = task_update.dict(exclude_unset = True)
    for key, value in update_data.items():
        setattr(task, key, value)

    session.add(task)
    session.commit()
    session.refresh(task)

    return task