
import httpx
from uuid import UUID

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.core.config import settings

router = APIRouter(prefix="/database", tags=["Database"])

ALLOWED_STATE_KEYS = {"coding", "dsa", "interviews", "learning"}


def get_headers():
    if not settings.supabase_is_configured:
        raise HTTPException(
            status_code=503,
            detail="Supabase credentials are not configured.",
        )

    key = settings.supabase_secret_key_value
    return {
        "apikey": key,
        "Authorization": f"Bearer {key}",
        "Content-Type": "application/json",
    }


def get_table_url():
    return f"{settings.supabase_url.rstrip('/')}/rest/v1/app_state"


def handle_supabase_error(error):
    raise HTTPException(
        status_code=502,
        detail=f"Supabase returned HTTP {error.response.status_code}.",
    )


@router.get("/check")
async def check_database():
    headers = get_headers()

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(
                get_table_url(),
                headers=headers,
                params={"select": "id", "limit": "1"},
            )
            response.raise_for_status()

        return {
            "status": "connected",
            "database": "Supabase",
            "table": "app_state",
        }

    except httpx.HTTPStatusError as error:
        handle_supabase_error(error)
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="Could not connect to Supabase.")


@router.get("/progress/{session_id}")
async def get_progress(session_id: UUID):
    headers = get_headers()

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(
                get_table_url(),
                headers=headers,
                params={
                    "select": "state_key,state",
                    "session_id": f"eq.{session_id}",
                },
            )
            response.raise_for_status()

        rows = response.json()
        return {
            "progress": {
                row["state_key"]: row["state"]
                for row in rows
                if row["state_key"] in ALLOWED_STATE_KEYS
            }
        }

    except httpx.HTTPStatusError as error:
        handle_supabase_error(error)
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="Could not connect to Supabase.")


class ProgressPayload(BaseModel):
    state: dict


@router.put("/progress/{session_id}/{state_key}")
async def save_progress(
    session_id: UUID,
    state_key: str,
    payload: ProgressPayload,
):
    if state_key not in ALLOWED_STATE_KEYS:
        raise HTTPException(status_code=400, detail="Invalid progress category.")

    headers = {
        **get_headers(),
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }

    body = {
        "session_id": str(session_id),
        "state_key": state_key,
        "state": payload.state,
    }

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.post(
                f"{get_table_url()}?on_conflict=session_id,state_key",
                headers=headers,
                json=body,
            )
            response.raise_for_status()

        return {"status": "saved", "state_key": state_key}

    except httpx.HTTPStatusError as error:
        handle_supabase_error(error)
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="Could not connect to Supabase.")
