import os
import asyncio
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api import api_ai, api_support

app = FastAPI(title="AWEBI Backend")
app.include_router(api_ai.router)
app.include_router(api_support.router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500"],
    allow_headers=["*"],
    allow_methods=["*"]
)

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=7777, reload=True)