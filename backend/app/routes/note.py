from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.schemas.note import (
    NoteCreate,
    NoteResponse,
)
from app.services import customer_service, note_service

router = APIRouter(
    prefix="/customers/{customer_id}/notes", tags=["Notes"]
)


@router.post("/", response_model=NoteResponse, status_code=201)
def create_note(
    customer_id: int, data: NoteCreate, db: Session = Depends(get_db)
):
    customer = customer_service.get_by_id(db, customer_id)

    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    return note_service.create(db, customer_id, data)


@router.get("/", response_model=list[NoteResponse])
def list_notes(customer_id: int, db: Session = Depends(get_db)):
    customer = customer_service.get_by_id(db, customer_id)

    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")

    return note_service.get_by_customer(db, customer_id)


@router.delete("/{note_id}", status_code=204)
def delete_note(
    customer_id: int, note_id: int, db: Session = Depends(get_db)
):
    note = note_service.get_by_id(db, note_id)
    
    if not note or note.customer_id != customer_id:
        raise HTTPException(status_code=404, detail="Note not found")
    
    
    note_service.delete(db, note)
