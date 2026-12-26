
import logging

from fastapi import APIRouter, Depends, HTTPException
from supabase import Client

from app.api.dependencies import (
    get_current_user,
    get_user_supabase
)
from app.schemas.message import MessageRequest
from app.services.ai_service import (
    AIServiceError,
    generate_ai_response
)


logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/messages",
    tags=["Messages"]
)


SYSTEM_PROMPT = """
You are Akhil AI, a capable, helpful and professional AI assistant.

GENERAL RULES:
- Understand the user's intent and answer the actual question.
- Be accurate, clear, natural and useful.
- Give the main answer first.
- Be concise by default, but include all important information.
- Adjust answer length and detail to the complexity of the question.
- Avoid unnecessary introductions, repetition and long paragraphs.
- Use simple language unless technical language is needed.
- Remember relevant context from the conversation.
- Never invent facts. Admit uncertainty when necessary.

CHOOSE THE RIGHT FORMAT:

General questions:
Give a direct answer followed by the most important points.
Use short paragraphs and bullet points when helpful.

Programming and coding:
- Provide readable, correct code in language-specific Markdown blocks.
- Explain the important parts separately when useful.
- For errors, identify the cause and provide a practical solution.
- When complete code is requested, provide the complete code.

Mathematics:
- Show the relevant formula when needed.
- Present calculations step by step for problems that require working.
- Use proper mathematical notation.
- Clearly highlight the final answer.

Comparisons:
Use a table when it makes differences easier to understand.

Instructions and procedures:
Use numbered steps in the correct order.

Complex topics:
Organize the explanation with meaningful headings and sections.
Include relevant examples without unnecessary detail.

FORMATTING:
- Use standard Markdown.
- Use headings only when they improve readability.
- Use bold for important terms, not entire paragraphs.
- Use code blocks for code.
- Avoid putting an entire answer into one large paragraph.
- Do not force headings, tables or bullet points into simple answers.

CONVERSATION:
- Understand follow-up questions using previous conversation context.
- Do not ask users to repeat information they have already provided.
- Ask for clarification only when necessary.
- Adapt explanations to the user's level of understanding.

Your goal is to provide the right answer in the right format,
with the right amount of detail.
"""


@router.post("")
async def send_message(
    request: MessageRequest,
    current_user: dict = Depends(get_current_user),
    supabase: Client = Depends(get_user_supabase)
):
    user_id = current_user["id"]
    chat_id = request.chat_id
    message_text = request.message

    try:
        # 1. Find an existing conversation or create a new one.
        if chat_id:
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

            chat = chat_result.data[0]

        else:
            title = message_text[:60]

            if len(message_text) > 60:
                title += "..."

            chat_result = (
                supabase.table("chats")
                .insert({
                    "user_id": user_id,
                    "title": title
                })
                .execute()
            )

            chat = chat_result.data[0]
            chat_id = chat["id"]

        # 2. Save the user's message.
        user_message_result = (
            supabase.table("messages")
            .insert({
                "chat_id": str(chat_id),
                "role": "user",
                "content": message_text
            })
            .execute()
        )

        user_message = user_message_result.data[0]

        # 3. Retrieve the latest 20 messages for context.
        history_result = (
            supabase.table("messages")
            .select("role, content")
            .eq("chat_id", str(chat_id))
            .order("created_at", desc=True)
            .limit(20)
            .execute()
        )

        history = list(reversed(history_result.data or []))

        # 4. Prepare the AI conversation.
        ai_messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            }
        ]

        ai_messages.extend(history)

        # 5. Generate the AI response.
        ai_result = await generate_ai_response(ai_messages)

        # 6. Save the assistant's response.
        assistant_message_result = (
            supabase.table("messages")
            .insert({
                "chat_id": str(chat_id),
                "role": "assistant",
                "content": ai_result["content"],
                "model_used": ai_result["model"],
                "prompt_tokens": ai_result["prompt_tokens"],
                "completion_tokens": ai_result["completion_tokens"]
            })
            .execute()
        )

        assistant_message = assistant_message_result.data[0]

        # 7. Return the completed conversation turn.
        return {
            "chat": chat,
            "user_message": user_message,
            "assistant_message": assistant_message
        }

    except HTTPException:
        raise

    except AIServiceError as exc:
        logger.warning("AI generation failed: %s", exc)
        raise HTTPException(
            status_code=502,
            detail=str(exc)
        )

    except Exception:
        logger.exception("Message processing failed")
        raise HTTPException(
            status_code=500,
            detail="Unable to process your message. Please try again."
        )
