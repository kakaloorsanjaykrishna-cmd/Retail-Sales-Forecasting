from flask import Blueprint, request, jsonify
from predict import predict_sales

predict_bp = Blueprint("predict_bp", __name__)

@predict_bp.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        result = predict_sales(data)

        return jsonify({
            "predicted_sales": result
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500