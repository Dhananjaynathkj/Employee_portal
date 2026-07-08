from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.employee import Employee
from app.schemas.auth import LoginSchema
from app.utils.security import verify_password, create_access_token

router = APIRouter()


@router.post("/login", status_code=status.HTTP_200_OK)
def login(user: LoginSchema, db: Session = Depends(get_db)):

    db_user = db.query(Employee).filter(Employee.email == user.email).first()

    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    if not verify_password(user.password, db_user.password):
        raise HTTPException(status_code=401, detail="Incorrect password")

    token = create_access_token(
        data={
            "sub": db_user.email,
            "id": db_user.id,
            "role": db_user.role   # 🔥 IMPORTANT FOR ADMIN CHECK
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer"
    }