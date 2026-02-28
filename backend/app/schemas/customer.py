from pydantic import BaseModel, Field, ConfigDict
from typing import Literal
from datetime import datetime

# What the client sends to create a customer
class CustomerCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255, description="Full name of the customer")
    email: str | None = Field(None, max_length=255, description="Customer's email address")
    phone: str | None = Field(None, max_length=50, description="Customer's phone number")
    company: str | None = Field(None, max_length=100, description="Company the customer represents")
    stage: Literal["Lead", "Active", "Closed"] = Field("Lead", description="Sales pipeline stage")
    preferences: dict[str, str] | None = Field(None, description="Key-value pairs like budget, contact method")
    
# What the client sends to update a customer
class CustomerUpdate(BaseModel):
    name: str | None = Field(None, min_length=1, max_length=255)
    email: str | None = Field(None, max_length=255)
    phone: str | None = Field(None, max_length=50)
    company: str | None = Field(None, max_length=100)
    stage: Literal["lead", "active", "closed"] | None = None
    preferences: dict[str, str] | None = None
    
# What the API sends back
class CustomerResponse(BaseModel):
    id: int
    name: str
    email: str | None
    phone: str | None
    company: str | None
    stage: str
    preferences: dict[str, str] | None
    last_contact: datetime | None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)