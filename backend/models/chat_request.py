from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class ChatRequest(BaseModel):
    """Represent a question submitted to the AI assistant."""

    model_config = ConfigDict(
        str_strip_whitespace=True,
        extra="forbid"
    )

    question: str = Field(
        min_length=1,
        max_length=2000,
        description="Question submitted by the user"
    )

    language: Literal["fr", "en", "auto"] = "auto"

    temperature: float = Field(
        default=0.2,
        ge=0.0,
        le=2.0
    )

    max_tokens: int = Field(
        default=512,
        ge=1,
        le=4096
    )