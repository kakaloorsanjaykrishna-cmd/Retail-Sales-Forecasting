from flask import Blueprint, jsonify
from database import get_connection

product_bp = Blueprint("product_bp", __name__)

@product_bp.route("/products", methods=["GET"])
def get_products():

    try:

        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                p.product_id,
                p.product_name,
                c.category_name,
                p.cost_price,
                p.price,
                p.stock,
                p.brand
            FROM products p
            LEFT JOIN categories c
            ON p.category_id = c.category_id
            ORDER BY p.product_id
        """)

        products = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(products)

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500