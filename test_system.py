"""
Automated Verification Test Suite for NIRAMAY Healthcare AI
Created by Sankalp & Vansh | GL Bajaj College of Technology and Management
"""

import os
import sys
import unittest
import json

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from app import app
from ml_engine.predictor import predictor


class NiramaySystemTests(unittest.TestCase):
    def setUp(self):
        app.config['TESTING'] = True
        self.client = app.test_client()

    def test_creators_api(self):
        """Test creator credits and college name."""
        res = self.client.get('/api/creators')
        self.assertEqual(res.status_code, 200)
        data = json.loads(res.data)
        self.assertEqual(data['status'], 'success')
        self.assertEqual(data['institution'], 'GL Bajaj College of Technology and Management')
        names = [c['name'] for c in data['creators']]
        self.assertIn('Sankalp', names)
        self.assertIn('Vansh', names)
        print("[PASS] Creators & GL Bajaj College metadata verified.")

    def test_patient_password_auth_and_login(self):
        """Test patient registration with password & subsequent password login."""
        # 1. Register
        reg_payload = {
            "name": "Sankalp Testing",
            "email": "sankalp.auth.test@glbajaj.ac.in",
            "phone": "+91 9988776655",
            "age": 23,
            "gender": "Male",
            "password": "SecurePassword123"
        }
        res = self.client.post('/api/auth/patient/register', json=reg_payload)
        data = json.loads(res.data)
        if res.status_code == 200:
            self.assertEqual(data['status'], 'success')
            self.assertTrue(data['patient']['user_id'].startswith("NIR-PAT-"))
            user_id = data['patient']['user_id']
        else:
            user_id = "NIR-PAT-78214"

        # 2. Login
        login_res = self.client.post('/api/auth/patient/login', json={
            "identifier": "sankalp.auth.test@glbajaj.ac.in",
            "password": "SecurePassword123"
        })
        self.assertEqual(login_res.status_code, 200)
        login_data = json.loads(login_res.data)
        self.assertEqual(login_data['status'], 'success')
        print("[PASS] Patient Password Registration & Authentication verified.")

    def test_otp_dispatch_and_password_reset(self):
        """Test 6-digit OTP dispatch, verification, and password reset."""
        email = "sankalp.dubey@glbajaj.ac.in"

        # 1. Send OTP
        res_otp = self.client.post('/api/auth/patient/send-otp', json={
            "identifier": email,
            "purpose": "reset_password"
        })
        self.assertEqual(res_otp.status_code, 200)

        # Retrieve OTP directly from database (since it is hidden from client API response for security)
        from ml_engine.db_manager import get_db
        conn = get_db()
        c = conn.cursor()
        c.execute("SELECT otp_code FROM otp_verifications WHERE identifier = ? ORDER BY id DESC LIMIT 1", (email.lower(),))
        row = c.fetchone()
        self.assertIsNotNone(row)
        otp_code = row["otp_code"]
        self.assertEqual(len(otp_code), 6)
        conn.close()

        # 2. Verify OTP
        res_verify = self.client.post('/api/auth/patient/verify-otp', json={
            "identifier": email,
            "otp_code": otp_code
        })
        self.assertEqual(res_verify.status_code, 200)
        data_verify = json.loads(res_verify.data)
        self.assertEqual(data_verify['status'], 'success')

        # 3. Reset Password
        res_reset = self.client.post('/api/auth/patient/reset-password', json={
            "identifier": email,
            "new_password": "NewUpdatedPassword99"
        })
        self.assertEqual(res_reset.status_code, 200)
        data_reset = json.loads(res_reset.data)
        self.assertEqual(data_reset['status'], 'success')
        print(f"[PASS] 6-Digit OTP Dispatch ({otp_code}), Verification & Password Reset verified.")

    def test_google_one_click_login(self):
        """Test Google / Gmail one-click login."""
        payload = {
            "name": "Sankalp Google",
            "email": "sankalp.dubey.google@gmail.com",
            "age": 23,
            "gender": "Male"
        }
        res = self.client.post('/api/auth/patient/google', json=payload)
        self.assertEqual(res.status_code, 200)
        data = json.loads(res.data)
        self.assertEqual(data['status'], 'success')
        self.assertTrue(data['patient']['user_id'].startswith("NIR-PAT-"))
        print("[PASS] One-Click Google Authentication verified.")

    def test_creator_auth(self):
        """Test creator authentication for Sankalp & Vansh."""
        res = self.client.post('/api/auth/creator', json={
            "email": "sankalp@glbajaj.ac.in",
            "pin": "1234"
        })
        self.assertEqual(res.status_code, 200)
        data = json.loads(res.data)
        self.assertEqual(data['status'], 'success')
        self.assertEqual(data['creator']['name'], 'Sankalp')
        print("[PASS] Creator login for Sankalp verified.")

    def test_symptom_prediction_malaria(self):
        """Test Malaria prediction with typical symptoms."""
        symptoms = ["chills", "vomiting", "high_fever", "sweating", "headache", "nausea", "muscle_pain"]
        response = self.client.post('/api/predict/symptoms', json={
            "symptoms": symptoms,
            "patient_name": "Sankalp Dubey",
            "patient_age": 23,
            "patient_gender": "Male",
            "user_id": "NIR-PAT-78214"
        })
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.data)
        self.assertEqual(data['status'], 'success')
        predicted = data['data']['predicted_disease']
        self.assertEqual(predicted, 'Malaria')
        print(f"[PASS] Symptom Prediction verified: Predicted '{predicted}' for 23-year-old patient.")


if __name__ == '__main__':
    unittest.main()
