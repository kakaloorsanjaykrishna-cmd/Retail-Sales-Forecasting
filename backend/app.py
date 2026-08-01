from flask import Flask, jsonify
from flask_cors import CORS

from database import get_connection

# ==========================
# Import Blueprints
# ==========================
from routes.product_routes import product_bp
from routes.sales_routes import sales_bp
from routes.category_routes import category_bp
from routes.store_routes import store_bp
from routes.customer_routes import customer_bp
from routes.predict_routes import predict_bp
from routes.analytics_routes import analytics_bp

app = Flask(__name__)
CORS(app)

# ==========================
# Register Blueprints
# ==========================
app.register_blueprint(product_bp)
app.register_blueprint(sales_bp)
app.register_blueprint(category_bp)
app.register_blueprint(store_bp)
app.register_blueprint(customer_bp)
app.register_blueprint(predict_bp)
app.register_blueprint(analytics_bp)


# ==========================
# Home API
# ==========================
@app.route("/")
def home():
    return jsonify({
        "project": "Retail Sales Forecasting",
        "version": "2.0",
        "status": "Backend Running Successfully"
    })


# ==========================
# Health API
# ==========================
@app.route("/health")
def health():
    return jsonify({
        "status": "OK",
        "message": "API is healthy"
    })


# ==========================
# Database Connection Test
# ==========================
@app.route("/test-db")
def test_db():
    try:
        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("SELECT DATABASE();")
        database = cursor.fetchone()[0]

        cursor.close()
        conn.close()

        return jsonify({
            "status": "Connected",
            "database": database
        })

    except Exception as e:
        return jsonify({
            "status": "Failed",
            "error": str(e)
        }), 500


# ==========================
# Dashboard API
# ==========================
@app.route("/dashboard")
def dashboard():

    try:

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        # Products
        cursor.execute("SELECT COUNT(*) AS total_products FROM products")
        total_products = cursor.fetchone()["total_products"]

        # Customers
        cursor.execute("SELECT COUNT(*) AS total_customers FROM customers")
        total_customers = cursor.fetchone()["total_customers"]

        # Stores
        cursor.execute("SELECT COUNT(*) AS total_stores FROM stores")
        total_stores = cursor.fetchone()["total_stores"]

        # Sales
        cursor.execute("SELECT COUNT(*) AS total_sales FROM sales")
        total_sales = cursor.fetchone()["total_sales"]

        # Revenue
        cursor.execute("""
            SELECT IFNULL(SUM(total_amount),0) AS total_revenue
            FROM sales
        """)
        total_revenue = cursor.fetchone()["total_revenue"]

        # Profit
        cursor.execute("""
            SELECT IFNULL(SUM(total_profit),0) AS total_profit
            FROM sales
        """)
        total_profit = cursor.fetchone()["total_profit"]

        cursor.close()
        conn.close()

        return jsonify({
            "total_products": total_products,
            "total_customers": total_customers,
            "total_stores": total_stores,
            "total_sales": total_sales,
            "total_revenue": float(total_revenue),
            "total_profit": float(total_profit)
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


# ==========================
# API List
# ==========================
@app.route("/api")
def api():

    return jsonify({

        "Retail Sales Forecasting API": {

            "GET": [

                "/",
                "/health",
                "/test-db",
                "/dashboard",

                "/products",
                "/categories",
                "/stores",
                "/customers",
                "/sales",

                "/analytics/revenue",
                "/analytics/category",
                "/analytics/recent-sales"

            ],

            "POST": [

                "/predict"

            ]

        }

    })


# ==========================
# Error Handling
# ==========================
@app.errorhandler(404)
def not_found(error):

    return jsonify({

        "error": "Route Not Found"

    }), 404


@app.errorhandler(500)
def internal_server(error):

    return jsonify({

        "error": "Internal Server Error"

    }), 500


# ==========================
# Run Flask
# ==========================
if __name__ == "__main__":
    app.run(debug=True)