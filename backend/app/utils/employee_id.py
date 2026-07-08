from sqlalchemy.orm import Session
from app.models.employee import Employee


def generate_employee_id(db: Session):
    """
    Generate Employee ID like:
    EMP00001
    EMP00002
    """

    total_employees = db.query(Employee).count()

    new_id = total_employees + 1

    return f"EMP{new_id:05d}"