import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta

# Reproducibility
random.seed(42)
np.random.seed(42)

NUM_RECORDS = 10000

# Product prices
product_prices = {
    1: 65000,   # Laptop
    2: 600,     # Mouse
    3: 1500,    # Keyboard
    4: 2500,    # Headphones
    5: 700,     # T-Shirt
    6: 3000,    # Shoes
    7: 4500,    # Mixer
    8: 1200,    # Football
    9: 900,     # Python Book
    10: 350     # Face Wash
}

start_date = datetime(2024, 1, 1)

data = []

for _ in range(NUM_RECORDS):

    random_days = random.randint(0, 730)
    sale_date = start_date + timedelta(days=random_days)

    product_id = random.randint(1, 10)
    store_id = random.randint(1, 4)

    quantity = random.randint(1, 20)

    discount = random.choice([0, 5, 10, 15, 20, 25])

    promotion = random.choice([0, 1])

    holiday = 1 if sale_date.weekday() == 6 or random.random() < 0.08 else 0

    unit_price = product_prices[product_id]

    final_price = unit_price * (1 - discount / 100)

    sales_amount = quantity * final_price

    if promotion:
        sales_amount *= 1.10

    if holiday:
        sales_amount *= 1.15

    data.append([
        sale_date.date(),
        product_id,
        store_id,
        quantity,
        unit_price,
        discount,
        promotion,
        holiday,
        sale_date.month,
        sale_date.weekday(),
        round(sales_amount, 2)
    ])

columns = [
    "date",
    "product_id",
    "store_id",
    "quantity",
    "unit_price",
    "discount",
    "promotion",
    "holiday",
    "month",
    "day_of_week",
    "sales_amount"
]

df = pd.DataFrame(data, columns=columns)

df.to_csv("retail_sales.csv", index=False)

print("=" * 50)
print("Dataset Generated Successfully!")
print("=" * 50)
print("Records :", len(df))
print("File    : retail_sales.csv")
print("=" * 50)
print(df.head())