from flask import Blueprint, jsonify
from database import get_connection

analytics_bp = Blueprint("analytics_bp", __name__)


# Revenue Chart
@analytics_bp.route("/analytics/revenue", methods=["GET"])
def revenue_chart():

    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                DATE(sale_date) AS date,
                SUM(total_amount) AS revenue
            FROM sales
            GROUP BY DATE(sale_date)
            ORDER BY DATE(sale_date)
        """)

        data = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Category Distribution
@analytics_bp.route("/analytics/category", methods=["GET"])
def category_chart():

    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                c.category_name,
                COUNT(p.product_id) AS total_products
            FROM categories c
            JOIN products p
            ON c.category_id = p.category_id
            GROUP BY c.category_name
        """)

        data = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Recent Sales
@analytics_bp.route("/analytics/recent-sales", methods=["GET"])
def recent_sales():

    try:
        conn = get_connection()
        cursor = conn.cursor(dictionary=True)

        cursor.execute("""
            SELECT
                sale_id,
                total_amount,
                total_profit,
                sale_date
            FROM sales
            ORDER BY sale_date DESC
            LIMIT 10
        """)

        data = cursor.fetchall()

        cursor.close()
        conn.close()

        return jsonify(data)

    except Exception as e:
        return jsonify({"error": str(e)}), 500