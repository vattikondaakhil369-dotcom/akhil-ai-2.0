
import httpx

from app.core.config import settings


OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
MODEL_NAME = "openrouter/free"

_http_client: httpx.AsyncClient | None = None


class AIServiceError(Exception):
    """Raised when the AI provider cannot generate a response."""
    pass


async def initialize_ai_client():
    global _http_client

    if _http_client is None:
        _http_client = httpx.AsyncClient(
            timeout=90.0,
            limits=httpx.Limits(
                max_connections=20,
                max_keepalive_connections=10
            )
        )


async def close_ai_client():
    global _http_client

    if _http_client is not None:
        await _http_client.aclose()
        _http_client = None


async def generate_ai_response(messages: list[dict]) -> dict:
    """
    Send conversation messages to OpenRouter and return
    the generated response, model ID, and token usage.
    """

    if _http_client is None:
        raise AIServiceError("AI service is not initialized.")

    headers = {
        "Authorization": f"Bearer {settings.OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "X-Title": "Akhil AI 2.0"
    }

    payload = {
        "model": MODEL_NAME,
        "messages": messages,
        "stream": False
    }

    try:
        response = await _http_client.post(
            OPENROUTER_URL,
            headers=headers,
            json=payload
        )

        if response.status_code != 200:
            raise AIServiceError(
                f"OpenRouter request failed with status {response.status_code}."
            )

        data = response.json()

        choices = data.get("choices", [])

        if not choices:
            raise AIServiceError(
                "The AI provider returned an empty response."
            )

        message = choices[0].get("message", {})
        content = message.get("content")

        if isinstance(content, list):
            content = "".join(
                item.get("text", "")
                for item in content
                if isinstance(item, dict)
            )

        if not isinstance(content, str) or not content.strip():
            raise AIServiceError(
                "The AI provider returned no text."
            )

        usage = data.get("usage") or {}

        return {
            "content": content,
            "model": data.get("model", MODEL_NAME),
            "prompt_tokens": usage.get("prompt_tokens"),
            "completion_tokens": usage.get("completion_tokens")
        }

    except httpx.TimeoutException:
        raise AIServiceError(
            "The AI provider took too long to respond. Please try again."
        )

    except httpx.RequestError:
        raise AIServiceError(
            "Unable to connect to the AI provider. Please try again."
        )

    except ValueError:
        raise AIServiceError(
            "The AI provider returned an invalid response."
        )
