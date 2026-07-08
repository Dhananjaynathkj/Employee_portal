from app.models.employee import Employee
from app.utils.security import hash_password
import uuid


def register_employee(db, employee):

    # check email exists
    existing = db.query(Employee).filter(Employee.email == employee.email).first()
    if existing:
        return None

    new_user = Employee(
        employee_id=str(uuid.uuid4()),
        full_name=employee.full_name,
        email=employee.email,
        password=hash_password(employee.password),
        department=employee.department,
        phone_number=employee.phone_number
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user