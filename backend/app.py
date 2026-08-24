from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# ======================================================
# DATABASE CONNECTION
# ======================================================

def get_db_connection():

    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Sanjay@123",
        database="retail_sales_db"
    )

# ======================================================
# LOAD ML MODEL
# ======================================================

try:
    model = joblib.load("models/sales_model.pkl")
except:
    model = None

# ======================================================
# HEALTH
# ======================================================

@app.route("/")
def home():

    return jsonify({
        "message": "Retail Sales Forecasting API",
        "status": "Running"
    })

# ======================================================
# DASHBOARD
# ======================================================

@app.route("/dashboard")
def dashboard():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT COUNT(*) total_products FROM products")
    products = cursor.fetchone()["total_products"]

    cursor.execute("SELECT COUNT(*) total_customers FROM customers")
    customers = cursor.fetchone()["total_customers"]

    cursor.execute("SELECT COUNT(*) total_stores FROM stores")
    stores = cursor.fetchone()["total_stores"]

    cursor.execute("""
        SELECT
        COUNT(*) total_sales,
        IFNULL(SUM(total_amount),0) total_revenue,
        IFNULL(SUM(total_profit),0) total_profit
        FROM sales
    """)

    stats = cursor.fetchone()

    cursor.close()
    conn.close()

    return jsonify({

        "total_products": products,
        "total_customers": customers,
        "total_stores": stores,
        "total_sales": stats["total_sales"],
        "total_revenue": float(stats["total_revenue"]),
        "total_profit": float(stats["total_profit"])

    })

# ======================================================
# PRODUCTS
# ======================================================

@app.route("/products")
def products():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""

        SELECT
            p.product_id,
            p.product_name,
            c.category_name,
            p.price,
            p.cost_price,
            p.stock
        FROM products p
        JOIN categories c
        ON p.category_id=c.category_id

    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(data)

# ======================================================
# STORES
# ======================================================

@app.route("/stores")
def stores():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM stores")

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(data)

# ======================================================
# CUSTOMERS
# ======================================================

@app.route("/customers")
def customers():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM customers")

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(data)

# ======================================================
# SALES
# ======================================================

@app.route("/sales")
def sales():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""

        SELECT

            s.sale_id,
            p.product_name,
            p.price AS unit_price,
            s.total_amount,
            s.total_profit,
            s.sale_date

        FROM sales s

        JOIN products p
            ON s.product_id = p.product_id

        ORDER BY s.sale_date DESC

    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(data)

# ======================================================
# REVENUE ANALYTICS
# ======================================================

@app.route("/analytics/revenue")
def revenue():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""

        SELECT

        DATE(sale_date) date,

        SUM(total_amount) revenue

        FROM sales

        GROUP BY DATE(sale_date)

        ORDER BY DATE(sale_date)

    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(data)

# ======================================================
# CATEGORY ANALYTICS
# ======================================================

@app.route("/analytics/category")
def category():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""

        SELECT

        c.category_name,

        COUNT(*) total_products

        FROM products p

        JOIN categories c

        ON p.category_id=c.category_id

        GROUP BY c.category_name

    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(data)

# ======================================================
# AI PREDICTION
# ======================================================

@app.route("/predict", methods=["POST"])
def predict():

    if model is None:

        return jsonify({

            "error":"Model not found"

        }),500

    data=request.json

    features=np.array([[

        data["product_id"],
        data["store_id"],
        data["quantity"],
        data["unit_price"],
        data["discount"],
        data["promotion"],
        data["holiday"],
        data["month"],
        data["day_of_week"]

    ]])

    prediction=model.predict(features)[0]

    return jsonify({

        "predicted_sales":round(float(prediction),2)

    })

# ======================================================
# RUN
# ======================================================

if __name__=="__main__":

    app.run(
        debug=True,
        port=5000
    )