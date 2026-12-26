
import logging

import httpx

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from supabase import create_client, Client

from app.core.config import settings


logger = logging.getLogger(__name__)

security = HTTPBearer(auto_error=False)


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    if credentials is None:
        raise HTTPException(
            status_code=401,
            detail="Authentication required."
        )

    access_token = credentials.credentials

    headers = {
        "apikey": settings.SUPABASE_ANON_KEY,
        "Authorization": f"Bearer {access_token}"
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                f"{settings.SUPABASE_URL}/auth/v1/user",
                headers=headers
            )

        if response.status_code != 200:
            logger.error(
                "Supabase Auth returned HTTP %s",
                response.status_code
            )

            raise HTTPException(
                status_code=401,
                detail="Invalid or expired authentication token."
            )

        return response.json()

    except httpx.RequestError as exc:
        logger.exception(
            "Supabase Auth connection failed: %s",
            type(exc).__name__
        )

        raise HTTPException(
            status_code=503,
            detail="Authentication service is temporarily unavailable."
        )


def get_user_supabase(
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> Client:

    if credentials is None:
        raise HTTPException(
            status_code=401,
            detail="Authentication required."
        )

    access_token = credentials.credentials

    client = create_client(
        settings.SUPABASE_URL,
        settings.SUPABASE_ANON_KEY
    )

    # Forward the logged-in user's JWT to Supabase.
    # This allows Row Level Security policies to identify the user.
    client.postgrest.auth(access_token)

    return client
