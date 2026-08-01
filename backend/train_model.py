import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

# Load Dataset
df = pd.read_csv("dataset/retail_sales.csv")

print("Dataset Loaded Successfully")
print(df.head())

# Features
X = df[
    [
        "product_id",
        "store_id",
        "quantity",
        "unit_price",
        "discount",
        "promotion",
        "holiday",
        "month",
        "day_of_week"
    ]
]

# Target
y = df["sales_amount"]

# Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Model
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

# Train
model.fit(X_train, y_train)

# Prediction
y_pred = model.predict(X_test)

# Metrics
mae = mean_absolute_error(y_test, y_pred)
mse = mean_squared_error(y_test, y_pred)
rmse = mse ** 0.5
r2 = r2_score(y_test, y_pred)

print("\n========== MODEL PERFORMANCE ==========")
print(f"MAE  : {mae:.2f}")
print(f"RMSE : {rmse:.2f}")
print(f"R²   : {r2:.4f}")

# Save Model
joblib.dump(model, "models/sales_model.pkl")

print("\nModel Saved Successfully!")
print("Location : models/sales_model.pkl")