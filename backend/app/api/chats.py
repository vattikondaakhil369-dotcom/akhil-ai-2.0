
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from supabase import Client

from app.api.dependencies import (
    get_current_user,
    get_user_supabase
)

router = APIRouter(
    prefix="/chats",
    tags=["Chats"]
)


@router.post("")
async def create_chat(
    current_user: dict = Depends(get_current_user),
    supabase: Client = Depends(get_user_supabase)
):
    user_id = current_user["id"]

    try:
        result = (
            supabase.table("chats")
            .insert({
                "user_id": user_id,
                "title": "New chat"
            })
            .execute()
        )

        return {
            "message": "Chat created successfully.",
            "chat": result.data[0]
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to create chat."
        )


@router.get("")
async def get_chats(
    current_user: dict = Depends(get_current_user),
    supabase: Client = Depends(get_user_supabase)
):
    user_id = current_user["id"]

    try:
        result = (
            supabase.table("chats")
            .select("*")
            .eq("user_id", user_id)
            .order("updated_at", desc=True)
            .execute()
        )

        return {
            "chats": result.data
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve conversations."
        )


@router.get("/{chat_id}/messages")
async def get_chat_messages(
    chat_id: UUID,
    current_user: dict = Depends(get_current_user),
    supabase: Client = Depends(get_user_supabase)
):
    user_id = current_user["id"]

    try:
        # Verify that the conversation belongs to this user.
        chat_result = (
            supabase.table("chats")
            .select("id, title")
            .eq("id", str(chat_id))
            .eq("user_id", user_id)
            .limit(1)
            .execute()
        )

        if not chat_result.data:
            raise HTTPException(
                status_code=404,
                detail="Conversation not found."
            )

        # Retrieve the conversation messages in chronological order.
        messages_result = (
            supabase.table("messages")
            .select("*")
            .eq("chat_id", str(chat_id))
            .order("created_at", desc=False)
            .execute()
        )

        return {
            "chat": chat_result.data[0],
            "messages": messages_result.data
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve conversation messages."
        )
