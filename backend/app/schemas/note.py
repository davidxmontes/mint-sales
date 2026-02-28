from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime

# What the client sends to create a note on a customer
class NoteCreate(BaseModel):
    content: str = Field(..., min_length=1, description="Notes on a customer")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "content": "Called about new car. Interested in luxury car."
            }
        }
    )
    
# What the API sends back
class NoteResponse(BaseModel):
    id: int
    customer_id: int
    content: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

