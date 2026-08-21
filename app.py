"""
NIRAMAY - Healthcare AI & Clinical Decision Support Suite
Created by Sankalp & Vansh | GL Bajaj College of Technology and Management
"""

import os
import sys
import json
from flask import Flask, render_template, request, jsonify, session

# Add project root directory to path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from ml_engine.predictor import predictor
from ml_engine.clinical_knowledge import get_disease_info, CLINICAL_DATA
from ml_engine.db_manager import (
    register_patient_with_password,
    authenticate_patient,
    create_otp,
    verify_otp_code,
    reset_patient_password,
    authenticate_or_register_google,
    verify_creator_login,
    record_diagnostic_history,
    get_patient_history,
    get_admin_stats
)

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["SECRET_KEY"] = "niramay-health-glbajaj-sankalp-vansh-2026"


@app.route("/")
def index():
    """Renders the NIRAMAY clinical dashboard."""
    return render_template("index.html")


@app.route("/api/creators", methods=["GET"])
def get_creators():
    """Returns project development credits and college affiliation."""
    return jsonify({
        "status": "success",
        "project": "NIRAMAY Healthcare AI",
        "institution": "GL Bajaj College of Technology and Management",
        "creators": [
            {
                "name": "Sankalp",
                "role": "Lead AI Developer & System Architect",
                "college": "GL Bajaj College of Technology and Management",
                "email": "sankalp@glbajaj.ac.in"
            },
            {
                "name": "Vansh",
                "role": "Lead ML Engineer & Full Stack Developer",
                "college": "GL Bajaj College of Technology and Management",
                "email": "vansh@glbajaj.ac.in"
            }
        ]
    })


# Authentication Endpoints
@app.route("/api/auth/patient/register", methods=["POST"])
def patient_register():
    """Patient registration with secure 8+ character password."""
    try:
        data = request.get_json(force=True) or {}
        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        phone = data.get("phone", "").strip()
        age = int(data.get("age", 23))
        gender = data.get("gender", "Male").strip()
        password = data.get("password", "").strip()

        if not name or not email or not phone or not password:
            return jsonify({"status": "error", "message": "All fields (Name, Email, Phone, Password) are required."}), 400

        if len(password) < 8:
            return jsonify({"status": "error", "message": "Password must be at least 8 characters long."}), 400

        patient = register_patient_with_password(name, email, phone, age, gender, password)
        session["user_type"] = "patient"
        session["user_id"] = patient["user_id"]
        session["patient_name"] = patient["name"]

        return jsonify({
            "status": "success",
            "patient": patient,
            "message": f"Account created! Welcome, {patient['name']}. Your unique User ID is {patient['user_id']}."
        })
    except ValueError as ve:
        return jsonify({"status": "error", "message": str(ve)}), 400
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/auth/patient/login", methods=["POST"])
def patient_login():
    """Patient password login by email, phone, or User ID."""
    try:
        data = request.get_json(force=True) or {}
        identifier = data.get("identifier", "").strip()
        password = data.get("password", "").strip()

        if not identifier or not password:
            return jsonify({"status": "error", "message": "Email/Phone/User ID and Password are required."}), 400

        patient = authenticate_patient(identifier, password)
        if not patient:
            return jsonify({"status": "error", "message": "Invalid login credentials. Check password or use 'Forgot Password'."}), 401

        session["user_type"] = "patient"
        session["user_id"] = patient["user_id"]
        session["patient_name"] = patient["name"]

        return jsonify({
            "status": "success",
            "patient": patient,
            "message": f"Welcome back, {patient['name']}!"
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


from ml_engine.notification_service import send_email_otp, send_mobile_sms_otp


@app.route("/api/auth/patient/send-otp", methods=["POST"])
def send_otp():
    """Generates and dispatches a 6-digit OTP to mobile or email."""
    try:
        data = request.get_json(force=True) or {}
        identifier = data.get("identifier", "").strip()
        channel = data.get("channel", "mobile").strip().lower()  # "email" or "mobile"
        purpose = data.get("purpose", "verification").strip()

        if not identifier:
            return jsonify({"status": "error", "message": "Email or Mobile Phone number is required to send OTP."}), 400

        otp_code = create_otp(identifier, purpose)
        channel_label = "Mobile SMS" if channel == "mobile" or ("@" not in identifier and not channel == "email") else "Email"

        if channel_label == "Email":
            send_email_otp(identifier, otp_code)
        else:
            send_mobile_sms_otp(identifier, otp_code)

        return jsonify({
            "status": "success",
            "identifier": identifier,
            "channel": channel_label,
            "message": f"A 6-digit verification code has been dispatched via {channel_label} to {identifier}. Please check your phone/email inbox."
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/auth/patient/verify-otp", methods=["POST"])
def verify_otp():
    """Validates submitted 6-digit OTP."""
    try:
        data = request.get_json(force=True) or {}
        identifier = data.get("identifier", "").strip()
        otp_code = data.get("otp_code", "").strip()

        if not identifier or not otp_code:
            return jsonify({"status": "error", "message": "Identifier and OTP code are required."}), 400

        is_valid = verify_otp_code(identifier, otp_code)
        if not is_valid:
            return jsonify({"status": "error", "message": "Invalid or expired OTP code. Please enter the correct 6-digit code."}), 400

        return jsonify({
            "status": "success",
            "message": "OTP verified successfully."
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/auth/patient/reset-password", methods=["POST"])
def reset_password():
    """Resets patient password after OTP verification (minimum 8 characters)."""
    try:
        data = request.get_json(force=True) or {}
        identifier = data.get("identifier", "").strip()
        new_password = data.get("new_password", "").strip()

        if not identifier or not new_password:
            return jsonify({"status": "error", "message": "Identifier and new password are required."}), 400

        if len(new_password) < 8:
            return jsonify({"status": "error", "message": "Password must be at least 8 characters long."}), 400

        patient = reset_patient_password(identifier, new_password)
        return jsonify({
            "status": "success",
            "message": "Password successfully updated! You can now log in with your new password.",
            "patient": patient
        })
    except ValueError as ve:
        return jsonify({"status": "error", "message": str(ve)}), 400
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/auth/patient/google", methods=["POST"])
def google_auth():
    """One-Click Google / Gmail Sign-In handler."""
    try:
        data = request.get_json(force=True) or {}
        name = data.get("name", "Google User").strip()
        email = data.get("email", "").strip()
        age = int(data.get("age", 23))
        gender = data.get("gender", "Male").strip()

        if not email:
            return jsonify({"status": "error", "message": "Google email address is required."}), 400

        patient, is_new = authenticate_or_register_google(name, email, age, gender)
        session["user_type"] = "patient"
        session["user_id"] = patient["user_id"]
        session["patient_name"] = patient["name"]

        return jsonify({
            "status": "success",
            "is_new": is_new,
            "patient": patient,
            "message": f"Successfully signed in with Google as {patient['name']}!"
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/auth/creator", methods=["POST"])
def auth_creator():
    """Creator login for Sankalp and Vansh."""
    try:
        data = request.get_json(force=True) or {}
        email = data.get("email", "").strip()
        pin = data.get("pin", "").strip()

        if not email or not pin:
            return jsonify({"status": "error", "message": "Email and Security PIN are required."}), 400

        creator = verify_creator_login(email, pin)
        if not creator:
            return jsonify({"status": "error", "message": "Invalid Creator credentials or security PIN."}), 401

        session["user_type"] = "creator"
        session["creator_name"] = creator["name"]

        return jsonify({
            "status": "success",
            "creator": creator,
            "message": f"Welcome back, {creator['name']} ({creator['role']})!"
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/patient/history", methods=["GET"])
def fetch_history():
    """Fetches past diagnostic history for a given patient User ID."""
    user_id = request.args.get("user_id") or session.get("user_id")
    if not user_id:
        return jsonify({"status": "success", "history": []})
    history = get_patient_history(user_id)
    return jsonify({"status": "success", "history": history})


@app.route("/api/admin/dashboard", methods=["GET"])
def fetch_admin_stats():
    """Fetches creator dashboard statistics."""
    stats = get_admin_stats()
    return jsonify({"status": "success", "data": stats})


# Diagnostic Endpoints
@app.route("/api/symptoms", methods=["GET"])
def get_symptoms():
    """Returns all supported symptoms with human-readable labels and anatomical categories."""
    try:
        symptoms = predictor.get_all_symptoms()
        return jsonify({"status": "success", "count": len(symptoms), "symptoms": symptoms})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/predict/symptoms", methods=["POST"])
def predict_symptoms():
    """Predicts disease from selected symptoms."""
    try:
        data = request.get_json(force=True) or {}
        symptoms = data.get("symptoms", [])
        user_id = data.get("user_id", "GUEST")
        patient_name = data.get("patient_name", "Anonymous Patient")
        patient_age = int(data.get("patient_age", 23))
        patient_gender = data.get("patient_gender", "Male")

        if not symptoms or not isinstance(symptoms, list):
            return jsonify({"status": "error", "message": "Please select at least one symptom."}), 400

        result = predictor.predict_symptoms(symptoms)

        # Record diagnostic history
        record_diagnostic_history(
            user_id, patient_name, patient_age, patient_gender,
            "Symptom Diagnostic", result["predicted_disease"],
            result["confidence"], result["clinical_info"]["severity"]
        )

        return jsonify({"status": "success", "data": result})
    except ValueError as ve:
        return jsonify({"status": "error", "message": str(ve)}), 400
    except Exception as e:
        return jsonify({"status": "error", "message": f"Diagnostic prediction error: {str(e)}"}), 500


@app.route("/api/predict/heart", methods=["POST"])
def predict_heart():
    """Predicts Cardiovascular / Heart Disease risk."""
    try:
        data = request.get_json(force=True) or {}
        user_id = data.get("user_id", "GUEST")
        patient_name = data.get("patient_name", "Anonymous Patient")
        patient_age = int(data.get("age", data.get("patient_age", 23)))
        patient_gender = "Male" if str(data.get("sex", "1")) == "1" else "Female"

        result = predictor.predict_heart(data)

        record_diagnostic_history(
            user_id, patient_name, patient_age, patient_gender,
            "Heart Disease", f"Cardiovascular Risk ({result['risk_level']})",
            result["probability"], result["risk_level"]
        )

        return jsonify({"status": "success", "data": result})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400


@app.route("/api/predict/diabetes", methods=["POST"])
def predict_diabetes():
    """Predicts Diabetes risk."""
    try:
        data = request.get_json(force=True) or {}
        user_id = data.get("user_id", "GUEST")
        patient_name = data.get("patient_name", "Anonymous Patient")
        patient_age = int(data.get("Age", data.get("patient_age", 23)))
        patient_gender = data.get("patient_gender", "Not Specified")

        result = predictor.predict_diabetes(data)

        record_diagnostic_history(
            user_id, patient_name, patient_age, patient_gender,
            "Diabetes Mellitus", f"Glycemic Risk ({result['risk_level']})",
            result["probability"], result["risk_level"]
        )

        return jsonify({"status": "success", "data": result})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400


@app.route("/api/predict/kidney", methods=["POST"])
def predict_kidney():
    """Predicts Chronic Kidney Disease risk."""
    try:
        data = request.get_json(force=True) or {}
        user_id = data.get("user_id", "GUEST")
        patient_name = data.get("patient_name", "Anonymous Patient")
        patient_age = int(data.get("age", data.get("patient_age", 23)))
        patient_gender = data.get("patient_gender", "Not Specified")

        result = predictor.predict_kidney(data)

        record_diagnostic_history(
            user_id, patient_name, patient_age, patient_gender,
            "Chronic Kidney Disease", f"Renal Risk ({result['risk_level']})",
            result["probability"], result["risk_level"]
        )

        return jsonify({"status": "success", "data": result})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400


@app.route("/api/predict/liver", methods=["POST"])
def predict_liver():
    """Predicts Liver Disease risk."""
    try:
        data = request.get_json(force=True) or {}
        user_id = data.get("user_id", "GUEST")
        patient_name = data.get("patient_name", "Anonymous Patient")
        patient_age = int(data.get("Age", data.get("patient_age", 23)))
        patient_gender = "Male" if str(data.get("Gender", "1")) == "1" else "Female"

        result = predictor.predict_liver(data)

        record_diagnostic_history(
            user_id, patient_name, patient_age, patient_gender,
            "Liver Disease", f"Hepatic Risk ({result['risk_level']})",
            result["probability"], result["risk_level"]
        )

        return jsonify({"status": "success", "data": result})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400


@app.route("/api/predict/parkinsons", methods=["POST"])
def predict_parkinsons():
    """Predicts Parkinson's Disease risk from vocal biomarkers."""
    try:
        data = request.get_json(force=True) or {}
        user_id = data.get("user_id", "GUEST")
        patient_name = data.get("patient_name", "Anonymous Patient")
        patient_age = int(data.get("patient_age", 45))
        patient_gender = data.get("patient_gender", "Not Specified")

        result = predictor.predict_parkinsons(data)

        record_diagnostic_history(
            user_id, patient_name, patient_age, patient_gender,
            "Parkinson's Disease", result["risk_level"],
            result["probability"], result["risk_level"]
        )

        return jsonify({"status": "success", "data": result})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400


@app.route("/api/metrics", methods=["GET"])
def get_metrics():
    """Returns algorithm model information."""
    try:
        summary = predictor.get_metrics_summary()
        return jsonify({"status": "success", "data": summary})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


@app.route("/api/chat", methods=["POST"])
def health_assistant():
    """AI Health Assistant providing instant triage advice and symptom explanations."""
    try:
        data = request.get_json(force=True) or {}
        message = data.get("message", "").strip().lower()

        if not message:
            return jsonify({"status": "error", "message": "Message is required."}), 400

        reply = generate_health_advice(message)
        return jsonify({"status": "success", "reply": reply})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


def generate_health_advice(query: str) -> dict:
    """Generates context-aware clinical advice, first-aid, or symptom clarification."""
    q = query.lower()

    if any(k in q for k in ["chest pain", "heart attack", "can't breathe", "stroke", "unconscious", "heavy bleeding", "severe trauma"]):
        return {
            "type": "emergency",
            "title": "🚨 Urgent Medical Emergency Warning",
            "content": "The symptoms you described may indicate a life-threatening medical emergency. **Call emergency services (911 / 112) or proceed to the nearest emergency room immediately.**",
            "actions": [
                "Sit or lie down in a comfortable semi-upright posture",
                "Do not drive yourself to the hospital",
                "If chest pain is suspected cardiac, chew one 300mg soluble Aspirin if not allergic",
                "Keep airways clear and stay calm while emergency assistance is en route"
            ]
        }

    for disease_name, info in CLINICAL_DATA.items():
        if disease_name.lower() in q or disease_name.lower().replace(" ", "") in q.replace(" ", ""):
            return {
                "type": "disease_info",
                "title": f"Medical Summary: {disease_name}",
                "content": info["description"],
                "severity": info["severity"],
                "specialist": info["specialist"],
                "actions": info["precautions"],
                "diet": info["diet"]["recommended"][:3],
                "medications": info.get("medications", [])
            }

    if any(k in q for k in ["diet", "food", "eat", "nutrition", "weight", "cholesterol", "sugar"]):
        return {
            "type": "lifestyle",
            "title": "🥗 Preventive Nutrition & Metabolic Health",
            "content": "A balanced, nutrient-dense diet is the cornerstone of chronic disease prevention and longevity.",
            "actions": [
                "Focus on whole grains, high-fiber legumes, and colorful vegetables",
                "Incorporate healthy fats like extra virgin olive oil, nuts, and omega-3 seeds",
                "Restrict ultra-processed foods, refined sugars, and high-sodium packaged snacks",
                "Drink at least 2.5 to 3 liters of clean water daily"
            ]
        }

    if any(k in q for k in ["fever", "cold", "cough", "flu", "headache", "throat"]):
        return {
            "type": "general_care",
            "title": "🌡️ Upper Respiratory & Fever Care Guide",
            "content": "For mild viral or respiratory symptoms, self-care measures and hydration promote natural recovery.",
            "actions": [
                "Stay well-hydrated with warm broths, herbal teas, and electrolyte water",
                "Perform steam inhalation twice daily and gargle with warm salt water",
                "Get at least 8 hours of restful sleep",
                "Consult a physician if fever persists above 102°F (39°C) for more than 48 hours"
            ]
        }

    return {
        "type": "general_advisor",
        "title": "🩺 NIRAMAY Clinical Health Assistant",
        "content": "Welcome to NIRAMAY Healthcare AI developed by Sankalp & Vansh at GL Bajaj College of Technology and Management. Ask me about symptoms, disease precautions, dietary suggestions, or use our diagnostic modules.",
        "actions": [
            "Select symptoms in the 'Symptom Diagnostic Suite' to run multi-disease analysis",
            "Use dedicated calculators for Heart, Diabetes, Kidney, Liver, or Parkinson's analysis",
            "Generate and download a comprehensive Clinical Summary Report"
        ]
    }


if __name__ == "__main__":
    print("Starting NIRAMAY Healthcare AI Server on http://127.0.0.1:5000")
    app.run(host="0.0.0.0", port=5000, debug=False)
