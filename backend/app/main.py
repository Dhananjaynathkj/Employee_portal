from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

# Import models
from app.models.employee import Employee

# Import routers
from app.routes import auth
from app.routes.employee import router as employee_router
from app.routes.sales import router as sales_router
from app.routes.superset import router as superset_router

app = FastAPI(
    title="Employee Portal API",
    version="1.0.0"
)

# -------------------- CORS --------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------- Create Tables --------------------
Base.metadata.create_all(bind=engine)

# -------------------- Routers --------------------
app.include_router(auth.router)
app.include_router(employee_router)
app.include_router(sales_router)
app.include_router(superset_router)

# -------------------- Home --------------------
@app.get("/")
def home():
    return {
        "message": "Welcome to Employee Portal API"
    }