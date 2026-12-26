
from fastapi import APIRouter, Depends

from app.api.dependencies import get_current_user


router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.get("/me")
async def get_my_profile(
    current_user: dict = Depends(get_current_user)
):
    metadata = current_user.get("user_metadata") or {}

    return {
        "id": current_user.get("id"),
        "email": current_user.get("email"),
        "full_name": metadata.get("full_name") or metadata.get("name"),
        "avatar_url": metadata.get("avatar_url") or metadata.get("picture")
    }
