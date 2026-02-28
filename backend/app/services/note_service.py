from sqlalchemy.orm import Session
from app.models.note import Note
from app.schemas.note import NoteCreate

def create(db: Session, customer_id: int, data: NoteCreate) -> Note:
    note = Note(**data.model_dump(), customer_id=customer_id)
    db.add(note)
    db.commit()
    db.refresh(note)
    return note

def get_by_id(db: Session, note_id: int) -> Note | None:
    return db.query(Note).filter(Note.id == note_id).first()

def get_by_customer(db: Session, customer_id: int) -> list[Note]:
    return db.query(Note).filter(Note.customer_id == customer_id).all()

def delete(db: Session, note: Note) -> None:
    db.delete(note)
    db.commit()
    