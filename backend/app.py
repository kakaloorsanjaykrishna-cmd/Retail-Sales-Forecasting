from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({
        "message": "Retail Sales Forecasting API",
        "status": "Running"
    })

@app.route("/dashboard")
def dashboard():
    return jsonify({
        "total_products": 100,
        "total_customers": 250,
        "total_stores": 10,
        "total_sales": 500,
        "total_revenue": 150000,
        "total_profit": 35000
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)