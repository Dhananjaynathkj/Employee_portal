from pydantic import BaseModel
from datetime import date

class SaleResponse(BaseModel):
    id: int
    product_name: str
    category: str
    quantity: int
    unit_price: float
    total_amount: float
    sale_date: date
    region: str
    salesperson: str

    class Config:
        from_attributes = True