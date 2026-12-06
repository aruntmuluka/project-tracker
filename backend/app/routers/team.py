
from fastapi import APIRouter, HTTPException
from deps import SessionDep, CurrentUserDep
from models.team import Team, TeamCreate, TeamPublic, TeamOnly
from sqlmodel import select

router = APIRouter(prefix="/team", tags=["teams"])

@router.post('/')
async def create_team(team_in: TeamCreate, current_user: CurrentUserDep, session: SessionDep):

    db_team = Team(**team_in.model_dump())
    session.add(db_team)
    session.commit()
    session.refresh(db_team)
    return db_team

@router.get('/', response_model=list[TeamPublic])
async def get_teams(session: SessionDep):
    return session.exec(select(Team)).all()

@router.get('/get-all', response_model=list[TeamOnly])
async def get_teams(session: SessionDep):
    teams = session.exec(select(Team)).all()
    # for team in teams:
    #     _ = team.users 
    return teams


@router.get('/{team_id}', response_model=TeamPublic)
async def get_team(team_id: int, session: SessionDep) :
    team = session.get(Team, team_id)
    if team is None:
        raise HTTPException(status_code=404, detail="Team not found")
    _ = team.users
    return team


