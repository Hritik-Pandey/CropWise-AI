import numpy as np
import pickle
import os

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "model")

model = pickle.load(open(os.path.join(MODEL_DIR, "model.pkl"), "rb"))
sc = pickle.load(open(os.path.join(MODEL_DIR, "standscaler.pkl"), "rb"))
mx = pickle.load(open(os.path.join(MODEL_DIR, "minmaxscaler.pkl"), "rb"))
le = pickle.load(open(os.path.join(MODEL_DIR, "labelencoder.pkl"), "rb"))

def predict_top3(data):
    features = [
        data["N"], data["P"], data["K"],
        data["temperature"], data["humidity"],
        data["ph"], data["rainfall"]
    ]

    arr = np.array(features).reshape(1, -1)
    arr = mx.transform(arr)
    arr = sc.transform(arr)

    probabilities = model.predict_proba(arr)[0]
    top3_idx = np.argsort(probabilities)[-3:][::-1]

    top3 = [
        {
            "crop": le.inverse_transform([i])[0],
            "confidence": round(probabilities[i] * 100, 2)
        }
        for i in top3_idx
    ]

    return top3