from typing import Any

from pydantic import BaseModel, Field


class GeneratePydanticRequest(BaseModel):
    data: dict[str, Any] = Field(..., description="JSON data instance to infer types from")
    model_name: str = Field(default="GeneratedModel", min_length=1, max_length=128)


class GeneratePydanticResponse(BaseModel):
    code: str
