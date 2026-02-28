from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.schemas.interaction import (
    InteractionCreate,
    InteractionUpdate,
    InteractionResponse,
)
from app.services import customer_service, interaction_service

router = APIRouter(
    prefix="/customers/{customer_id}/interactions", tags=["Interactions"]
)


@router.post("/", response_model=InteractionResponse, status_code=201)
def create_interaction(
    customer_id: int, data: InteractionCreate, db: Session = Depends(get_db)
):
    customer = customer_service.get_by_id(db, customer_id)

    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    return interaction_service.create(db, customer_id, data)


@router.get("/", response_model=list[InteractionResponse])
def list_interactions(customer_id: int, db: Session = Depends(get_db)):
    customer = customer_service.get_by_id(db, customer_id)

    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    return interaction_service.get_by_customer(db, customer_id)


@router.patch("/{interaction_id}", response_model=InteractionResponse)
def update_interaction(
    customer_id: int,
    interaction_id: int,
    data: InteractionUpdate,
    db: Session = Depends(get_db),
):
    interaction = interaction_service.get_by_id(db, interaction_id)

    if not interaction or interaction.customer_id != customer_id:
        raise HTTPException(status_code=404, detail="Interaction not found")

    return interaction_service.update(db, interaction, data)


@router.delete("/{interaction_id}", status_code=204)
def delete_interaction(
    customer_id: int, interaction_id: int, db: Session = Depends(get_db)
):
    interaction = interaction_service.get_by_id(db, interaction_id)
    
    if not interaction or interaction.customer_id != customer_id:
        raise HTTPException(status_code=404, detail="Interaction not found")
    
    
    interaction_service.delete(db, interaction)
