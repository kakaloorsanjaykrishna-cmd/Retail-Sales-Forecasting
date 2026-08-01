from flask import Blueprint, jsonify
from database import get_connection

category_bp = Blueprint("category_bp", __name__)

@category_bp.route("/categories", methods=["GET"])
def get_categories():
    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("SELECT * FROM categories")
        categories = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(categories)

    except Exception as e:
        return jsonify({"error": str(e)}), 500