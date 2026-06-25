import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.generator import generate_pydantic_model
from app.models import GeneratePydanticRequest, GeneratePydanticResponse

WEB_ORIGIN = os.getenv("WEB_ORIGIN", "http://localhost:3000")

app = FastAPI(
    title="jfluents API",
    description="Generates Pydantic models from JSON data instances",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[WEB_ORIGIN, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/generate/pydantic", response_model=GeneratePydanticResponse)
def generate_pydantic(request: GeneratePydanticRequest) -> GeneratePydanticResponse:
    try:
        code = generate_pydantic_model(request.data, request.model_name)
        return GeneratePydanticResponse(code=code)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
