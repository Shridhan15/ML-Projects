import numpy as np
import pandas as pd
import pickle
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score

#  Loading dataset
df = pd.read_csv("diabetes.csv")  

#  Spliting
X = df.drop(columns="Outcome", axis=1)
y = df["Outcome"]

#  Standardize 
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

#  Train/test split
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=2, stratify=y
)

# Train model
model = SVC(kernel="linear")  
model.fit(X_train, y_train)

# 6. Test accuracy
y_pred = model.predict(X_test)
acc = accuracy_score(y_test, y_pred)
print("Model trained successfully with accuracy:", acc)

# 7. Save model + scaler
with open("diabetes_model.pkl", "wb") as f:
    pickle.dump({"model": model, "scaler": scaler}, f)

print("Model and scaler saved as diabetes_model.pkl")
