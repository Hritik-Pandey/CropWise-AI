from flask import Blueprint, request, jsonify
from utils.validation import validate_input
from services.model_service import predict_top3

prediction_bp = Blueprint("prediction", __name__)

@prediction_bp.route("/predict", methods=["POST"])
def predict():
    data = request.json

    valid, error = validate_input(data)
    if not valid:
        return jsonify({"success": False, "error": error}), 400

    top3 = predict_top3(data)

    return jsonify({
        "success": True,
        "top3": top3
    })