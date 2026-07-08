from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.sales import Sale
from app.schemas.sales import SaleResponse
from app.cache.redis_client import redis_client

import json

router = APIRouter(prefix="/sales", tags=["Sales"])


@router.get("", response_model=list[SaleResponse])
def get_sales(
    page: int = 1,
    limit: int = 50,
    db: Session = Depends(get_db)
):
    # Create a unique cache key
    cache_key = f"sales:page:{page}:limit:{limit}"

    # 1. Check Redis
    cached_data = redis_client.get(cache_key)

    if cached_data:
        print("✅ Data returned from Redis Cache")
        return json.loads(cached_data)

    # 2. Cache miss -> Query PostgreSQL
    print("📦 Data returned from PostgreSQL")

    offset = (page - 1) * limit

    sales = (
        db.query(Sale)
        .offset(offset)
        .limit(limit)
        .all()
    )

    # Convert SQLAlchemy objects to dictionaries
    sales_data = [
        {
            "id": sale.id,
            "product_name": sale.product_name,
            "category": sale.category,
            "quantity": sale.quantity,
            "unit_price": float(sale.unit_price),
            "total_amount": float(sale.total_amount),
            "sale_date": sale.sale_date.isoformat(),
            "region": sale.region,
            "salesperson": sale.salesperson,
        }
        for sale in sales
    ]

    # 3. Store in Redis (expires after 5 minutes)
    redis_client.setex(
        cache_key,
        300,
        json.dumps(sales_data)
    )

    # 4. Return response
    return sales_data