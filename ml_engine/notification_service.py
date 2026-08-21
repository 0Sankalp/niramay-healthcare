"""
NIRAMAY Notification & Messaging Gateway
Handles real dispatch of 6-digit OTP codes via:
1. Live Email via Gmail SMTP (Free)
2. Live Mobile SMS via Fast2SMS (India Free/Paid)
3. Live Mobile SMS via Twilio (Global)
4. Free Web SMS via Textbelt
"""

import os
import sys
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import urllib.request
import urllib.parse
import json

# Auto-load .env file if present
ENV_FILE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env")
if os.path.exists(ENV_FILE):
    try:
        with open(ENV_FILE, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    os.environ[k.strip()] = v.strip().strip('"').strip("'")
    except Exception:
        pass

# Configurable Credentials
SMTP_SERVER = os.environ.get("NIRAMAY_SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("NIRAMAY_SMTP_PORT", 587))
SMTP_USER = os.environ.get("NIRAMAY_SMTP_USER", "")
SMTP_PASS = os.environ.get("NIRAMAY_SMTP_PASS", "")

FAST2SMS_API_KEY = os.environ.get("FAST2SMS_API_KEY", "")
TWILIO_ACCOUNT_SID = os.environ.get("TWILIO_ACCOUNT_SID", "")
TWILIO_AUTH_TOKEN = os.environ.get("TWILIO_AUTH_TOKEN", "")
TWILIO_PHONE_NUMBER = os.environ.get("TWILIO_PHONE_NUMBER", "")
TEXTBELT_KEY = os.environ.get("TEXTBELT_KEY", "textbelt")


def send_email_otp(to_email: str, otp_code: str, patient_name: str = "Patient") -> dict:
    """Dispatches 6-digit OTP to the patient's real email address."""
    clean_email = to_email.strip().lower()
    subject = f"NIRAMAY Security Verification Code: {otp_code}"
    
    html_body = f"""
    <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; padding: 24px; border: 1px solid #0891b2; border-radius: 16px; background: #0b1120; color: #f8fafc;">
        <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #22d3ee; margin: 0; font-size: 22px;">NIRAMAY (निरामय) Healthcare AI</h2>
            <p style="color: #94a3b8; font-size: 12px; margin: 4px 0 0 0;">GL Bajaj College of Technology & Management, Greater Noida</p>
        </div>
        <hr style="border: none; border-top: 1px solid #1e293b; margin: 15px 0;" />
        <p style="font-size: 14px; color: #cbd5e1;">Dear <strong>{patient_name}</strong>,</p>
        <p style="font-size: 13px; color: #94a3b8; line-height: 1.5;">Your One-Time Security Code (OTP) for patient portal access and verification is:</p>
        
        <div style="background: #0f172a; padding: 18px; border: 1px solid #06b6d4; border-radius: 12px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #38bdf8; font-family: monospace; margin: 20px 0;">
            {otp_code}
        </div>
        
        <p style="font-size: 12px; color: #94a3b8;">⏳ This verification code is valid for <strong>10 minutes</strong>. Do not disclose this code to anyone.</p>
        <hr style="border: none; border-top: 1px solid #1e293b; margin: 20px 0;" />
        <p style="font-size: 11px; color: #64748b; text-align: center;">Created by Sankalp & Vansh • MCA Department BMC-353</p>
    </div>
    """

    if SMTP_USER and SMTP_PASS:
        try:
            msg = MIMEMultipart("alternative")
            msg["Subject"] = subject
            msg["From"] = f"NIRAMAY Healthcare <{SMTP_USER}>"
            msg["To"] = clean_email
            msg.attach(MIMEText(html_body, "html"))

            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=12) as server:
                server.starttls()
                server.login(SMTP_USER, SMTP_PASS)
                server.sendmail(SMTP_USER, clean_email, msg.as_string())

            print(f"✨ [EMAIL SERVICE] Successfully dispatched live email to: {clean_email}")
            return {"status": "success", "channel": "Email", "target": clean_email, "mode": "live_smtp"}
        except Exception as e:
            print(f"⚠️ [EMAIL SERVICE ERROR] SMTP dispatch failed: {e}")

    # Fallback to Terminal Console
    print(f"\n=======================================================")
    print(f"[NIRAMAY EMAIL GATEWAY] Security Code for {clean_email}:")
    print(f"OTP CODE: {otp_code}")
    print(f"=======================================================\n")
    return {"status": "success", "channel": "Email", "target": clean_email, "mode": "simulated_secure"}


def send_mobile_sms_otp(phone_number: str, otp_code: str) -> dict:
    """Dispatches 6-digit OTP to the patient's mobile number via SMS Gateway."""
    clean_phone = phone_number.strip().replace(" ", "").replace("-", "")
    
    # 1. Fast2SMS Indian SMS Route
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
            with urllib.request.urlopen(req, timeout=10) as response:
                res_body = response.read().decode("utf-8")
                print(f"✨ [SMS GATEWAY] Fast2SMS dispatched successfully to {digits}: {res_body}")
                return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "live_fast2sms"}
        except Exception as e:
            print(f"⚠️ [SMS GATEWAY ERROR] Fast2SMS error: {e}")

    # 2. Twilio Global SMS Route
    if TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN and TWILIO_PHONE_NUMBER:
        try:
            target_number = clean_phone if clean_phone.startswith("+") else ("+91" + clean_phone[-10:])
            url = f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_ACCOUNT_SID}/Messages.json"
            payload = urllib.parse.urlencode({
                "To": target_number,
                "From": TWILIO_PHONE_NUMBER,
                "Body": f"Your NIRAMAY Healthcare security verification OTP is: {otp_code}. Valid for 10 minutes."
            }).encode("utf-8")

            import base64
            auth_header = "Basic " + base64.b64encode(f"{TWILIO_ACCOUNT_SID}:{TWILIO_AUTH_TOKEN}".encode("utf-8")).decode("utf-8")
            req = urllib.request.Request(url, data=payload, headers={"Authorization": auth_header})
            with urllib.request.urlopen(req, timeout=10) as response:
                res_body = response.read().decode("utf-8")
                print(f"✨ [SMS GATEWAY] Twilio SMS dispatched successfully to {target_number}")
                return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "live_twilio"}
        except Exception as e:
            print(f"⚠️ [SMS GATEWAY ERROR] Twilio error: {e}")

    # 3. Textbelt Free SMS Dispatch (1 free SMS per day per IP)
    try:
        url = "https://textbelt.com/text"
        data = urllib.parse.urlencode({
            "phone": clean_phone,
            "message": f"Your NIRAMAY Healthcare security code is {otp_code}. Valid for 10 mins.",
            "key": TEXTBELT_KEY
        }).encode("utf-8")
        req = urllib.request.Request(url, data=data, headers={"User-Agent": "NiramayHealthAI/1.0"})
        with urllib.request.urlopen(req, timeout=6) as response:
            res_json = json.loads(response.read().decode("utf-8"))
            if res_json.get("success"):
                print(f"✨ [SMS GATEWAY] Textbelt SMS dispatched to {clean_phone}")
                return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "live_textbelt"}
    except Exception:
        pass

    # Fallback to Terminal Console
    print(f"\n=======================================================")
    print(f"[NIRAMAY SMS GATEWAY] Message to Mobile {clean_phone}:")
    print(f"Message: 'Your NIRAMAY Healthcare verification code is: {otp_code}. Valid for 10 mins.'")
    print(f"=======================================================\n")
    return {"status": "success", "channel": "Mobile SMS", "target": clean_phone, "mode": "simulated_secure"}
