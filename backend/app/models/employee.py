from sqlalchemy import Column, Integer, String, Date
from datetime import date
from app.database import Base


class Employee(Base):
    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(String, unique=True, nullable=False)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password = Column(String, nullable=False)
    department = Column(String(50), nullable=False)

    # ✅ FIXED HERE
    phone_number = Column(String(15), nullable=True)

    joining_date = Column(Date, default=date.today)
    role = Column(String, default="employee")