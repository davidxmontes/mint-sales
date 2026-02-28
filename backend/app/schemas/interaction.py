from pydantic import BaseModel, Field, ConfigDict
from typing import Literal
from datetime import datetime

# What the client sends to create a customer interaction
class InteractionCreate(BaseModel):
    type: Literal["Call", "Email", "Meeting"] = Field(..., description="Interaction type")
    outcome: str | None = Field(None, max_length=255, description="Interaction outcome")
    notes: str | None = Field(None, description="Interaction notes")
    occurred_at: datetime = Field(..., description="Date time of the interaction")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "type": "Call",
                "outcome": "Interested in premium car",
                "notes": "Discussed pricing and features. Will follow up next week.",
                "occurred_at": "2026-02-28T14:30:00"
            }
        }
    )

# What the client sends to update an interaction
class InteractionUpdate(BaseModel):
    type: Literal["Call", "Email", "Meeting"] | None = None
    outcome: str | None = Field(None, max_length=255)
    notes: str | None = None
    occurred_at: datetime | None = None

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "outcome": "Agreed to meet next Tuesday"
            }
        }
    )

# What the API sends back
class InteractionResponse(BaseModel):
    id: int
    customer_id: int
    type: str
    outcome: str | None
    notes: str | None
    occurred_at: datetime
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)