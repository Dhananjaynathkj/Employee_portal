from datetime import date
from pydantic import BaseModel, EmailStr
from typing import Optional


# ===========================
# Employee Registration Schema
# ===========================
class EmployeeRegister(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    department: str
    phone_number: str


# ===========================
# Employee Update Schema
# ===========================
class EmployeeUpdate(BaseModel):
    full_name: str
    department: str
    phone_number: str


# ===========================
# Employee Response Schema
# ===========================
class EmployeeOut(BaseModel):
    id: int
    employee_id: str
    full_name: str
    email: EmailStr
    department: str
    phone_number: str
    role: str
    joining_date: Optional[date] = None

    class Config:
        from_attributes = True