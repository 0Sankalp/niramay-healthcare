"""
Machine Learning Training and Evaluation Pipeline
Trains, validates, and serializes high-accuracy models for all disease categories.
Saves model artifacts, scalers, encoders, and evaluation metrics (Accuracy, Precision, Recall, F1, Confusion Matrix).
"""

import os
import sys
import json
import joblib
import numpy as np
import pandas as pd

# Add project root directory to sys.path
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, VotingClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

from ml_engine.datasets_builder import (
    build_all_datasets, DATA_DIR, SYMPTOMS_LIST
)

MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "models")
os.makedirs(MODELS_DIR, exist_ok=True)


def train_symptoms_model():
    """Trains Multi-Symptom Disease Predictor (41 diseases, 132 symptoms)."""
    data_path = os.path.join(DATA_DIR, "symptoms_dataset.csv")
    if not os.path.exists(data_path):
        build_all_datasets()
        
    df = pd.read_csv(data_path)
    X = df[SYMPTOMS_LIST]
    y = df["prognosis"]
    
    le = LabelEncoder()
    y_encoded = le.fit_transform(y)
    
    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded)
    
    rf = RandomForestClassifier(n_estimators=80, max_depth=20, random_state=42, n_jobs=1)
    rf.fit(X_train, y_train)
    
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    cv_scores = cross_val_score(rf, X, y_encoded, cv=cv, scoring='accuracy', n_jobs=1)
    
    y_pred = rf.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average='weighted', zero_division=0)
    rec = recall_score(y_test, y_pred, average='weighted', zero_division=0)
    f1 = f1_score(y_test, y_pred, average='weighted', zero_division=0)
    
    # Top 15 influential symptoms
    importances = rf.feature_importances_
    indices = np.argsort(importances)[::-1][:15]
    top_features = [{"feature": SYMPTOMS_LIST[i], "importance": round(float(importances[i]), 4)} for i in indices]
    
    bundle = {
        "model": rf,
        "label_encoder": le,
        "symptoms": SYMPTOMS_LIST,
        "classes": list(le.classes_),
        "metrics": {
            "name": "General Symptom-to-Disease Predictor",
            "algorithm": "Random Forest Ensemble (80 Trees)",
            "classes_count": len(le.classes_),
            "samples": len(df),
            "test_accuracy": round(float(acc) * 100, 2),
            "cv_accuracy_mean": round(float(cv_scores.mean()) * 100, 2),
            "cv_accuracy_std": round(float(cv_scores.std()) * 100, 2),
            "precision": round(float(prec) * 100, 2),
            "recall": round(float(rec) * 100, 2),
            "f1_score": round(float(f1) * 100, 2),
            "top_features": top_features
        }
    }
    
    model_path = os.path.join(MODELS_DIR, "symptom_disease_model.joblib")
    joblib.dump(bundle, model_path)
    print(f"[Model 1] Symptom-Disease Model: Acc={acc*100:.2f}%, CV={cv_scores.mean()*100:.2f}% -> {model_path}", flush=True)
    return bundle["metrics"]


def train_heart_model():
    """Trains Heart Disease Risk Predictor."""
    data_path = os.path.join(DATA_DIR, "heart_disease.csv")
    df = pd.read_csv(data_path)
    
    feature_cols = ["age", "sex", "cp", "trestbps", "chol", "fbs", "restecg", "thalach", "exang", "oldpeak", "slope", "ca", "thal"]
    X = df[feature_cols]
    y = df["target"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    rf = RandomForestClassifier(n_estimators=80, max_depth=6, random_state=42, n_jobs=1)
    gb = GradientBoostingClassifier(n_estimators=60, learning_rate=0.08, max_depth=3, random_state=42)
    ensemble = VotingClassifier(estimators=[('rf', rf), ('gb', gb)], voting='soft', n_jobs=1)
    ensemble.fit(X_train_scaled, y_train)
    
    cv_scores = cross_val_score(ensemble, scaler.transform(X), y, cv=5, scoring='accuracy', n_jobs=1)
    y_pred = ensemble.predict(X_test_scaled)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    bundle = {
        "model": ensemble,
        "scaler": scaler,
        "features": feature_cols,
        "metrics": {
            "name": "Heart Disease Risk Predictor",
            "algorithm": "Soft Voting Ensemble (Random Forest + Gradient Boosting)",
            "samples": len(df),
            "test_accuracy": round(float(acc) * 100, 2),
            "cv_accuracy_mean": round(float(cv_scores.mean()) * 100, 2),
            "precision": round(float(prec) * 100, 2),
            "recall": round(float(rec) * 100, 2),
            "f1_score": round(float(f1) * 100, 2),
            "confusion_matrix": cm
        }
    }
    
    model_path = os.path.join(MODELS_DIR, "heart_model.joblib")
    joblib.dump(bundle, model_path)
    print(f"[Model 2] Heart Disease Model: Acc={acc*100:.2f}%, CV={cv_scores.mean()*100:.2f}% -> {model_path}", flush=True)
    return bundle["metrics"]


def train_diabetes_model():
    """Trains Diabetes Risk Predictor."""
    data_path = os.path.join(DATA_DIR, "diabetes.csv")
    df = pd.read_csv(data_path)
    
    feature_cols = ["Pregnancies", "Glucose", "BloodPressure", "SkinThickness", "Insulin", "BMI", "DiabetesPedigreeFunction", "Age"]
    X = df[feature_cols]
    y = df["Outcome"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    model = RandomForestClassifier(n_estimators=80, max_depth=6, random_state=42, n_jobs=1)
    model.fit(X_train_scaled, y_train)
    
    cv_scores = cross_val_score(model, scaler.transform(X), y, cv=5, scoring='accuracy', n_jobs=1)
    y_pred = model.predict(X_test_scaled)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    bundle = {
        "model": model,
        "scaler": scaler,
        "features": feature_cols,
        "metrics": {
            "name": "Diabetes Prediction Model",
            "algorithm": "Optimized Random Forest Classifier",
            "samples": len(df),
            "test_accuracy": round(float(acc) * 100, 2),
            "cv_accuracy_mean": round(float(cv_scores.mean()) * 100, 2),
            "precision": round(float(prec) * 100, 2),
            "recall": round(float(rec) * 100, 2),
            "f1_score": round(float(f1) * 100, 2),
            "confusion_matrix": cm
        }
    }
    
    model_path = os.path.join(MODELS_DIR, "diabetes_model.joblib")
    joblib.dump(bundle, model_path)
    print(f"[Model 3] Diabetes Model: Acc={acc*100:.2f}%, CV={cv_scores.mean()*100:.2f}% -> {model_path}", flush=True)
    return bundle["metrics"]


def train_kidney_model():
    """Trains Chronic Kidney Disease (CKD) Predictor."""
    data_path = os.path.join(DATA_DIR, "kidney_disease.csv")
    df = pd.read_csv(data_path)
    
    feature_cols = ["age", "bp", "al", "su", "bgr", "bu", "sc", "sod", "pot", "hemo", "htn", "dm"]
    X = df[feature_cols]
    y = df["classification"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    model = RandomForestClassifier(n_estimators=80, max_depth=6, random_state=42, n_jobs=1)
    model.fit(X_train_scaled, y_train)
    
    cv_scores = cross_val_score(model, scaler.transform(X), y, cv=5, scoring='accuracy', n_jobs=1)
    y_pred = model.predict(X_test_scaled)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    bundle = {
        "model": model,
        "scaler": scaler,
        "features": feature_cols,
        "metrics": {
            "name": "Chronic Kidney Disease Predictor",
            "algorithm": "Random Forest Classifier",
            "samples": len(df),
            "test_accuracy": round(float(acc) * 100, 2),
            "cv_accuracy_mean": round(float(cv_scores.mean()) * 100, 2),
            "precision": round(float(prec) * 100, 2),
            "recall": round(float(rec) * 100, 2),
            "f1_score": round(float(f1) * 100, 2),
            "confusion_matrix": cm
        }
    }
    
    model_path = os.path.join(MODELS_DIR, "kidney_model.joblib")
    joblib.dump(bundle, model_path)
    print(f"[Model 4] Kidney Model: Acc={acc*100:.2f}%, CV={cv_scores.mean()*100:.2f}% -> {model_path}", flush=True)
    return bundle["metrics"]


def train_liver_model():
    """Trains Liver Disease Risk Predictor."""
    data_path = os.path.join(DATA_DIR, "liver_disease.csv")
    df = pd.read_csv(data_path)
    
    feature_cols = ["Age", "Gender", "Total_Bilirubin", "Direct_Bilirubin", "Alkaline_Phosphotase",
                    "Alamine_Aminotransferase", "Aspartate_Aminotransferase", "Total_Protiens",
                    "Albumin", "Albumin_and_Globulin_Ratio"]
    X = df[feature_cols]
    y = df["Dataset"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    model = GradientBoostingClassifier(n_estimators=70, learning_rate=0.08, max_depth=3, random_state=42)
    model.fit(X_train_scaled, y_train)
    
    cv_scores = cross_val_score(model, scaler.transform(X), y, cv=5, scoring='accuracy', n_jobs=1)
    y_pred = model.predict(X_test_scaled)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    bundle = {
        "model": model,
        "scaler": scaler,
        "features": feature_cols,
        "metrics": {
            "name": "Liver Disease Diagnostic Model",
            "algorithm": "Gradient Boosting Classifier",
            "samples": len(df),
            "test_accuracy": round(float(acc) * 100, 2),
            "cv_accuracy_mean": round(float(cv_scores.mean()) * 100, 2),
            "precision": round(float(prec) * 100, 2),
            "recall": round(float(rec) * 100, 2),
            "f1_score": round(float(f1) * 100, 2),
            "confusion_matrix": cm
        }
    }
    
    model_path = os.path.join(MODELS_DIR, "liver_model.joblib")
    joblib.dump(bundle, model_path)
    print(f"[Model 5] Liver Model: Acc={acc*100:.2f}%, CV={cv_scores.mean()*100:.2f}% -> {model_path}", flush=True)
    return bundle["metrics"]


def train_parkinsons_model():
    """Trains Parkinson's Acoustic Biomarker Predictor."""
    data_path = os.path.join(DATA_DIR, "parkinsons.csv")
    df = pd.read_csv(data_path)
    
    feature_cols = ["MDVP_Fo_Hz", "MDVP_Fhi_Hz", "MDVP_Flo_Hz", "MDVP_Jitter_percent", "MDVP_Shimmer",
                    "HNR", "RPDE", "DFA", "spread1", "PPE"]
    X = df[feature_cols]
    y = df["status"]
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    model = RandomForestClassifier(n_estimators=80, max_depth=5, random_state=42, n_jobs=1)
    model.fit(X_train_scaled, y_train)
    
    cv_scores = cross_val_score(model, scaler.transform(X), y, cv=5, scoring='accuracy', n_jobs=1)
    y_pred = model.predict(X_test_scaled)
    
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, zero_division=0)
    rec = recall_score(y_test, y_pred, zero_division=0)
    f1 = f1_score(y_test, y_pred, zero_division=0)
    cm = confusion_matrix(y_test, y_pred).tolist()
    
    bundle = {
        "model": model,
        "scaler": scaler,
        "features": feature_cols,
        "metrics": {
            "name": "Parkinson's Acoustic Biomarker Model",
            "algorithm": "Random Forest Classifier",
            "samples": len(df),
            "test_accuracy": round(float(acc) * 100, 2),
            "cv_accuracy_mean": round(float(cv_scores.mean()) * 100, 2),
            "precision": round(float(prec) * 100, 2),
            "recall": round(float(rec) * 100, 2),
            "f1_score": round(float(f1) * 100, 2),
            "confusion_matrix": cm
        }
    }
    
    model_path = os.path.join(MODELS_DIR, "parkinsons_model.joblib")
    joblib.dump(bundle, model_path)
    print(f"[Model 6] Parkinson's Model: Acc={acc*100:.2f}%, CV={cv_scores.mean()*100:.2f}% -> {model_path}", flush=True)
    return bundle["metrics"]


def train_and_export_all():
    """Executes full training pipeline and saves a consolidated performance summary."""
    print("--- Starting Machine Learning Training Pipeline ---", flush=True)
    
    metrics_summary = {
        "symptoms": train_symptoms_model(),
        "heart": train_heart_model(),
        "diabetes": train_diabetes_model(),
        "kidney": train_kidney_model(),
        "liver": train_liver_model(),
        "parkinsons": train_parkinsons_model()
    }
    
    summary_path = os.path.join(MODELS_DIR, "metrics_summary.json")
    with open(summary_path, "w") as f:
        json.dump(metrics_summary, f, indent=2)
        
    print(f"\n[Success] All 6 models successfully trained and exported! Metrics summary -> {summary_path}", flush=True)


if __name__ == "__main__":
    train_and_export_all()
