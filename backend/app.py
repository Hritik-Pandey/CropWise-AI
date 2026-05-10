from flask import Flask
from flask_cors import CORS
from routes.prediction import prediction_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(prediction_bp)

@app.route("/")
def home():
    return {"status": "CropWise backend running"}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)