from faker import Faker
from random import randint, choice
from datetime import date, timedelta

from app.database import SessionLocal
from app.models.sales import Sale

fake = Faker()

db = SessionLocal()

categories = [
    "Electronics",
    "Furniture",
    "Clothing",
    "Books",
    "Sports"
]

regions = [
    "North",
    "South",
    "East",
    "West"
]

TOTAL_RECORDS = 1000000
BATCH_SIZE = 5000

for start in range(0, TOTAL_RECORDS, BATCH_SIZE):

    records = []

    for _ in range(BATCH_SIZE):

        quantity = randint(1, 10)
        unit_price = randint(100, 5000)

        sale = Sale(
            product_name=fake.word().title(),
            category=choice(categories),
            quantity=quantity,
            unit_price=unit_price,
            total_amount=quantity * unit_price,
            sale_date=date.today() - timedelta(days=randint(0, 365)),
            region=choice(regions),
            salesperson=fake.name()
        )

        records.append(sale)

    db.bulk_save_objects(records)
    db.commit()

    print(f"Inserted {start + BATCH_SIZE:,} records")

db.close()

print("✅ 1,000,000 sales records inserted successfully!")