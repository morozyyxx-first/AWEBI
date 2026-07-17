from fastapi import APIRouter
from pydantic import BaseModel

from .api_ai import MessageSchema

router = APIRouter(
    prefix="/support",
    tags=["Support"]
)

@router.post("/request")
async def support_answer(payload: MessageSchema):
    print(f'Collected message:\n{payload.text}')
    answer = input("Your answer:\n")
    return answer