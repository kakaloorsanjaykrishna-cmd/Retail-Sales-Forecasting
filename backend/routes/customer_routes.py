from flask import Blueprint, jsonify
from database import get_connection

customer_bp = Blueprint("customer_bp", __name__)

@customer_bp.route("/customers", methods=["GET"])
def get_customers():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT * FROM customers")
        customers = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(customers)

    except Exception as e:
        return jsonify({"error": str(e)}), 500