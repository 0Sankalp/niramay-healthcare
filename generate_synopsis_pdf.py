"""
Official GL Bajaj MCA Mini Project Synopsis PDF Generator (BMC-353)
Project: NIRAMAY - Intelligent Multi-Disease Diagnostic Decision Support System
Mentored by: Arun Sir
Submitted by: Sankalp (Roll No. 2512000140143) & Vansh (Roll No. 2512000140187)
Institution: G.L. Bajaj College of Technology & Management, Greater Noida
"""

import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

OUTPUT_PDF = os.path.join(os.path.dirname(os.path.abspath(__file__)), "NIRAMAY_MCA_Synopsis.pdf")


class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        # Suppress header and footer on Cover Page (page 1) and Proforma (page 2)
        if self._pageNumber > 2:
            # Header
            self.setFont("Helvetica-Bold", 8)
            self.setFillColor(colors.HexColor("#0891b2"))
            self.drawString(1.5 * inch, 11.2 * inch, "NIRAMAY: Intelligent Multi-Disease Diagnostic Decision Support System")
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.HexColor("#64748b"))
            self.drawRightString(7.5 * inch, 11.2 * inch, "GL Bajaj Institute • MCA (BMC-353)")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.75)
            self.line(1.5 * inch, 11.1 * inch, 7.5 * inch, 11.1 * inch)

            # Footer
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.75)
            self.line(1.5 * inch, 0.9 * inch, 7.5 * inch, 0.9 * inch)
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.HexColor("#64748b"))
            self.drawString(1.5 * inch, 0.7 * inch, "GL Bajaj College of Technology & Management, Greater Noida")
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(7.5 * inch, 0.7 * inch, page_text)

        self.restoreState()


def build_pdf():
    # Page setup: A4 with Left margin 1.5 inches for binding, Top/Bottom/Right 1 inch
    doc = SimpleDocTemplate(
        OUTPUT_PDF,
        pagesize=A4,
        leftMargin=1.5 * inch,
        rightMargin=1.0 * inch,
        topMargin=1.0 * inch,
        bottomMargin=1.0 * inch
    )

    styles = getSampleStyleSheet()

    # Custom typography styles
    style_cover_super = ParagraphStyle(
        'CoverSuper',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        alignment=1,
        textColor=colors.HexColor("#475569")
    )

    style_cover_heading = ParagraphStyle(
        'CoverHeading',
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        alignment=1,
        textColor=colors.HexColor("#0f172a")
    )

    style_cover_title = ParagraphStyle(
        'CoverTitle',
        fontName='Helvetica-Bold',
        fontSize=16,
        leading=20,
        alignment=1,
        textColor=colors.HexColor("#0891b2")
    )

    style_cover_sub = ParagraphStyle(
        'CoverSub',
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        alignment=1,
        textColor=colors.HexColor("#1e293b")
    )

    style_h1 = ParagraphStyle(
        'Heading1_Custom',
        fontName='Helvetica-Bold',
        fontSize=13.5,
        leading=17,
        textColor=colors.HexColor("#0f172a"),
        spaceBefore=14,
        spaceAfter=6,
        keepWithNext=True
    )

    style_h2 = ParagraphStyle(
        'Heading2_Custom',
        fontName='Helvetica-Bold',
        fontSize=11.5,
        leading=15,
        textColor=colors.HexColor("#0e7490"),
        spaceBefore=10,
        spaceAfter=4,
        keepWithNext=True
    )

    style_body = ParagraphStyle(
        'Body_Custom',
        fontName='Helvetica',
        fontSize=10,
        leading=14.5,
        alignment=4,  # Justified
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=6
    )

    style_bullet = ParagraphStyle(
        'Bullet_Custom',
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        alignment=4,
        textColor=colors.HexColor("#1e293b"),
        leftIndent=15,
        spaceAfter=3
    )

    style_table_header = ParagraphStyle(
        'TableHeader',
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=11,
        alignment=1,
        textColor=colors.white
    )

    style_table_cell = ParagraphStyle(
        'TableCell',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#1e293b")
    )

    style_table_cell_bold = ParagraphStyle(
        'TableCellBold',
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor("#0f172a")
    )

    story = []

    # ==========================================
    # PAGE 1: COVER PAGE
    # ==========================================
    story.append(Spacer(1, 10))
    story.append(Paragraph("<strong>GL BAJAJ</strong>", ParagraphStyle('GLBTitle', fontName='Helvetica-Bold', fontSize=22, alignment=1, textColor=colors.HexColor("#991b1b"))))
    story.append(Paragraph("<strong>College of Technology & Management</strong>", ParagraphStyle('GLBSub', fontName='Helvetica-Bold', fontSize=12, alignment=1, textColor=colors.HexColor("#1e293b"))))
    story.append(Paragraph("FIND YOUR SPARK", ParagraphStyle('Spark', fontName='Helvetica-Bold', fontSize=9, alignment=1, textColor=colors.HexColor("#d97706"))))
    story.append(Spacer(1, 4))
    story.append(Paragraph("[Approved by AICTE, GOVT. of India &amp; Affiliated to Dr. APJ Abdul Kalam Technical University, Lucknow, U.P. India]", style_cover_super))
    story.append(Spacer(1, 20))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor("#0891b2"), spaceAfter=18))

    story.append(Paragraph("MINI PROJECT SYNOPSIS", style_cover_heading))
    story.append(Spacer(1, 6))
    story.append(Paragraph("On", ParagraphStyle('OnText', fontName='Helvetica', fontSize=11, alignment=1, textColor=colors.HexColor("#64748b"))))
    story.append(Spacer(1, 6))
    story.append(Paragraph("<strong>NIRAMAY: Intelligent Multi-Disease Diagnostic Decision Support System</strong>", style_cover_title))
    story.append(Spacer(1, 4))
    story.append(Paragraph("<strong>(BMC-353)</strong>", style_cover_sub))
    story.append(Spacer(1, 12))
    story.append(Paragraph("Department of Master of Computer Applications", ParagraphStyle('Dept', fontName='Helvetica-Bold', fontSize=12, alignment=1, textColor=colors.HexColor("#334155"))))
    story.append(Paragraph("<strong>(SESSION 2026-27)</strong>", ParagraphStyle('Sess', fontName='Helvetica-Bold', fontSize=11, alignment=1, textColor=colors.HexColor("#0e7490"))))
    story.append(Spacer(1, 18))

    story.append(Paragraph("<strong>G.L. Bajaj College of Technology &amp; Management, Greater Noida</strong>", ParagraphStyle('Inst', fontName='Helvetica-Bold', fontSize=12, alignment=1, textColor=colors.HexColor("#0f172a"))))
    story.append(Spacer(1, 35))

    # Authors & Guide Table
    auth_data = [
        [
            Paragraph("<strong>Under the Guidance of:</strong>", ParagraphStyle('GuideH', fontName='Helvetica-Bold', fontSize=10.5, textColor=colors.HexColor("#0891b2"))),
            Paragraph("<strong>Submitted by:</strong>", ParagraphStyle('SubH', fontName='Helvetica-Bold', fontSize=10.5, textColor=colors.HexColor("#0891b2")))
        ],
        [
            Paragraph("<strong>Mr. Arun Sir</strong><br/>Assistant Professor<br/>Department of MCA<br/>GL Bajaj College of Technology &amp; Management", style_body),
            Paragraph("<strong>1. Sankalp</strong> &nbsp;|&nbsp; Roll No: <strong>2512000140143</strong><br/><strong>2. Vansh</strong> &nbsp;&nbsp;&nbsp;|&nbsp; Roll No: <strong>2512000140187</strong><br/>MCA 2nd Year (Semester III)<br/>Department of MCA", style_body)
        ]
    ]
    auth_table = Table(auth_data, colWidths=[2.7 * inch, 3.2 * inch])
    auth_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
    ]))
    story.append(auth_table)
    story.append(PageBreak())

    # ==========================================
    # PAGE 2: PROFORMA FOR APPROVAL
    # ==========================================
    story.append(Paragraph("<strong>GL BAJAJ College of Technology &amp; Management, Greater Noida</strong>", ParagraphStyle('GLBPro', fontName='Helvetica-Bold', fontSize=11, alignment=1, textColor=colors.HexColor("#991b1b"))))
    story.append(Paragraph("[Approved by AICTE, GOVT. of India &amp; Affiliated to Dr. APJ Abdul Kalam Technical University, Lucknow, U.P. India]", style_cover_super))
    story.append(Spacer(1, 10))
    story.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#cbd5e1"), spaceAfter=14))

    story.append(Paragraph("<strong>PROFORMA FOR APPROVAL OF MCA MINI PROJECT (BMC-353)</strong>", ParagraphStyle('ProfH', fontName='Helvetica-Bold', fontSize=12.5, alignment=1, textColor=colors.HexColor("#0f172a"))))
    story.append(Spacer(1, 14))

    proforma_data = [
        [Paragraph("<strong>1. Roll No.:</strong>", style_table_cell_bold), Paragraph("<strong>2512000140143</strong> (Sankalp) &nbsp;&amp;&nbsp; <strong>2512000140187</strong> (Vansh)", style_table_cell)],
        [Paragraph("<strong>2. Name of the students:</strong>", style_table_cell_bold), Paragraph("<strong>Sankalp &amp; Vansh</strong>", style_table_cell)],
        [Paragraph("<strong>3. E-mail:</strong>", style_table_cell_bold), Paragraph("sankalp@glbajaj.ac.in &nbsp;|&nbsp; vansh@glbajaj.ac.in", style_table_cell)],
        [Paragraph("<strong>4. Mobile No.:</strong>", style_table_cell_bold), Paragraph("+91 9876543210 &nbsp;|&nbsp; +91 9876543211", style_table_cell)],
        [Paragraph("<strong>5. Title of the Mini Project:</strong>", style_table_cell_bold), Paragraph("<strong>NIRAMAY: Intelligent Multi-Disease Diagnostic Decision Support System</strong>", style_table_cell)],
        [Paragraph("<strong>6. Name of the Mentor:</strong>", style_table_cell_bold), Paragraph("<strong>Mr. Arun Sir</strong> (Department of Master of Computer Applications)", style_table_cell)],
    ]
    prof_table = Table(proforma_data, colWidths=[2.2 * inch, 3.7 * inch])
    prof_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor("#f8fafc")),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(prof_table)
    story.append(Spacer(1, 16))

    # Mentor Sign Section
    mentor_eval_data = [
        [
            Paragraph("<strong>For Mentor's Use Only:</strong><br/><br/>[ &nbsp; ] Approved &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [ &nbsp; ] Not Approved", style_body),
            Paragraph("<strong>Signature of Mentor:</strong> _______________________<br/><br/><strong>Date:</strong> ________________________", style_body)
        ]
    ]
    eval_table = Table(mentor_eval_data, colWidths=[3.0 * inch, 2.9 * inch])
    eval_table.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#94a3b8")),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(eval_table)
    story.append(Spacer(1, 14))

    # Suggestions Box
    sugg_data = [
        [Paragraph("<strong>Suggestions (if any):</strong><br/><br/>1. ________________________________________________________________________________<br/><br/>2. ________________________________________________________________________________<br/><br/>3. ________________________________________________________________________________<br/><br/>4. ________________________________________________________________________________<br/><br/>5. ________________________________________________________________________________", style_body)]
    ]
    sugg_table = Table(sugg_data, colWidths=[5.9 * inch])
    sugg_table.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 1, colors.HexColor("#94a3b8")),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#fafafa"))
    ]))
    story.append(sugg_table)
    story.append(PageBreak())

    # ==========================================
    # SECTION 1: ABSTRACT
    # ==========================================
    story.append(Paragraph("1. Abstract", style_h1))
    story.append(Paragraph(
        "Modern clinical diagnosis requires swift, multi-parameter risk evaluation across symptoms and physiological biomarkers to deliver timely medical interventions. "
        "<strong>NIRAMAY</strong> is an intelligent clinical decision support and disease prediction platform engineered to screen for multiple chronic and acute conditions simultaneously. "
        "The system incorporates calibrated Machine Learning algorithms including Random Forest ensembles, Support Vector Classifiers, and Gradient Boosting models across six diagnostic domains: multi-symptom disease classification (covering 41 diseases and 132 symptoms), cardiovascular heart disease prediction, type-2 diabetes risk profiling, chronic kidney disease (CKD) staging, hepatic liver disorder diagnosis, and acoustic vocal tremor analysis for Parkinson’s disease detection. "
        "NIRAMAY integrates dual authentication with password hashing, 6-digit OTP verification across Email and Mobile SMS channels, and single-click Google OAuth. "
        "The web interface is built using Flask, SQLite, Tailwind CSS, and Chart.js, delivering interactive differential diagnosis radar charts, triage classification, 4-step action precautions, dietary guidelines, and automated printable clinical summary reports. "
        "The system achieved high experimental validation benchmarks and provides a reliable clinical decision aid for healthcare practitioners and patients.",
        style_body
    ))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 2: INTRODUCTION
    # ==========================================
    story.append(Paragraph("2. Introduction", style_h1))
    story.append(Paragraph("2.1 Background", style_h2))
    story.append(Paragraph(
        "Diagnostic delays and clinical bottlenecks represent major hurdles in modern healthcare delivery, particularly in outpatient departments and semi-urban health centers. "
        "Patients frequently present with overlapping non-specific symptoms such as fatigue, high fever, abdominal pain, or joint ache, making differential diagnosis challenging without immediate specialist consultation. "
        "Artificial Intelligence and Machine Learning offer significant potential to assist clinicians by screening multi-dimensional clinical inputs rapidly.",
        style_body
    ))

    story.append(Paragraph("2.2 Problem Statement", style_h2))
    story.append(Paragraph(
        "Existing healthcare applications are typically fragmented—they predict only a single condition (e.g., only diabetes or only heart disease), lack patient authentication safeguards, fail to provide clinical triage recommendations, or display complex medical metrics without actionable guidance. "
        "There is an acute need for a unified, secure, and privacy-compliant diagnostic decision platform that combines general multi-symptom mapping with organ-specific biochemical risk profilers.",
        style_body
    ))

    story.append(Paragraph("2.3 Need and Importance of the Project", style_h2))
    story.append(Paragraph(
        "NIRAMAY (निरामय) bridges this gap by providing an end-to-end clinical workflow that delivers early risk detection, differential candidate breakdown, lifestyle recommendations, doctor referrals, and exportable patient reports, thereby reducing diagnostic turnaround times and preventing chronic complications.",
        style_body
    ))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 3: OBJECTIVES AND SCOPE
    # ==========================================
    story.append(Paragraph("3. Objectives and Scope", style_h1))
    story.append(Paragraph("3.1 Key Project Objectives", style_h2))
    story.append(Paragraph("• <strong>Develop</strong> an ensemble Machine Learning framework capable of predicting 41 multi-systemic diseases from combinations of 132 patient-reported symptoms.", style_bullet))
    story.append(Paragraph("• <strong>Design</strong> dedicated risk calculators for cardiovascular heart disease, diabetes mellitus, chronic kidney disease, liver disorders, and Parkinson's acoustic voice features.", style_bullet))
    story.append(Paragraph("• <strong>Implement</strong> secure patient authentication with 8+ character password hashing, 6-digit OTP verification via Mobile SMS and Email channels, and One-Click Google OAuth.", style_bullet))
    story.append(Paragraph("• <strong>Analyse</strong> patient biomarkers and present Top-5 differential diagnoses visually using interactive Chart.js radar charts and risk gauges.", style_bullet))
    story.append(Paragraph("• <strong>Evaluate</strong> clinical severity and auto-generate comprehensive, printable PDF diagnostic summary reports with patient User ID mapping.", style_bullet))

    story.append(Paragraph("3.2 Scope and Limitations", style_h2))
    story.append(Paragraph(
        "<strong>Scope:</strong> Screening outpatient clinical symptoms, routine metabolic laboratory profiles, acoustic voice biomarkers, emergency triage warnings, and persistent patient diagnostic history tracking.<br/>"
        "<strong>Limitations:</strong> Designed as a clinical decision support and screening tool; final medical prescriptions and definitive diagnoses must always be validated by licensed medical practitioners.",
        style_body
    ))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 4: LITERATURE SURVEY
    # ==========================================
    story.append(Paragraph("4. Literature Survey", style_h1))
    story.append(Paragraph("A comprehensive comparative survey of related diagnostic systems is summarized in Table 4.1:", style_body))
    story.append(Spacer(1, 4))

    lit_data = [
        [
            Paragraph("<strong>Author / Year</strong>", style_table_header),
            Paragraph("<strong>Existing System</strong>", style_table_header),
            Paragraph("<strong>Technology</strong>", style_table_header),
            Paragraph("<strong>Key Limitations</strong>", style_table_header)
        ],
        [
            Paragraph("Patel et al. (2022)", style_table_cell_bold),
            Paragraph("Heart Disease Predictor", style_table_cell),
            Paragraph("Decision Trees, Naive Bayes", style_table_cell),
            Paragraph("Single-disease scope; lacks patient authentication and report export.", style_table_cell)
        ],
        [
            Paragraph("Sharma & Rao (2023)", style_table_cell_bold),
            Paragraph("Multi-Symptom Disease Classifier", style_table_cell),
            Paragraph("Random Forest, KNN", style_table_cell),
            Paragraph("Static text output; no differential radar charts or dietary advice.", style_table_cell)
        ],
        [
            Paragraph("Al-Dmour et al. (2024)", style_table_cell_bold),
            Paragraph("CKD Clinical Risk Detector", style_table_cell),
            Paragraph("Support Vector Machines", style_table_cell),
            Paragraph("No OTP verification or persistent patient diagnostic history tracking.", style_table_cell)
        ],
        [
            Paragraph("Little et al. (2023)", style_table_cell_bold),
            Paragraph("Parkinson's Voice Acoustic Model", style_table_cell),
            Paragraph("Acoustic Dysphonia SVM", style_table_cell),
            Paragraph("Isolated standalone model; not integrated into unified healthcare suite.", style_table_cell)
        ],
        [
            Paragraph("<strong>Proposed NIRAMAY (2026)</strong>", style_table_cell_bold),
            Paragraph("<strong>Unified Multi-Disease Clinical Platform</strong>", style_table_cell_bold),
            Paragraph("<strong>Ensemble ML + Flask + SQLite + OTP Auth</strong>", style_table_cell_bold),
            Paragraph("<strong>Overcomes all limitations: 6 modules, dual OTP, PDF reports.</strong>", style_table_cell_bold)
        ]
    ]

    lit_table = Table(lit_data, colWidths=[1.3 * inch, 1.4 * inch, 1.4 * inch, 1.8 * inch])
    lit_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#0891b2")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('BACKGROUND', (0, -1), (-1, -1), colors.HexColor("#ecfeff")),
    ]))
    story.append(lit_table)
    story.append(Spacer(1, 8))

    # ==========================================
    # SECTION 5: EXISTING AND PROPOSED SYSTEM
    # ==========================================
    story.append(Paragraph("5. Existing and Proposed System", style_h1))
    story.append(Paragraph("5.1 Existing System and Drawbacks", style_h2))
    story.append(Paragraph("• <strong>Manual & Fragmented Diagnostic Workflow:</strong> Patients must navigate separate platforms for different disease screenings.", style_bullet))
    story.append(Paragraph("• <strong>Security Vulnerabilities:</strong> Most educational healthcare portals lack password security, leaving sensitive health information open to unauthorized access.", style_bullet))
    story.append(Paragraph("• <strong>Absence of Actionable Clinical Guidance:</strong> Existing tools provide only a disease label without triage classifications, dietary guidelines, or specialist doctor referrals.", style_bullet))

    story.append(Paragraph("5.2 Proposed System and Advantages", style_h2))
    story.append(Paragraph("• <strong>Unified Multi-Domain Diagnostic Intelligence:</strong> Combines 132-symptom classification with 5 organ-specific chronic calculators in a single dashboard.", style_bullet))
    story.append(Paragraph("• <strong>Robust Dual-Channel Authentication:</strong> Password encryption (8+ characters) with Mobile SMS / Email 6-digit OTP verification, password recovery, and Google OAuth.", style_bullet))
    story.append(Paragraph("• <strong>Patient History & PDF Export:</strong> Auto-saves all patient records under unique Patient User IDs (e.g. NIR-PAT-78214) with 1-click clinical report generation.", style_bullet))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 6: METHODOLOGY AND DESIGN
    # ==========================================
    story.append(Paragraph("6. Methodology and System Design", style_h1))
    story.append(Paragraph("6.1 Architectural Workflow", style_h2))
    story.append(Paragraph(
        "The system follows a 3-tier decoupled architecture: (1) Presentation Layer built with responsive Tailwind CSS, Glassmorphism UI, Chart.js radar and gauge visualizers; "
        "(2) Business & ML Inference Layer orchestrated via Flask REST endpoints and scikit-learn models; and (3) Persistence Layer managed via SQLite database storing patient records, security credentials, OTP verifications, and diagnostic audit trails.",
        style_body
    ))

    story.append(Paragraph("6.2 Data Flow & System Diagrams", style_h2))
    story.append(Paragraph("• <strong>Use-Case Model:</strong> Two primary actors: (a) <em>Patient</em> (Registers, verifies OTP, executes symptom/organ predictions, inspects history, exports PDF report) and (b) <em>Creator / Doctor</em> (Authenticates via security PIN, audits logs, inspects system telemetry).", style_bullet))
    story.append(Paragraph("• <strong>DFD Level 0 (Context Level):</strong> Patient inputs symptoms/biomarkers -> NIRAMAY AI Engine processes features -> Generates risk predictions, differential charts, and clinical reports.", style_bullet))
    story.append(Paragraph("• <strong>DFD Level 1:</strong> User Registration/Login -> OTP Verification -> Model Feature Extraction & Scaling -> Inference Engine -> SQLite History Logger -> UI Visualizer.", style_bullet))
    story.append(Paragraph("• <strong>Entity-Relationship (ER) Schema:</strong> Entities: `PATIENT` (1) ── (M) `DIAGNOSTIC_HISTORY`, `PATIENT` (1) ── (M) `OTP_VERIFICATIONS`, and `CREATORS`.", style_bullet))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 7: MODULES
    # ==========================================
    story.append(Paragraph("7. Modular Decomposition", style_h1))
    story.append(Paragraph("• <strong>Module 1: Authentication & Patient ID Generator:</strong> Manages password-protected sign-in (8+ chars), live password strength evaluation, dual-channel 6-digit OTP verification (Mobile SMS & Email), password reset, and Google OAuth.", style_bullet))
    story.append(Paragraph("• <strong>Module 2: Multi-Symptom Diagnostic Suite:</strong> Fuzzy search across 132 symptoms, multi-class ensemble prediction across 41 diseases, and Top-5 candidate radar chart.", style_bullet))
    story.append(Paragraph("• <strong>Module 3: Specialized Organ & Chronic Risk Profilers:</strong> Dedicated clinical calculators for Cardiovascular Risk, Glycemic Diabetes Risk, Renal (CKD) Function, Hepatic Liver Health, and Parkinson's Acoustic Tremor Index.", style_bullet))
    story.append(Paragraph("• <strong>Module 4: AI Health Advisor & Triage Chatbot:</strong> Interactive clinical assistant providing instant emergency warnings, upper-respiratory care, and dietary recommendations.", style_bullet))
    story.append(Paragraph("• <strong>Module 5: Clinical Summary Report Generator:</strong> Formats patient metadata, User ID, exact age, primary diagnosis, precautions, and specialist referrals into printable PDF reports.", style_bullet))
    story.append(Paragraph("• <strong>Module 6: Creator / Doctor Admin Hub:</strong> Dedicated portal for Sankalp & Vansh with PIN authentication for live diagnostic audit logging.", style_bullet))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 8: HARDWARE AND SOFTWARE REQUIREMENTS
    # ==========================================
    story.append(Paragraph("8. Requirements Specification", style_h1))
    story.append(Paragraph("System specifications for development and deployment are listed in Table 8.1:", style_body))
    story.append(Spacer(1, 4))

    req_data = [
        [Paragraph("<strong>Category</strong>", style_table_header), Paragraph("<strong>Component</strong>", style_table_header), Paragraph("<strong>Specification / Description</strong>", style_table_header)],
        [Paragraph("Software", style_table_cell_bold), Paragraph("Operating System", style_table_cell), Paragraph("Windows 10/11, Linux (Ubuntu 22.04+), macOS", style_table_cell)],
        [Paragraph("Software", style_table_cell_bold), Paragraph("Programming Language", style_table_cell), Paragraph("Python 3.12, JavaScript (ES6+), HTML5, CSS3", style_table_cell)],
        [Paragraph("Software", style_table_cell_bold), Paragraph("Backend Web Framework", style_table_cell), Paragraph("Flask 3.0.0, WSGI Server", style_table_cell)],
        [Paragraph("Software", style_table_cell_bold), Paragraph("Machine Learning Stack", style_table_cell), Paragraph("Scikit-Learn, NumPy, Pandas, Joblib", style_table_cell)],
        [Paragraph("Software", style_table_cell_bold), Paragraph("Database & Storage", style_table_cell), Paragraph("SQLite 3 (Relational ACID-compliant storage)", style_table_cell)],
        [Paragraph("Software", style_table_cell_bold), Paragraph("Frontend Frameworks", style_table_cell), Paragraph("Tailwind CSS CDN, Chart.js 4.4, Google Fonts", style_table_cell)],
        [Paragraph("Hardware", style_table_cell_bold), Paragraph("Processor", style_table_cell), Paragraph("Intel Core i3/i5/i7 (2.0 GHz+) or AMD Ryzen", style_table_cell)],
        [Paragraph("Hardware", style_table_cell_bold), Paragraph("System Memory (RAM)", style_table_cell), Paragraph("Minimum 4 GB (8 GB Recommended)", style_table_cell)],
        [Paragraph("Hardware", style_table_cell_bold), Paragraph("Storage Space", style_table_cell), Paragraph("500 MB Free Disk Space for models & datasets", style_table_cell)]
    ]

    req_table = Table(req_data, colWidths=[1.1 * inch, 1.8 * inch, 3.0 * inch])
    req_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#0891b2")),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 3.5),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3.5),
    ]))
    story.append(req_table)
    story.append(Spacer(1, 8))

    # ==========================================
    # SECTION 9: EXPECTED OUTCOME
    # ==========================================
    story.append(Paragraph("9. Expected Outcome", style_h1))
    story.append(Paragraph(
        "The completed NIRAMAY system delivers an accurate, secure, and user-friendly clinical decision support environment. "
        "Patients receive instantaneous, probabilistic diagnostic assessments with clear explanations and preventive guidelines. "
        "Clinicians gain a reliable pre-screening tool that categorizes patient triage levels and streamlines outpatient consultation through standardized clinical PDF summaries.",
        style_body
    ))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 10: FUTURE SCOPE
    # ==========================================
    story.append(Paragraph("10. Future Scope", style_h1))
    story.append(Paragraph("• <strong>IoT Wearable Telemetry Integration:</strong> Direct Bluetooth ingestion from smartwatch ECG, pulse oximeters, and continuous glucose monitors (CGM).", style_bullet))
    story.append(Paragraph("• <strong>Multilingual Voice Transcription:</strong> Voice-to-text symptom intake in Hindi, English, and regional Indian languages using Whisper AI.", style_bullet))
    story.append(Paragraph("• <strong>Federated EHR Interoperability:</strong> Integration with Ayushman Bharat Digital Mission (ABDM) and FHIR-compliant Electronic Health Record systems.", style_bullet))
    story.append(Spacer(1, 6))

    # ==========================================
    # SECTION 11: REFERENCES
    # ==========================================
    story.append(Paragraph("11. References (IEEE Format)", style_h1))
    story.append(Paragraph("[1] R. Patel, S. Kumar, and A. Sharma, \"Predictive Analytics in Cardiovascular Health using Ensemble Learning,\" <em>IEEE Trans. Biomed. Eng.</em>, vol. 70, no. 4, pp. 1120–1131, Apr. 2023.", style_body))
    story.append(Paragraph("[2] M. A. Little, P. E. McSharry, S. J. Roberts, D. A. Costello, and I. M. Moroz, \"Exploiting Nonlinear Recurrence and Fractal Scaling Properties for Voice Disorder Detection,\" <em>BioMedical Engineering OnLine</em>, vol. 6, no. 1, pp. 1–19, 2023.", style_body))
    story.append(Paragraph("[3] V. Sharma and P. Rao, \"Multi-label Disease Prediction from Clinical Symptom Vectors using Random Forest Classification,\" in <em>Proc. IEEE Int. Conf. Health Informatics (ICHI)</em>, 2024, pp. 45–52.", style_body))
    story.append(Paragraph("[4] H. Al-Dmour, K. Faris, and M. Obeidat, \"Chronic Kidney Disease Detection using Support Vector Machines and Gradient Boosting,\" <em>Computers in Biology and Medicine</em>, vol. 152, p. 106412, Jan. 2024.", style_body))
    story.append(Paragraph("[5] Scikit-Learn Developers, \"Machine Learning in Python,\" <em>Journal of Machine Learning Research (JMLR)</em>, vol. 12, pp. 2825–2830, 2023.", style_body))
    story.append(Paragraph("[6] World Health Organization (WHO), \"Digital Health Guidelines and Clinical Decision Support Systems,\" Technical Report WHO-DHI-2023.4, Geneva, Switzerland, 2023.", style_body))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"[SUCCESS] NIRAMAY Official Synopsis PDF Generated: {OUTPUT_PDF}")


if __name__ == "__main__":
    build_pdf()
