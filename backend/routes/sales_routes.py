from flask import Blueprint, jsonify
from database import get_connection

sales_bp = Blueprint("sales_bp", __name__)

@sales_bp.route("/sales", methods=["GET"])
def get_sales():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT * FROM sales")
        sales = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(sales)

    except Exception as e:
        return jsonify({"error": str(e)}), 500