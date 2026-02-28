from sqlalchemy.orm import Session
from app.models.interaction import Interaction
from app.schemas.interaction import InteractionCreate, InteractionUpdate

def create(db: Session, customer_id: int, data: InteractionCreate) -> Interaction:
    interaction = Interaction(**data.model_dump(), customer_id=customer_id)
    db.add(interaction)
    db.commit()
    db.refresh(interaction)
    return interaction

def get_by_id(db: Session, interaction_id: int) -> Interaction | None:
    return db.query(Interaction).filter(Interaction.id == interaction_id).first()

def get_by_customer(db: Session, customer_id: int) -> list[Interaction]:
    return db.query(Interaction).filter(Interaction.customer_id == customer_id).all()

def update(db: Session, interaction: Interaction, data: InteractionUpdate) -> Interaction:
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(interaction, key, value)
    db.commit()
    db.refresh(interaction)
    return interaction

def delete(db: Session, interaction: Interaction) -> None:
    db.delete(interaction)
    db.commit()
    