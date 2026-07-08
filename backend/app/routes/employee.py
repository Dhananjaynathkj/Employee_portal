from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.employee import Employee
from app.schemas.employee import (
    EmployeeRegister,
    EmployeeUpdate,
    EmployeeOut,
)
from app.services.employee_service import register_employee
from app.utils.dependencies import get_current_user

router = APIRouter()


# =========================
# REGISTER (PUBLIC)
# =========================
@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(employee: EmployeeRegister, db: Session = Depends(get_db)):

    new_employee = register_employee(db, employee)

    if not new_employee:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return {
        "message": "Employee registered successfully",
        "employee_id": new_employee.employee_id
    }


# =========================
# GET ALL EMPLOYEES (PROTECTED)
# =========================
@router.get("/employees", response_model=list[EmployeeOut])
def get_employees(
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    return db.query(Employee).all()


# =========================
# GET MY PROFILE (PROTECTED)
# =========================
@router.get("/employees/me", response_model=EmployeeOut)
def my_profile(
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    employee = db.query(Employee).filter(
        Employee.id == user["id"]
    ).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return employee


# =========================
# UPDATE EMPLOYEE (PROTECTED)
# =========================
@router.put("/employees/{emp_id}")
def update_employee(
    emp_id: int,
    data: EmployeeUpdate,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    emp = db.query(Employee).filter(
        Employee.id == emp_id
    ).first()

    if not emp:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    # Update only editable fields
    emp.full_name = data.full_name
    emp.department = data.department
    emp.phone_number = data.phone_number

    db.commit()
    db.refresh(emp)

    return {
        "message": "Profile updated successfully",
        "data": emp
    }


# =========================
# DELETE EMPLOYEE (PROTECTED)
# =========================
@router.delete("/employees/{emp_id}")
def delete_employee(
    emp_id: int,
    db: Session = Depends(get_db),
    user: dict = Depends(get_current_user)
):
    emp = db.query(Employee).filter(
        Employee.id == emp_id
    ).first()

    if not emp:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    db.delete(emp)
    db.commit()

    return {
        "message": "Employee deleted successfully"
    }