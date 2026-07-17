import os
from fastapi import APIRouter
from pydantic import BaseModel
from google import genai
from dotenv import load_dotenv
load_dotenv()

router = APIRouter(
    prefix="/ai",
    tags=["AI"]
)

gemini = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)
chat = gemini.chats.create(model="gemini-3.1-flash-lite")

class MessageSchema(BaseModel):
    text: str

@router.post("/response")
async def generate_response(payload: MessageSchema):
    response = chat.send_message(payload.text)
    return response.text