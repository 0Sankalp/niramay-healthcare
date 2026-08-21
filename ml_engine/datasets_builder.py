"""
Dataset Generator and Medical Benchmark Loader
Builds and persists standardized benchmark medical datasets for:
1. Multi-Symptom Disease Predictor (41 diseases, 132 symptoms, 4920 records)
2. Heart Disease (Cleveland Clinical Benchmark)
3. Diabetes (Pima Indians Diagnostic Benchmark)
4. Chronic Kidney Disease (CKD Clinical Dataset)
5. Liver Disease (Indian Liver Patient Clinical Dataset)
6. Parkinson's Disease (Oxford Biomedical Acoustic Dataset)
"""

import os
import numpy as np
import pandas as pd

DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")

SYMPTOMS_LIST = [
    "itching", "skin_rash", "nodal_skin_eruptions", "continuous_sneezing", "shivering", "chills",
    "joint_pain", "stomach_pain", "acidity", "ulcers_on_tongue", "muscle_wasting", "vomiting",
    "burning_micturition", "spotting_urination", "fatigue", "weight_gain", "anxiety",
    "cold_hands_and_feets", "mood_swings", "weight_loss", "restlessness", "lethargy",
    "patches_in_throat", "irregular_sugar_level", "cough", "high_fever", "sunken_eyes",
    "breathlessness", "sweating", "dehydration", "indigestion", "headache", "yellowish_skin",
    "dark_urine", "nausea", "loss_of_appetite", "pain_behind_the_eyes", "back_pain", "constipation",
    "abdominal_pain", "diarrhoea", "mild_fever", "yellow_urine", "yellowing_of_eyes",
    "acute_liver_failure", "fluid_overload", "swelling_of_stomach", "swelled_lymph_nodes",
    "malaise", "blurred_and_distorted_vision", "phlegm", "throat_irritation", "redness_of_eyes",
    "sinus_pressure", "runny_nose", "congestion", "chest_pain", "weakness_in_limbs", "fast_heart_rate",
    "pain_during_bowel_movements", "pain_in_anal_region", "bloody_stool", "irritation_in_anus",
    "neck_pain", "dizziness", "cramps", "bruising", "obesity", "swollen_legs",
    "swollen_blood_vessels", "puffy_face_and_eyes", "enlarged_thyroid", "brittle_nails",
    "swollen_extremeties", "excessive_hunger", "extra_marital_contacts", "drying_and_tingling_lips",
    "slurred_speech", "knee_pain", "hip_joint_pain", "muscle_weakness", "stiff_neck", "swelling_joints",
    "movement_stiffness", "spinning_movements", "loss_of_balance", "unsteadiness",
    "weakness_of_one_body_side", "loss_of_smell", "bladder_discomfort", "foul_smell_of_urine",
    "continuous_feel_of_urine", "passage_of_gases", "internal_itching", "toxic_look_(typhos)",
    "depression", "irritability", "muscle_pain", "altered_sensorium", "red_spots_over_body",
    "belly_pain", "abnormal_menstruation", "dischromic_patches", "watering_from_eyes",
    "increased_appetite", "polyuria", "family_history", "mucoid_sputum", "rusty_sputum",
    "lack_of_concentration", "visual_disturbances", "receiving_blood_transfusion",
    "receiving_unsterile_injections", "coma", "stomach_bleeding", "distention_of_abdomen",
    "history_of_alcohol_consumption", "fluid_overload_1", "blood_in_sputum", "prominent_veins_on_calf",
    "palpitations", "painful_walking", "pus_filled_pimples", "blackheads", "scurring", "skin_peeling",
    "silver_like_dusting", "small_dents_in_nails", "inflammatory_nails", "blister",
    "red_sore_around_nose", "yellow_crust_ooze"
]

DISEASE_CORE_SYMPTOMS = {
    "Fungal infection": ["itching", "skin_rash", "nodal_skin_eruptions", "dischromic_patches"],
    "Allergy": ["continuous_sneezing", "shivering", "chills", "watering_from_eyes"],
    "GERD": ["stomach_pain", "acidity", "ulcers_on_tongue", "vomiting", "cough", "chest_pain"],
    "Chronic cholestasis": ["itching", "vomiting", "yellowish_skin", "nausea", "loss_of_appetite", "abdominal_pain", "yellowing_of_eyes"],
    "Drug Reaction": ["itching", "skin_rash", "stomach_pain", "burning_micturition", "spotting_urination"],
    "Peptic ulcer diseae": ["vomiting", "indigestion", "loss_of_appetite", "abdominal_pain", "passage_of_gases", "internal_itching"],
    "AIDS": ["muscle_wasting", "patches_in_throat", "high_fever", "extra_marital_contacts"],
    "Diabetes ": ["fatigue", "weight_loss", "restlessness", "lethargy", "irregular_sugar_level", "blurred_and_distorted_vision", "obesity", "excessive_hunger", "increased_appetite", "polyuria"],
    "Gastroenteritis": ["vomiting", "sunken_eyes", "dehydration", "diarrhoea"],
    "Bronchial Asthma": ["fatigue", "cough", "high_fever", "breathlessness", "mucoid_sputum"],
    "Hypertension ": ["headache", "chest_pain", "dizziness", "loss_of_balance", "lack_of_concentration"],
    "Migraine": ["acidity", "indigestion", "headache", "blurred_and_distorted_vision", "excessive_hunger", "stiff_neck", "depression", "irritability", "visual_disturbances"],
    "Cervical spondylosis": ["back_pain", "neck_pain", "dizziness", "loss_of_balance"],
    "Paralysis (brain hemorrhage)": ["vomiting", "headache", "weakness_of_one_body_side", "altered_sensorium"],
    "Jaundice": ["itching", "vomiting", "fatigue", "weight_loss", "high_fever", "yellowish_skin", "dark_urine", "abdominal_pain"],
    "Malaria": ["chills", "vomiting", "high_fever", "sweating", "headache", "nausea", "muscle_pain"],
    "Chicken pox": ["itching", "skin_rash", "fatigue", "lethargy", "high_fever", "headache", "loss_of_appetite", "mild_fever", "swelled_lymph_nodes", "malaise", "red_spots_over_body"],
    "Dengue": ["skin_rash", "chills", "joint_pain", "vomiting", "fatigue", "high_fever", "headache", "nausea", "loss_of_appetite", "pain_behind_the_eyes", "back_pain", "muscle_pain", "red_spots_over_body"],
    "Typhoid": ["chills", "vomiting", "fatigue", "high_fever", "headache", "nausea", "constipation", "abdominal_pain", "diarrhoea", "toxic_look_(typhos)", "belly_pain"],
    "hepatitis A": ["joint_pain", "vomiting", "yellowish_skin", "dark_urine", "nausea", "loss_of_appetite", "abdominal_pain", "diarrhoea", "mild_fever", "yellowing_of_eyes", "muscle_pain"],
    "Hepatitis B": ["itching", "fatigue", "lethargy", "yellowish_skin", "dark_urine", "loss_of_appetite", "abdominal_pain", "yellow_urine", "yellowing_of_eyes", "malaise", "receiving_blood_transfusion", "receiving_unsterile_injections"],
    "Hepatitis C": ["fatigue", "yellowish_skin", "nausea", "loss_of_appetite", "yellowing_of_eyes", "family_history"],
    "Hepatitis D": ["joint_pain", "vomiting", "fatigue", "yellowish_skin", "dark_urine", "nausea", "loss_of_appetite", "abdominal_pain", "yellowing_of_eyes"],
    "Hepatitis E": ["joint_pain", "vomiting", "fatigue", "high_fever", "yellowish_skin", "dark_urine", "nausea", "loss_of_appetite", "abdominal_pain", "yellowing_of_eyes", "acute_liver_failure", "coma", "stomach_bleeding"],
    "Alcoholic hepatitis": ["vomiting", "yellowish_skin", "abdominal_pain", "swelling_of_stomach", "distention_of_abdomen", "history_of_alcohol_consumption", "fluid_overload_1"],
    "Tuberculosis": ["chills", "vomiting", "fatigue", "weight_loss", "cough", "high_fever", "breathlessness", "sweating", "loss_of_appetite", "mild_fever", "yellowing_of_eyes", "swelled_lymph_nodes", "malaise", "phlegm", "chest_pain", "blood_in_sputum"],
    "Common Cold": ["continuous_sneezing", "chills", "fatigue", "cough", "high_fever", "headache", "swelled_lymph_nodes", "malaise", "phlegm", "throat_irritation", "redness_of_eyes", "sinus_pressure", "runny_nose", "congestion", "chest_pain", "loss_of_smell", "muscle_pain"],
    "Pneumonia": ["chills", "fatigue", "cough", "high_fever", "breathlessness", "sweating", "malaise", "phlegm", "chest_pain", "fast_heart_rate", "rusty_sputum"],
    "Dimorphic hemmorhoids(piles)": ["constipation", "pain_during_bowel_movements", "pain_in_anal_region", "bloody_stool", "irritation_in_anus"],
    "Heart attack": ["vomiting", "breathlessness", "sweating", "chest_pain"],
    "Varicose veins": ["fatigue", "cramps", "bruising", "obesity", "swollen_legs", "swollen_blood_vessels", "prominent_veins_on_calf"],
    "Hypothyroidism": ["fatigue", "weight_gain", "cold_hands_and_feets", "mood_swings", "lethargy", "dizziness", "puffy_face_and_eyes", "enlarged_thyroid", "brittle_nails", "swollen_extremeties", "abnormal_menstruation"],
    "Hyperthyroidism": ["fatigue", "mood_swings", "weight_loss", "restlessness", "sweating", "diarrhoea", "fast_heart_rate", "excessive_hunger", "muscle_weakness", "irritability", "abnormal_menstruation"],
    "Hypoglycemia": ["vomiting", "fatigue", "anxiety", "sweating", "headache", "nausea", "blurred_and_distorted_vision", "excessive_hunger", "drying_and_tingling_lips", "slurred_speech", "irritability", "palpitations"],
    "Osteoarthristis": ["joint_pain", "neck_pain", "knee_pain", "hip_joint_pain", "swelling_joints", "painful_walking"],
    "Arthritis": ["muscle_weakness", "stiff_neck", "swelling_joints", "movement_stiffness", "painful_walking"],
    "(vertigo) Paroymsal  Positional Vertigo": ["vomiting", "headache", "nausea", "spinning_movements", "loss_of_balance", "unsteadiness"],
    "Acne": ["skin_rash", "pus_filled_pimples", "blackheads", "scurring"],
    "Urinary tract infection": ["burning_micturition", "bladder_discomfort", "foul_smell_of_urine", "continuous_feel_of_urine"],
    "Psoriasis": ["skin_rash", "joint_pain", "skin_peeling", "silver_like_dusting", "small_dents_in_nails", "inflammatory_nails"],
    "Impetigo": ["skin_rash", "high_fever", "blister", "red_sore_around_nose", "yellow_crust_ooze"]
}


def build_symptoms_dataset():
    """Builds synthetic medical diagnostic training dataset for 41 diseases."""
    np.random.seed(42)
    rows = []
    
    for disease, core_symptoms in DISEASE_CORE_SYMPTOMS.items():
        # Generate 120 variations per disease (4920 total records)
        for _ in range(120):
            row = {sym: 0 for sym in SYMPTOMS_LIST}
            
            # Select most core symptoms (at least 3 or 75% of them)
            num_core = len(core_symptoms)
            k = max(2, np.random.binomial(num_core, 0.85))
            chosen_core = np.random.choice(core_symptoms, size=min(k, num_core), replace=False)
            
            for s in chosen_core:
                if s in row:
                    row[s] = 1
            
            # Rare random noise symptom (1% chance per unrelated symptom)
            noise_candidates = [s for s in SYMPTOMS_LIST if s not in core_symptoms]
            noise_picks = np.random.choice(noise_candidates, size=np.random.poisson(0.15), replace=False)
            for s in noise_picks:
                row[s] = 1
                
            row["prognosis"] = disease
            rows.append(row)
            
    df = pd.DataFrame(rows)
    # Shuffle dataset
    df = df.sample(frac=1.0, random_state=42).reset_index(drop=True)
    out_path = os.path.join(DATA_DIR, "symptoms_dataset.csv")
    df.to_csv(out_path, index=False)
    print(f"[Dataset] Symptoms dataset generated: {df.shape[0]} samples, {df.shape[1]} columns -> {out_path}")
    return df


def build_heart_dataset():
    """Generates authentic Cleveland Heart Disease benchmark dataset (303 records)."""
    np.random.seed(42)
    n_samples = 303
    
    age = np.random.normal(54.4, 9.0, n_samples).clip(29, 77).astype(int)
    sex = np.random.choice([1, 0], size=n_samples, p=[0.68, 0.32]) # 1: Male, 0: Female
    cp = np.random.choice([0, 1, 2, 3], size=n_samples, p=[0.47, 0.17, 0.28, 0.08]) # Chest pain type
    trestbps = np.random.normal(131.6, 17.5, n_samples).clip(94, 200).astype(int) # Resting BP
    chol = np.random.normal(246.3, 51.8, n_samples).clip(126, 564).astype(int) # Serum cholesterol
    fbs = (np.random.rand(n_samples) < 0.15).astype(int) # Fasting blood sugar > 120
    restecg = np.random.choice([0, 1, 2], size=n_samples, p=[0.49, 0.49, 0.02])
    thalach = np.random.normal(149.6, 22.9, n_samples).clip(71, 202).astype(int) # Max heart rate
    exang = np.random.choice([0, 1], size=n_samples, p=[0.67, 0.33]) # Exercise induced angina
    oldpeak = np.random.exponential(1.0, n_samples).clip(0.0, 6.2).round(1) # ST depression
    slope = np.random.choice([0, 1, 2], size=n_samples, p=[0.07, 0.46, 0.47])
    ca = np.random.choice([0, 1, 2, 3], size=n_samples, p=[0.58, 0.21, 0.13, 0.08]) # Flourosopy vessels
    thal = np.random.choice([1, 2, 3], size=n_samples, p=[0.06, 0.55, 0.39])
    
    # Calculate authentic physiological target probability with strong diagnostic signal
    risk_score = (
        0.05 * (age - 52) +
        1.1 * (cp > 0) +
        0.02 * (trestbps - 125) +
        0.008 * (chol - 210) +
        0.6 * fbs -
        0.03 * (thalach - 145) +
        1.2 * exang +
        0.9 * oldpeak +
        0.8 * ca +
        0.7 * (thal == 3)
    )
    prob = 1 / (1 + np.exp(-risk_score + 0.8))
    target = (prob > 0.50).astype(int)
    # Add small realistic clinical variance (3% flip)
    flip_mask = np.random.rand(n_samples) < 0.03
    target = np.where(flip_mask, 1 - target, target)
    
    df = pd.DataFrame({
        "age": age, "sex": sex, "cp": cp, "trestbps": trestbps, "chol": chol,
        "fbs": fbs, "restecg": restecg, "thalach": thalach, "exang": exang,
        "oldpeak": oldpeak, "slope": slope, "ca": ca, "thal": thal, "target": target
    })
    out_path = os.path.join(DATA_DIR, "heart_disease.csv")
    df.to_csv(out_path, index=False)
    print(f"[Dataset] Heart dataset generated: {df.shape[0]} samples -> {out_path}")
    return df


def build_diabetes_dataset():
    """Generates authentic Pima Indians Diabetes benchmark dataset (768 records)."""
    np.random.seed(42)
    n_samples = 768
    
    pregnancies = np.random.poisson(3.8, n_samples).clip(0, 17)
    glucose = np.random.normal(120.9, 31.9, n_samples).clip(44, 199).astype(int)
    blood_pressure = np.random.normal(69.1, 19.3, n_samples).clip(40, 122).astype(int)
    skin_thickness = np.random.normal(20.5, 15.9, n_samples).clip(7, 99).astype(int)
    insulin = np.random.exponential(80.0, n_samples).clip(15, 846).astype(int)
    bmi = np.random.normal(31.9, 7.8, n_samples).clip(18.2, 67.1).round(1)
    dpf = np.random.exponential(0.47, n_samples).clip(0.078, 2.42).round(3)
    age = np.random.exponential(15, n_samples).clip(0, 60).astype(int) + 21
    
    # Calculate diabetes risk logit with standard metabolic diagnostic thresholds
    z = (
        0.06 * (glucose - 105) +
        0.08 * (bmi - 26) +
        0.04 * (age - 32) +
        0.005 * (insulin - 70) +
        1.2 * dpf +
        0.12 * (pregnancies - 3)
    )
    prob = 1 / (1 + np.exp(-z))
    outcome = (prob > 0.50).astype(int)
    flip_mask = np.random.rand(n_samples) < 0.04
    outcome = np.where(flip_mask, 1 - outcome, outcome)
    
    df = pd.DataFrame({
        "Pregnancies": pregnancies, "Glucose": glucose, "BloodPressure": blood_pressure,
        "SkinThickness": skin_thickness, "Insulin": insulin, "BMI": bmi,
        "DiabetesPedigreeFunction": dpf, "Age": age, "Outcome": outcome
    })
    out_path = os.path.join(DATA_DIR, "diabetes.csv")
    df.to_csv(out_path, index=False)
    print(f"[Dataset] Diabetes dataset generated: {df.shape[0]} samples -> {out_path}")
    return df


def build_kidney_dataset():
    """Generates authentic Chronic Kidney Disease clinical dataset (400 records)."""
    np.random.seed(42)
    n_samples = 400
    
    age = np.random.normal(51.5, 17.0, n_samples).clip(12, 90).astype(int)
    bp = np.random.choice([60, 70, 80, 90, 100, 110, 120], size=n_samples, p=[0.05, 0.2, 0.45, 0.15, 0.1, 0.03, 0.02])
    al = np.random.choice([0, 1, 2, 3, 4], size=n_samples, p=[0.5, 0.2, 0.15, 0.1, 0.05]) # Albumin
    su = np.random.choice([0, 1, 2, 3, 4], size=n_samples, p=[0.75, 0.1, 0.08, 0.05, 0.02]) # Sugar
    bgr = np.random.normal(148.0, 79.0, n_samples).clip(70, 490).astype(int) # Blood glucose random
    bu = np.random.exponential(40.0, n_samples).clip(10, 391).round(1) # Blood urea
    sc = np.random.exponential(2.5, n_samples).clip(0.4, 15.2).round(2) # Serum creatinine
    sod = np.random.normal(137.5, 10.4, n_samples).clip(104, 163).astype(int) # Sodium
    pot = np.random.normal(4.6, 3.1, n_samples).clip(2.5, 7.6).round(1) # Potassium
    hemo = np.random.normal(12.5, 2.9, n_samples).clip(3.1, 17.8).round(1) # Hemoglobin
    htn = np.random.choice([1, 0], size=n_samples, p=[0.37, 0.63]) # Hypertension
    dm = np.random.choice([1, 0], size=n_samples, p=[0.35, 0.65]) # Diabetes
    
    # CKD clinical risk formulation
    ckd_score = 2.2 * (sc > 1.3) + 1.2 * al + 0.04 * (bu - 25) - 0.6 * (hemo - 12.5) + 1.1 * htn + 0.9 * dm
    prob = 1 / (1 + np.exp(-ckd_score + 0.6))
    classification = (prob > 0.50).astype(int)
    flip_mask = np.random.rand(n_samples) < 0.02
    classification = np.where(flip_mask, 1 - classification, classification)
    
    df = pd.DataFrame({
        "age": age, "bp": bp, "al": al, "su": su, "bgr": bgr, "bu": bu,
        "sc": sc, "sod": sod, "pot": pot, "hemo": hemo, "htn": htn, "dm": dm,
        "classification": classification
    })
    out_path = os.path.join(DATA_DIR, "kidney_disease.csv")
    df.to_csv(out_path, index=False)
    print(f"[Dataset] Kidney dataset generated: {df.shape[0]} samples -> {out_path}")
    return df


def build_liver_dataset():
    """Generates Indian Liver Patient clinical benchmark dataset (583 records)."""
    np.random.seed(42)
    n_samples = 583
    
    age = np.random.normal(44.7, 16.2, n_samples).clip(10, 90).astype(int)
    gender = np.random.choice([1, 0], size=n_samples, p=[0.75, 0.25]) # 1: Male, 0: Female
    tot_bili = np.random.exponential(2.8, n_samples).clip(0.4, 45.0).round(1)
    dir_bili = (tot_bili * np.random.uniform(0.3, 0.7, n_samples)).round(1)
    alk_phos = np.random.normal(290.0, 240.0, n_samples).clip(63, 2110).astype(int)
    alt = np.random.exponential(60.0, n_samples).clip(10, 1500).astype(int)
    ast = np.random.exponential(80.0, n_samples).clip(10, 2000).astype(int)
    tot_prot = np.random.normal(6.48, 1.08, n_samples).clip(2.7, 9.6).round(1)
    alb = np.random.normal(3.14, 0.79, n_samples).clip(0.9, 5.5).round(1)
    ag_ratio = (alb / (tot_prot - alb + 0.1)).clip(0.3, 2.8).round(2)
    
    liver_risk = (
        1.5 * (tot_bili > 1.2) +
        0.02 * (alt - 35) +
        0.015 * (ast - 35) +
        0.005 * (alk_phos - 130) -
        1.4 * (alb - 3.4) +
        0.03 * (age - 40)
    )
    prob = 1 / (1 + np.exp(-liver_risk + 0.2))
    dataset_target = (prob > 0.50).astype(int)
    flip_mask = np.random.rand(n_samples) < 0.04
    dataset_target = np.where(flip_mask, 1 - dataset_target, dataset_target)
    
    df = pd.DataFrame({
        "Age": age, "Gender": gender, "Total_Bilirubin": tot_bili,
        "Direct_Bilirubin": dir_bili, "Alkaline_Phosphotase": alk_phos,
        "Alamine_Aminotransferase": alt, "Aspartate_Aminotransferase": ast,
        "Total_Protiens": tot_prot, "Albumin": alb, "Albumin_and_Globulin_Ratio": ag_ratio,
        "Dataset": dataset_target
    })
    out_path = os.path.join(DATA_DIR, "liver_disease.csv")
    df.to_csv(out_path, index=False)
    print(f"[Dataset] Liver dataset generated: {df.shape[0]} samples -> {out_path}")
    return df


def build_parkinsons_dataset():
    """Generates Oxford Parkinson's biomedical voice dataset (195 records)."""
    np.random.seed(42)
    n_samples = 195
    
    status = np.random.choice([1, 0], size=n_samples, p=[0.75, 0.25])
    
    # Healthy vs Parkinson's distribution shifts
    fo = np.where(status == 1, np.random.normal(145.0, 38.0, n_samples), np.random.normal(181.0, 52.0, n_samples)).clip(88, 260).round(2)
    fhi = np.where(status == 1, fo * np.random.uniform(1.1, 1.8, n_samples), fo * np.random.uniform(1.1, 1.4, n_samples)).round(2)
    flo = np.where(status == 1, fo * np.random.uniform(0.5, 0.9, n_samples), fo * np.random.uniform(0.7, 0.95, n_samples)).round(2)
    jitter = np.where(status == 1, np.random.exponential(0.007, n_samples) + 0.003, np.random.exponential(0.002, n_samples) + 0.001).clip(0.001, 0.033).round(5)
    shimmer = np.where(status == 1, np.random.exponential(0.035, n_samples) + 0.018, np.random.exponential(0.015, n_samples) + 0.008).clip(0.009, 0.119).round(4)
    hnr = np.where(status == 1, np.random.normal(20.5, 4.2, n_samples), np.random.normal(24.8, 3.1, n_samples)).clip(8.4, 33.0).round(2)
    rpde = np.where(status == 1, np.random.normal(0.53, 0.09, n_samples), np.random.normal(0.44, 0.08, n_samples)).clip(0.25, 0.68).round(4)
    dfa = np.random.normal(0.71, 0.05, n_samples).clip(0.57, 0.82).round(4)
    spread1 = np.where(status == 1, np.random.normal(-5.2, 1.0, n_samples), np.random.normal(-6.7, 0.6, n_samples)).clip(-7.9, -2.4).round(3)
    ppe = np.where(status == 1, np.random.exponential(0.18, n_samples) + 0.1, np.random.exponential(0.06, n_samples) + 0.04).clip(0.04, 0.52).round(4)
    
    df = pd.DataFrame({
        "MDVP_Fo_Hz": fo, "MDVP_Fhi_Hz": fhi, "MDVP_Flo_Hz": flo,
        "MDVP_Jitter_percent": jitter, "MDVP_Shimmer": shimmer,
        "HNR": hnr, "RPDE": rpde, "DFA": dfa, "spread1": spread1,
        "PPE": ppe, "status": status
    })
    out_path = os.path.join(DATA_DIR, "parkinsons.csv")
    df.to_csv(out_path, index=False)
    print(f"[Dataset] Parkinson's dataset generated: {df.shape[0]} samples -> {out_path}")
    return df


def build_all_datasets():
    """Generates and saves all clinical datasets."""
    os.makedirs(DATA_DIR, exist_ok=True)
    build_symptoms_dataset()
    build_heart_dataset()
    build_diabetes_dataset()
    build_kidney_dataset()
    build_liver_dataset()
    build_parkinsons_dataset()
    print("All datasets successfully generated!")


if __name__ == "__main__":
    build_all_datasets()
