import joblib
import pandas as pd

# Load trained model
model = joblib.load("models/sales_model.pkl")


def predict_sales(data):

    df = pd.DataFrame([data])

    prediction = model.predict(df)

    return round(float(prediction[0]), 2)