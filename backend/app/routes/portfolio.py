from fastapi import APIRouter, HTTPException

from app.models.portfolio import Portfolio
from app.services.portfolio_loader import load_portfolio

router = APIRouter(prefix="/api", tags=["portfolio"])


@router.get(
    "/portfolio",
    response_model=Portfolio,
    summary="Get portfolio content",
    description=(
        "Returns the full validated portfolio document from `content/portfolio.json`: "
        "person, skills, projects, experience, certifications, blogs, and contact."
    ),
    responses={
        503: {"description": "Portfolio file missing or unreadable"},
    },
)
def get_portfolio() -> Portfolio:
    try:
        return load_portfolio()
    except FileNotFoundError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc