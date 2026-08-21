"""
NIRAMAY Healthcare AI - Enhanced User, Security & OTP Database Manager
Supports:
- Password hashing & secure patient authentication
- Email/SMS 6-digit OTP generation and verification for registration & password reset
- One-Click Google Sign-In
- Creator authentication (Sankalp & Vansh)
- Historical diagnostic session persistence
"""

import os
import sqlite3
import random
import hashlib
import time
from datetime import datetime, timedelta

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "niramay.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def hash_password(password: str) -> str:
    """Computes SHA-256 hash with salt for secure password storage."""
    salt = "niramay_secure_salt_2026"
    return hashlib.sha256((password + salt).encode("utf-8")).hexdigest()


def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # Patients table with password and google auth support
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS patients (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT NOT NULL,
            age INTEGER DEFAULT 23,
            gender TEXT DEFAULT 'Male',
            password_hash TEXT,
            auth_provider TEXT DEFAULT 'local',
            is_verified INTEGER DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Schema migrations for existing databases
    cursor.execute("PRAGMA table_info(patients)")
    columns = [row["name"] for row in cursor.fetchall()]
    if "password_hash" not in columns:
        cursor.execute("ALTER TABLE patients ADD COLUMN password_hash TEXT")
    if "auth_provider" not in columns:
        cursor.execute("ALTER TABLE patients ADD COLUMN auth_provider TEXT DEFAULT 'local'")
    if "is_verified" not in columns:
        cursor.execute("ALTER TABLE patients ADD COLUMN is_verified INTEGER DEFAULT 1")

    # OTP verification table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS otp_verifications (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            identifier TEXT NOT NULL,
            otp_code TEXT NOT NULL,
            purpose TEXT NOT NULL,
            expires_at REAL NOT NULL,
            is_used INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Creators / Team table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS creators (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            role TEXT NOT NULL,
            college TEXT NOT NULL,
            pin TEXT NOT NULL
        )
    """)

    # Diagnostic records history
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS diagnostic_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            patient_user_id TEXT,
            patient_name TEXT,
            patient_age INTEGER,
            patient_gender TEXT,
            condition_type TEXT,
            primary_finding TEXT,
            risk_score REAL,
            severity TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Pre-seed Creators: Sankalp & Vansh
    cursor.execute("SELECT COUNT(*) as cnt FROM creators")
    if cursor.fetchone()["cnt"] == 0:
        creators_data = [
            ("Sankalp", "sankalp@glbajaj.ac.in", "Lead AI Developer & System Architect", "GL Bajaj College of Technology and Management", "1234"),
            ("Vansh", "vansh@glbajaj.ac.in", "Lead ML Engineer & Full Stack Developer", "GL Bajaj College of Technology and Management", "1234")
        ]
        cursor.executemany("INSERT INTO creators (name, email, role, college, pin) VALUES (?, ?, ?, ?, ?)", creators_data)

    # Pre-seed sample default patient with password "123456"
    cursor.execute("SELECT COUNT(*) as cnt FROM patients WHERE email = 'sankalp.dubey@glbajaj.ac.in'")
    if cursor.fetchone()["cnt"] == 0:
        cursor.execute("""
            INSERT INTO patients (user_id, name, email, phone, age, gender, password_hash, auth_provider)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, ("NIR-PAT-78214", "Sankalp Dubey", "sankalp.dubey@glbajaj.ac.in", "+91 9876543210", 23, "Male", hash_password("123456"), "local"))

    conn.commit()
    conn.close()


def generate_patient_id():
    """Generates unique formatted User ID: NIR-PAT-XXXXX"""
    suffix = random.randint(10000, 99999)
    return f"NIR-PAT-{suffix}"


def create_otp(identifier: str, purpose: str = "login_or_reset") -> str:
    """Generates a 6-digit OTP code valid for 10 minutes."""
    otp_code = str(random.randint(100000, 999999))
    expires_at = time.time() + 600  # 10 minutes
    conn = get_db()
    cursor = conn.cursor()

    # Invalidate previous OTPs for this identifier
    cursor.execute("UPDATE otp_verifications SET is_used = 1 WHERE identifier = ?", (identifier.strip().lower(),))

    cursor.execute("""
        INSERT INTO otp_verifications (identifier, otp_code, purpose, expires_at, is_used)
        VALUES (?, ?, ?, ?, 0)
    """, (identifier.strip().lower(), otp_code, purpose, expires_at))

    conn.commit()
    conn.close()
    return otp_code


def verify_otp_code(identifier: str, otp_code: str) -> bool:
    """Verifies a submitted OTP code."""
    conn = get_db()
    cursor = conn.cursor()
    now = time.time()

    cursor.execute("""
        SELECT * FROM otp_verifications
        WHERE identifier = ? AND otp_code = ? AND is_used = 0 AND expires_at > ?
        ORDER BY id DESC LIMIT 1
    """, (identifier.strip().lower(), otp_code.strip(), now))

    record = cursor.fetchone()
    if record:
        cursor.execute("UPDATE otp_verifications SET is_used = 1 WHERE id = ?", (record["id"],))
        conn.commit()
        conn.close()
        return True

    conn.close()
    return False


def register_patient_with_password(name, email, phone, age, gender, password):
    """Registers a new patient with secure password (minimum 8 characters)."""
    conn = get_db()
    cursor = conn.cursor()

    email_clean = email.strip().lower()
    phone_clean = phone.strip()

    if len(password.strip()) < 8:
        raise ValueError("Password must be at least 8 characters long.")

    cursor.execute("SELECT * FROM patients WHERE email = ?", (email_clean,))
    if cursor.fetchone():
        conn.close()
        raise ValueError("An account with this email address already exists. Please login.")

    user_id = generate_patient_id()
    while True:
        cursor.execute("SELECT id FROM patients WHERE user_id = ?", (user_id,))
        if not cursor.fetchone():
            break
        user_id = generate_patient_id()

    pwd_hash = hash_password(password)

    cursor.execute("""
        INSERT INTO patients (user_id, name, email, phone, age, gender, password_hash, auth_provider)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'local')
    """, (user_id, name.strip(), email_clean, phone_clean, int(age), gender.strip(), pwd_hash))

    conn.commit()
    cursor.execute("SELECT * FROM patients WHERE user_id = ?", (user_id,))
    patient = dict(cursor.fetchone())
    conn.close()
    return patient


def authenticate_patient(identifier, password):
    """Authenticates patient via email, phone, or User ID with password."""
    conn = get_db()
    cursor = conn.cursor()
    ident = identifier.strip().lower()
    pwd_hash = hash_password(password)

    cursor.execute("""
        SELECT * FROM patients
        WHERE (LOWER(email) = ? OR phone = ? OR LOWER(user_id) = ?) AND password_hash = ?
    """, (ident, identifier.strip(), ident, pwd_hash))

    patient = cursor.fetchone()
    conn.close()
    if patient:
        return dict(patient)
    return None


def reset_patient_password(identifier, new_password):
    """Resets patient password after successful OTP verification (minimum 8 characters)."""
    if len(new_password.strip()) < 8:
        raise ValueError("Password must be at least 8 characters long.")

    conn = get_db()
    cursor = conn.cursor()
    ident = identifier.strip().lower()
    pwd_hash = hash_password(new_password)

    cursor.execute("""
        UPDATE patients SET password_hash = ?
        WHERE LOWER(email) = ? OR phone = ? OR LOWER(user_id) = ?
    """, (pwd_hash, ident, identifier.strip(), ident))

    if cursor.rowcount == 0:
        conn.close()
        raise ValueError("Patient account not found.")

    conn.commit()
    cursor.execute("SELECT * FROM patients WHERE LOWER(email) = ? OR phone = ? OR LOWER(user_id) = ?", (ident, identifier.strip(), ident))
    patient = dict(cursor.fetchone())
    conn.close()
    return patient


def authenticate_or_register_google(name, email, age=23, gender="Male"):
    """Quick Google Sign-In handler."""
    conn = get_db()
    cursor = conn.cursor()
    email_clean = email.strip().lower()

    cursor.execute("SELECT * FROM patients WHERE LOWER(email) = ?", (email_clean,))
    existing = cursor.fetchone()

    if existing:
        patient = dict(existing)
        conn.close()
        return patient, False

    user_id = generate_patient_id()
    while True:
        cursor.execute("SELECT id FROM patients WHERE user_id = ?", (user_id,))
        if not cursor.fetchone():
            break
        user_id = generate_patient_id()

    cursor.execute("""
        INSERT INTO patients (user_id, name, email, phone, age, gender, auth_provider)
        VALUES (?, ?, ?, 'Google Verified', ?, ?, 'google')
    """, (user_id, name.strip(), email_clean, int(age), gender.strip()))

    conn.commit()
    cursor.execute("SELECT * FROM patients WHERE user_id = ?", (user_id,))
    patient = dict(cursor.fetchone())
    conn.close()
    return patient, True


def verify_creator_login(email, pin):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM creators WHERE LOWER(email) = ? AND pin = ?", (email.strip().lower(), pin.strip()))
    creator = cursor.fetchone()
    conn.close()
    if creator:
        return dict(creator)
    return None


def record_diagnostic_history(user_id, patient_name, age, gender, condition_type, finding, risk_score, severity):
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO diagnostic_history
            (patient_user_id, patient_name, patient_age, patient_gender, condition_type, primary_finding, risk_score, severity)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (user_id, patient_name, int(age), gender, condition_type, finding, float(risk_score), severity))
        conn.commit()
        conn.close()
    except Exception as e:
        print(f"[DB Error] Recording history failed: {e}")


def get_patient_history(user_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM diagnostic_history WHERE patient_user_id = ? ORDER BY timestamp DESC LIMIT 25", (user_id,))
    rows = [dict(r) for r in cursor.fetchall()]
    conn.close()
    return rows


def get_admin_stats():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT COUNT(*) as total_patients FROM patients")
    total_patients = cursor.fetchone()["total_patients"]

    cursor.execute("SELECT COUNT(*) as total_tests FROM diagnostic_history")
    total_tests = cursor.fetchone()["total_tests"]

    cursor.execute("SELECT * FROM diagnostic_history ORDER BY timestamp DESC LIMIT 30")
    recent_tests = [dict(r) for r in cursor.fetchall()]

    cursor.execute("SELECT name, email, role, college FROM creators")
    creators = [dict(r) for r in cursor.fetchall()]

    conn.close()
    return {
        "total_patients": total_patients,
        "total_tests": total_tests,
        "recent_tests": recent_tests,
        "creators": creators
    }


# Auto-initialize database on load
init_db()
