import sys
import json
import pickle
import numpy as np
import pandas as pd

try:
    # Load model + scaler
    with open("diabetes_model.pkl", "rb") as f:
        data = pickle.load(f)

    model = data["model"]
    scaler = data["scaler"]

    # Read input from Node
    input_data = sys.stdin.read()
    data = json.loads(input_data)

    # Extract features and convert to float
    features = [
        float(data.get("Pregnancies", 0)),
        float(data.get("Glucose", 0)),
        float(data.get("BloodPressure", 0)),
        float(data.get("SkinThickness", 0)),
        float(data.get("Insulin", 0)),
        float(data.get("BMI", 0)),
        float(data.get("DiabetesPedigreeFunction", 0)),
        float(data.get("Age", 0)),
    ]

    # Convert to DataFrame with column names (matches training)
    columns = [
        "Pregnancies", "Glucose", "BloodPressure", "SkinThickness",
        "Insulin", "BMI", "DiabetesPedigreeFunction", "Age"
    ]
    features_df = pd.DataFrame([features], columns=columns)

    # Scale features
    features_scaled = scaler.transform(features_df)

    # Predict
    prediction = model.predict(features_scaled)[0]

    # Return result as JSON
    result = {"prediction": int(prediction)}
    print(json.dumps(result))

except Exception as e:
    # Return error as JSON
    print(json.dumps({"error": str(e)}))
