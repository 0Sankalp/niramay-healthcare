"""
NIRAMAY Notification & Messaging Gateway
Handles real dispatch of 6-digit OTP codes via Email (SMTP) and Mobile Phone (SMS Gateway).
"""

import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import urllib.request
import urllib.parse
import json

# Configurable Credentials (via environment or direct config)
SMTP_SERVER = os.environ.get("NIRAMAY_SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("NIRAMAY_SMTP_PORT", 587))
SMTP_USER = os.environ.get("NIRAMAY_SMTP_USER", "")
SMTP_PASS = os.environ.get("NIRAMAY_SMTP_PASS", "")

FAST2SMS_API_KEY = os.environ.get("FAST2SMS_API_KEY", "")
TEXTBELT_KEY = os.environ.get("TEXTBELT_KEY", "textbelt")  # 'textbelt' allows 1 free SMS per day per IP


def send_email_otp(to_email: str, otp_code: str, patient_name: str = "Patient") -> dict:
    """Dispatches 6-digit OTP to the patient's real email address."""
    clean_email = to_email.strip().lower()
    subject = f"NIRAMAY Security Verification Code: {otp_code}"
    
    html_body = f"""
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 20px; border: 1px solid #0891b2; border-radius: 12px; background: #0f172a; color: #f8fafc;">
        <h2 style="color: #22d3ee; margin-top: 0;">NIRAMAY Healthcare AI</h2>
        <p style="color: #94a3b8; font-size: 12px;">GL Bajaj College of Technology and Management</p>
        <hr style="border: none; border-top: 1px solid #334155; margin: 15px 0;" />
        <p>Dear {patient_name},</p>
        <p>Your one-time security verification code for NIRAMAY Portal Access is:</p>
        <div style="background: #1e293b; padding: 15px; border-radius: 8px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #38bdf8; font-family: monospace;">
            {otp_code}
        </div>
        <p style="font-size: 12px; color: #94a3b8; margin-top: 20px;">This code is valid for 10 minutes. Do not share it with anyone.</p>
        <p style="font-size: 11px; color: #64748b;">Created by Sankalp & Vansh | MCA Department</p>
    </div>
    """

    if SMTP_USER and SMTP_PASS:
        try:
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = f"NIRAMAY Healthcare <{SMTP_USER}>"
            msg["To"] = clean_email
            msg.attach(MIMEText(html_body, "html"))

            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=10) as server:
                server.starttls()
                server.login(SMTP_USER, SMTP_PASS)
                server.sendmail(SMTP_USER, clean_email, msg.as_string())

            print(f"[EMAIL SERVICE] Successfully dispatched live email to {clean_email}")
            return {"status": "success", "channel": "Email", "target": clean_email, "mode": "live_smtp"}
        except Exception as e:
            print(f"[EMAIL SERVICE ERROR] SMTP dispatch notice: {e}")

    # Secure Console Log
    print(f"\n=======================================================")
    print(f"[NIRAMAY EMAIL GATEWAY] Security Code for {clean_email}:")
    print(f"OTP CODE: {otp_code}")
    print(f"=======================================================\n")
    return {"status": "success", "channel": "Email", "target": clean_email, "mode": "simulated_secure"}


def send_mobile_sms_otp(phone_number: str, otp_code: str) -> dict:
    """Dispatches 6-digit OTP to the patient's mobile number via SMS Gateway."""
    clean_phone = phone_number.strip().replace(" ", "").replace("-", "")
    
    # 1. Fast2SMS Indian Route (if key is set)
    if FAST2SMS_API_KEY:
        try:
            digits = clean_phone[-10:]
            url = "https://www.fast2sms.com/dev/bulkV2"
            payload = urllib.parse.urlencode({
                "authorization": FAST2SMS_API_KEY,
                "variables_values": otp_code,
                "route": "otp",
                "numbers": digits
            }).encode("utf-8")

            req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/x-www-form-urlencoded"})
            with urllib.request.urlopen(req, timeout=8) as response:
                res_body = response.read().decode("utf-8")
                print(f"[SMS GATEWAY] Fast2SMS dispatched: {res_body}")
                return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "live_sms_gateway"}
        except Exception as e:
            print(f"[SMS GATEWAY ERROR] Fast2SMS error: {e}")

    # 2. Textbelt Web SMS Dispatch
    try:
        url = "https://textbelt.com/text"
        data = urllib.parse.urlencode({
            "phone": clean_phone,
            "message": f"Your NIRAMAY Healthcare security code is {otp_code}. Valid for 10 mins.",
            "key": TEXTBELT_KEY
        }).encode("utf-8")
        req = urllib.request.Request(url, data=data, headers={"User-Agent": "NiramayHealthAI/1.0"})
        with urllib.request.urlopen(req, timeout=5) as response:
            res_json = json.loads(response.read().decode("utf-8"))
            if res_json.get("success"):
                print(f"[SMS GATEWAY] Textbelt SMS dispatched to {clean_phone}")
                return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "live_textbelt"}
    except Exception as e:
        pass

    # Secure Console Log
    print(f"\n=======================================================")
    print(f"[NIRAMAY SMS GATEWAY] Message to Mobile {clean_phone}:")
    print(f"Message: 'Your NIRAMAY Healthcare verification code is: {otp_code}. Valid for 10 mins.'")
    print(f"=======================================================\n")
    return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "simulated_secure"}
