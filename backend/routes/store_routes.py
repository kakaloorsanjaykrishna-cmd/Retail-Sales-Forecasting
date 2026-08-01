from flask import Blueprint, jsonify
from database import get_connection

store_bp = Blueprint("store_bp", __name__)

@store_bp.route("/stores", methods=["GET"])
def get_stores():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT * FROM stores")
        stores = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(stores)

    except Exception as e:
        return jsonify({"error": str(e)}), 500