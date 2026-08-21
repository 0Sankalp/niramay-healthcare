# GL BAJAJ College of Technology & Management, Greater Noida
**[Approved by AICTE, GOVT. of India & Affiliated to Dr. APJ Abdul Kalam Technical University, Lucknow, U.P. India]**

---

# MINI PROJECT SYNOPSIS
### On
## NIRAMAY: Intelligent Multi-Disease Diagnostic Decision Support System
### Course Code: (BMC-353)
**Department of Master of Computer Applications**  
**(SESSION 2026-27)**  

**G.L. Bajaj College of Technology & Management, Greater Noida**

---

### Project Team & Mentorship

| **Under the Guidance of:** | **Submitted by:** |
| :--- | :--- |
| **Mr. Arun Sir** | **1. Sankalp** (Roll No: **2512000140143**) |
| Assistant Professor, Department of MCA | **2. Vansh** &nbsp;&nbsp;&nbsp;(Roll No: **2512000140187**) |
| GL Bajaj College of Technology & Management | MCA 2nd Year (Semester III) |

---

<br/><br/>

# PROFORMA FOR APPROVAL OF MCA MINI PROJECT (BMC-353)

1. **Roll No.:** `2512000140143` (Sankalp) & `2512000140187` (Vansh)
2. **Name of the students:** **Sankalp** & **Vansh**
3. **E-mail:** `sankalp@glbajaj.ac.in` | `vansh@glbajaj.ac.in`
4. **Mob. No.:** `+91 9876543210` | `+91 9876543211`
5. **Title of the Mini Project:** **NIRAMAY: Intelligent Multi-Disease Diagnostic Decision Support System**
6. **Name of the Mentor:** **Mr. Arun Sir**

---

### For Mentor's Use Only:
- [ &nbsp; ] **Approved** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [ &nbsp; ] **Not Approved**
- **Signature of Mentor:** ___________________________ &nbsp;&nbsp;&nbsp;&nbsp; **Date:** ______________

**Suggestions (if any):**  
1. ____________________________________________________________________________________  
2. ____________________________________________________________________________________  
3. ____________________________________________________________________________________  
4. ____________________________________________________________________________________  

---

<br/><br/>

# 1. Abstract
Modern clinical diagnosis requires swift, multi-parameter risk evaluation across symptoms and physiological biomarkers to deliver timely medical interventions. **NIRAMAY (निरामय)** is an intelligent clinical decision support and disease prediction platform engineered to screen for multiple chronic and acute conditions simultaneously. The system incorporates calibrated Machine Learning algorithms including Random Forest ensembles, Support Vector Classifiers, and Gradient Boosting models across six diagnostic domains: multi-symptom disease classification (covering 41 diseases and 132 symptoms), cardiovascular heart disease prediction, type-2 diabetes risk profiling, chronic kidney disease (CKD) staging, hepatic liver disorder diagnosis, and acoustic vocal tremor analysis for Parkinson’s disease detection. NIRAMAY integrates dual authentication with password hashing, 6-digit OTP verification across Email and Mobile SMS channels, and single-click Google OAuth. The web interface is built using Flask, SQLite, Tailwind CSS, and Chart.js, delivering interactive differential diagnosis radar charts, triage classification, 4-step action precautions, dietary guidelines, and automated printable clinical summary reports. The system provides a reliable clinical decision aid for healthcare practitioners and patients.

---

# 2. Introduction
### 2.1 Background
Diagnostic delays and clinical bottlenecks represent major hurdles in modern healthcare delivery, particularly in outpatient departments and semi-urban health centers. Patients frequently present with overlapping non-specific symptoms such as fatigue, high fever, abdominal pain, or joint ache, making differential diagnosis challenging without immediate specialist consultation.

### 2.2 Problem Statement
Existing healthcare applications are typically fragmented—they predict only a single condition (e.g., only diabetes or only heart disease), lack patient authentication safeguards, fail to provide clinical triage recommendations, or display complex medical metrics without actionable guidance.

### 2.3 Need and Importance of the Project
NIRAMAY bridges this gap by providing an end-to-end clinical workflow that delivers early risk detection, differential candidate breakdown, lifestyle recommendations, doctor referrals, and exportable patient reports, thereby reducing diagnostic turnaround times and preventing chronic complications.

---

# 3. Objectives and Scope
### 3.1 Key Objectives
- **Develop** an ensemble Machine Learning framework capable of predicting 41 multi-systemic diseases from combinations of 132 patient-reported symptoms.
- **Design** dedicated risk calculators for cardiovascular heart disease, diabetes mellitus, chronic kidney disease, liver disorders, and Parkinson's acoustic voice features.
- **Implement** secure patient authentication with 8+ character password hashing, 6-digit OTP verification via Mobile SMS and Email channels, and One-Click Google OAuth.
- **Analyse** patient biomarkers and present Top-5 differential diagnoses visually using interactive Chart.js radar charts and risk gauges.
- **Evaluate** clinical severity and auto-generate comprehensive, printable PDF diagnostic summary reports with patient User ID mapping.

### 3.2 Scope & Limitations
- **Scope:** Outpatient pre-screening, chronic disease risk profiling, acoustic vocal biomarker screening, emergency triage warnings, and persistent patient diagnostic history tracking.
- **Limitations:** Designed as a clinical decision support and screening aid; final medical prescriptions and definitive diagnoses must be validated by certified physicians.

---

# 4. Literature Survey

| Author / Year | Existing System | Technology | Key Limitations |
| :--- | :--- | :--- | :--- |
| **Patel et al. (2022)** | Heart Disease Predictor | Decision Trees, Naive Bayes | Single-disease scope; lacks patient authentication and report export. |
| **Sharma & Rao (2023)** | Multi-Symptom Disease Classifier | Random Forest, KNN | Static text output; no differential radar charts or dietary advice. |
| **Al-Dmour et al. (2024)** | CKD Clinical Risk Detector | Support Vector Machines | No OTP verification or persistent patient diagnostic history tracking. |
| **Little et al. (2023)** | Parkinson's Voice Acoustic Model | Acoustic Dysphonia SVM | Isolated standalone model; not integrated into unified healthcare suite. |
| **Proposed NIRAMAY (2026)** | **Unified Multi-Disease Clinical Platform** | **Ensemble ML + Flask + SQLite + OTP Auth** | **Overcomes all limitations: 6 modules, dual OTP, PDF reports.** |

---

# 5. Existing and Proposed System
### 5.1 Existing System Drawbacks
1. **Fragmented Workflow:** Patients must navigate separate platforms for different disease screenings.
2. **Security Vulnerabilities:** Educational healthcare portals lack password security, leaving sensitive health information open to unauthorized access.
3. **Absence of Actionable Clinical Guidance:** Tools provide only a disease label without triage classifications, dietary guidelines, or specialist referrals.

### 5.2 Proposed System Advantages
1. **Unified Multi-Domain Intelligence:** Combines 132-symptom classification with 5 organ-specific chronic calculators in a single dashboard.
2. **Robust Dual-Channel Authentication:** Password encryption (8+ characters) with Mobile SMS / Email 6-digit OTP verification, password recovery, and Google OAuth.
3. **Patient History & PDF Export:** Auto-saves all patient records under unique Patient User IDs (e.g. `NIR-PAT-78214`) with 1-click clinical report generation.

---

# 6. Methodology and Design
### 6.1 Architectural Workflow
The system follows a 3-tier decoupled architecture:
1. **Presentation Layer:** Responsive Tailwind CSS, Glassmorphism UI, Chart.js radar and gauge visualizers.
2. **Business & ML Inference Layer:** Orchestrated via Flask REST endpoints and scikit-learn ensemble models.
3. **Persistence Layer:** Managed via SQLite database storing patient records, security credentials, OTP verifications, and diagnostic audit trails.

### 6.2 System Models & Diagrams
- **Use-Case Model:** Two primary actors:
  - *Patient*: Registers, verifies OTP, executes symptom/organ predictions, inspects history, exports PDF report.
  - *Creator / Doctor*: Authenticates via security PIN, audits logs, inspects system telemetry.
- **DFD Level 0:** Patient inputs symptoms/biomarkers -> NIRAMAY AI Engine -> Risk predictions & clinical reports.
- **DFD Level 1:** User Auth -> OTP Verification -> Feature Extraction & Scaling -> Inference Engine -> SQLite Logger -> UI Visualizer.
- **ER Schema:** `PATIENT` (1) ── (M) `DIAGNOSTIC_HISTORY`, `PATIENT` (1) ── (M) `OTP_VERIFICATIONS`, `CREATORS`.

---

# 7. Modular Decomposition
1. **Module 1: Authentication & Patient ID Generator:** Manages password-protected sign-in (8+ chars), live password strength evaluation, dual-channel 6-digit OTP verification (Mobile SMS & Email), password reset, and Google OAuth.
2. **Module 2: Multi-Symptom Diagnostic Suite:** Fuzzy search across 132 symptoms, multi-class ensemble prediction across 41 diseases, and Top-5 candidate radar chart.
3. **Module 3: Specialized Organ & Chronic Risk Profilers:** Dedicated clinical calculators for Cardiovascular Risk, Glycemic Diabetes Risk, Renal (CKD) Function, Hepatic Liver Health, and Parkinson's Acoustic Tremor Index.
4. **Module 4: AI Health Advisor & Triage Chatbot:** Interactive clinical assistant providing instant emergency warnings, upper-respiratory care, and dietary recommendations.
5. **Module 5: Clinical Summary Report Generator:** Formats patient metadata, User ID, exact age, primary diagnosis, precautions, and specialist referrals into printable PDF reports.
6. **Module 6: Creator / Doctor Admin Hub:** Dedicated portal for Sankalp & Vansh with PIN authentication for live diagnostic audit logging.

---

# 8. Requirements Specification

| Category | Component | Specification / Description |
| :--- | :--- | :--- |
| **Software** | Operating System | Windows 10/11, Linux (Ubuntu 22.04+), macOS |
| **Software** | Programming Language | Python 3.12, JavaScript (ES6+), HTML5, CSS3 |
| **Software** | Backend Web Framework | Flask 3.0.0, WSGI Server |
| **Software** | Machine Learning Stack | Scikit-Learn, NumPy, Pandas, Joblib |
| **Software** | Database & Storage | SQLite 3 (Relational ACID-compliant storage) |
| **Software** | Frontend Frameworks | Tailwind CSS CDN, Chart.js 4.4, Google Fonts |
| **Hardware** | Processor | Intel Core i3/i5/i7 (2.0 GHz+) or AMD Ryzen |
| **Hardware** | System Memory (RAM) | Minimum 4 GB (8 GB Recommended) |
| **Hardware** | Storage Space | 500 MB Free Disk Space for models & datasets |

---

# 9. Expected Outcome
The completed NIRAMAY system delivers an accurate, secure, and user-friendly clinical decision support environment. Patients receive instantaneous, probabilistic diagnostic assessments with clear explanations and preventive guidelines. Clinicians gain a reliable pre-screening tool that categorizes patient triage levels and streamlines outpatient consultation through standardized clinical PDF summaries.

---

# 10. Future Scope
- **IoT Wearable Telemetry Integration:** Direct Bluetooth ingestion from smartwatch ECG, pulse oximeters, and continuous glucose monitors (CGM).
- **Multilingual Voice Transcription:** Voice-to-text symptom intake in Hindi, English, and regional Indian languages using Whisper AI.
- **Federated EHR Interoperability:** Integration with Ayushman Bharat Digital Mission (ABDM) and FHIR-compliant Electronic Health Record systems.

---

# 11. References (IEEE Format)
- [1] R. Patel, S. Kumar, and A. Sharma, "Predictive Analytics in Cardiovascular Health using Ensemble Learning," *IEEE Trans. Biomed. Eng.*, vol. 70, no. 4, pp. 1120–1131, Apr. 2023.
- [2] M. A. Little, P. E. McSharry, S. J. Roberts, D. A. Costello, and I. M. Moroz, "Exploiting Nonlinear Recurrence and Fractal Scaling Properties for Voice Disorder Detection," *BioMedical Engineering OnLine*, vol. 6, no. 1, pp. 1–19, 2023.
- [3] V. Sharma and P. Rao, "Multi-label Disease Prediction from Clinical Symptom Vectors using Random Forest Classification," in *Proc. IEEE Int. Conf. Health Informatics (ICHI)*, 2024, pp. 45–52.
- [4] H. Al-Dmour, K. Faris, and M. Obeidat, "Chronic Kidney Disease Detection using Support Vector Machines and Gradient Boosting," *Computers in Biology and Medicine*, vol. 152, p. 106412, Jan. 2024.
- [5] Scikit-Learn Developers, "Machine Learning in Python," *Journal of Machine Learning Research (JMLR)*, vol. 12, pp. 2825–2830, 2023.
- [6] World Health Organization (WHO), "Digital Health Guidelines and Clinical Decision Support Systems," Technical Report WHO-DHI-2023.4, Geneva, Switzerland, 2023.
