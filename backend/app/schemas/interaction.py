from pydantic import BaseModel, Field, ConfigDict
from typing import Literal
from datetime import datetime

# What the client sends to create a customer interaction
class InteractionCreate(BaseModel):
    type: Literal["Call", "Email", "Meeting"] = Field(..., description="Interaction type")
    outcome: str | None = Field(None, max_length=255, description="Interaction outcome")
    notes: str | None = Field(None, description="Interaction notes")
    occurred_at: datetime = Field(..., description="Date time of the interaction")
    
# What the client sends to update an interaction
class InteractionUpdate(BaseModel):
    type: Literal["Call", "Email", "Meeting"] | None = None
    outcome: str | None = Field(None, max_length=255)
    notes: str | None = None
    occurred_at: datetime | None = None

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