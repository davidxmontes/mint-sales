from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.dependencies import get_db
from app.schemas.customer import CustomerCreate, CustomerUpdate, CustomerResponse
from app.services import customer_service

router = APIRouter(prefix="/customers", tags=["Customers"])

@router.post("/", response_model=CustomerResponse, status_code=201)
def create_customer(data: CustomerCreate, db: Session=Depends(get_db)):
    return customer_service.create(db, data)


@router.get("/", response_model=list[CustomerResponse])
def list_customers(db: Session=Depends(get_db)):
    return customer_service.get_all(db)

@router.get("/{customer_id}", response_model=CustomerResponse)
def get_customer(customer_id: int, db: Session=Depends(get_db)):
    customer = customer_service.get_by_id(db, customer_id)
    
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    return customer

@router.patch("/{customer_id}", response_model=CustomerResponse)
def update_customer(customer_id: int, data: CustomerUpdate, db: Session=Depends(get_db)):
    customer = customer_service.get_by_id(db, customer_id)
    
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    return customer_service.update(db, customer, data)

@router.delete("/{customer_id}", status_code=204)
def delete_customer(customer_id: int, db: Session=Depends(get_db)):
    customer = customer_service.get_by_id(db, customer_id)
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    customer_service.delete(db, customer)
    