"""
Clinical Knowledge Base
Contains medical metadata, descriptions, precautions, dietary recommendations,
medications, severity classifications, and specialist mappings for diseases.
"""

CLINICAL_DATA = {
    "Fungal infection": {
        "description": "A fungal infection is a skin condition caused by a fungus. Common types include athlete's foot, jock itch, ringworm, and yeast infections.",
        "severity": "Mild",
        "specialist": "Dermatologist",
        "precautions": [
            "Bathe regularly and keep the affected skin clean and dry",
            "Use antifungal powder or cream as advised by a doctor",
            "Avoid sharing towels, clothes, or personal grooming items",
            "Wear loose-fitting breathable cotton clothing"
        ],
        "diet": {
            "recommended": ["Probiotics (yogurt, kefir)", "Garlic", "Leafy green vegetables", "Turmeric"],
            "avoid": ["Excessive sugar", "Refined carbohydrates", "Alcohol", "Processed cheese"]
        },
        "medications": ["Clotrimazole", "Terbinafine", "Fluconazole (Prescription only)"]
    },
    "Allergy": {
        "description": "An allergy is an immune system reaction to a foreign substance (allergen) that is not typically harmful to the human body.",
        "severity": "Mild to Moderate",
        "specialist": "Allergist / Immunologist",
        "precautions": [
            "Identify and strictly avoid known allergens and triggers",
            "Keep antihistamines accessible for mild reactions",
            "Maintain clean living spaces and use HEPA air purifiers",
            "Seek emergency medical help if swelling of throat or breathlessness occurs"
        ],
        "diet": {
            "recommended": ["Ginger tea", "Vitamin C rich citrus fruits", "Omega-3 rich seeds", "Turmeric milk"],
            "avoid": ["Known food allergens (nuts, shellfish, dairy)", "Artificial food additives", "Sulfites"]
        },
        "medications": ["Cetirizine", "Loratadine", "Fexofenadine", "Nasal saline rinse"]
    },
    "GERD": {
        "description": "Gastroesophageal Reflux Disease (GERD) occurs when stomach acid frequently flows back into the tube connecting your mouth and stomach (esophagus).",
        "severity": "Moderate",
        "specialist": "Gastroenterologist",
        "precautions": [
            "Avoid lying down for at least 2-3 hours immediately after eating",
            "Eat smaller, more frequent meals instead of heavy dinners",
            "Elevate the head of your bed by 6 inches while sleeping",
            "Maintain a healthy weight and avoid tight-fitting waist garments"
        ],
        "diet": {
            "recommended": ["Oatmeal", "Bananas", "Melons", "Ginger", "Lean poultry and fish", "Steamed greens"],
            "avoid": ["Citrus fruits", "Tomatoes and sauces", "Spicy food", "Caffeine", "Chocolate", "Carbonated beverages"]
        },
        "medications": ["Omeprazole", "Pantoprazole", "Antacid oral suspension", "Famotidine"]
    },
    "Chronic cholestasis": {
        "description": "Chronic cholestasis is a liver condition where bile flow from the liver is reduced or stopped over a long period, causing bile buildup.",
        "severity": "High",
        "specialist": "Hepatologist / Gastroenterologist",
        "precautions": [
            "Consult a hepatologist promptly for comprehensive liver function tests",
            "Completely abstain from alcohol consumption",
            "Maintain adequate fat-soluble vitamin supplementation (A, D, E, K)",
            "Stay hydrated and avoid hepatotoxic medications"
        ],
        "diet": {
            "recommended": ["Low-fat balanced meals", "High-fiber grains", "Avocados", "Green leafy vegetables"],
            "avoid": ["Fried and oily foods", "High-fat dairy", "Alcohol", "Raw shellfish"]
        },
        "medications": ["Ursodeoxycholic acid (UDCA)", "Cholestyramine", "Fat-soluble vitamin supplements"]
    },
    "Drug Reaction": {
        "description": "An adverse drug reaction is an unexpected, unwanted, or harmful response to a medicinal product taken at normal doses.",
        "severity": "Moderate to High",
        "specialist": "General Physician / Allergist",
        "precautions": [
            "Immediately stop taking the suspected medication and contact your prescribing doctor",
            "Document the medicine name, dosage, and when the reaction started",
            "Stay well hydrated with clean water",
            "Seek emergency care immediately if breathing difficulty, facial swelling, or severe rash occurs"
        ],
        "diet": {
            "recommended": ["Light home-cooked meals", "Coconut water", "Hydrating vegetable broths"],
            "avoid": ["Spicy, acidic, or fermented foods", "Alcohol", "Self-medicating painkillers"]
        },
        "medications": ["Antihistamines under medical guidance", "Calamine lotion for topical rashes"]
    },
    "Peptic ulcer diseae": {
        "description": "Peptic ulcers are open sores that develop on the inside lining of your stomach and the upper portion of your small intestine.",
        "severity": "Moderate",
        "specialist": "Gastroenterologist",
        "precautions": [
            "Avoid NSAIDs (like ibuprofen, aspirin) which can aggravate ulcer bleeding",
            "Eat smaller meals at regular intervals; do not keep your stomach empty for prolonged periods",
            "Limit stress through relaxation and breathing exercises",
            "Avoid smoking and alcohol completely"
        ],
        "diet": {
            "recommended": ["Cabbage juice", "Probiotic yogurt", "Apples", "Oats", "Spinach"],
            "avoid": ["Black pepper", "Chili powder", "Coffee", "Alcohol", "Acidic citrus juices"]
        },
        "medications": ["Proton pump inhibitors (Rabeprazole, Esomeprazole)", "Sucralfate syrup", "Antibiotics if H. Pylori confirmed"]
    },
    "AIDS": {
        "description": "Acquired Immunodeficiency Syndrome (AIDS) is a chronic, potentially life-threatening condition caused by the Human Immunodeficiency Virus (HIV).",
        "severity": "High",
        "specialist": "Infectious Disease Specialist",
        "precautions": [
            "Adhere strictly and consistently to Antiretroviral Therapy (ART) schedules",
            "Practice safe sex and avoid sharing any injection equipment",
            "Receive all recommended preventative vaccinations and CD4 count screenings",
            "Maintain rigorous food hygiene to prevent opportunistic bacterial infections"
        ],
        "diet": {
            "recommended": ["High-protein lean meats", "Boiled eggs", "Pasteurized dairy", "Freshly cooked vegetables", "Zinc-rich pumpkin seeds"],
            "avoid": ["Raw or undercooked seafood/eggs", "Unpasteurized dairy", "Street food with questionable hygiene"]
        },
        "medications": ["Antiretroviral Therapy (ART) regimens", "Prophylactic antibiotics as prescribed"]
    },
    "Diabetes ": {
        "description": "Diabetes mellitus is a metabolic disease characterized by elevated levels of blood glucose over a prolonged period due to insufficient insulin production or action.",
        "severity": "High",
        "specialist": "Endocrinologist / Diabetologist",
        "precautions": [
            "Monitor fasting and post-prandial blood sugar levels regularly",
            "Engage in at least 30 minutes of moderate aerobic exercise daily",
            "Inspect feet daily for cuts, blisters, or sores to prevent diabetic foot ulcers",
            "Take prescribed anti-diabetic medications or insulin precisely on schedule"
        ],
        "diet": {
            "recommended": ["Whole grains (quinoa, brown rice)", "Legumes & lentils", "Fenugreek seeds", "Bitter gourd", "Chia seeds", "Leafy greens"],
            "avoid": ["Sugar-sweetened beverages", "Sweets and pastries", "White refined flour", "High-glycemic tropical fruits in excess"]
        },
        "medications": ["Metformin", "Glimepiride", "SGLT2 Inhibitors", "Insulin therapy as required"]
    },
    "Gastroenteritis": {
        "description": "Gastroenteritis is an inflammation of the lining of the intestines caused by a virus, bacteria, or parasites (commonly known as stomach flu).",
        "severity": "Moderate",
        "specialist": "General Physician / Gastroenterologist",
        "precautions": [
            "Replenish lost fluids and electrolytes with Oral Rehydration Solution (ORS)",
            "Wash hands thoroughly before eating and after using the restroom",
            "Rest adequately and allow the digestive system to recover",
            "Seek medical care if unable to keep liquids down for more than 24 hours"
        ],
        "diet": {
            "recommended": ["BRAT diet (Bananas, Rice, Applesauce, Toast)", "Electrolyte fluids (ORS)", "Clear chicken/vegetable broth", "Coconut water"],
            "avoid": ["Dairy products", "Fried and greasy food", "Caffeine", "Spicy curries"]
        },
        "medications": ["Oral Rehydration Salts (ORS)", "Zinc supplements", "Probiotics", "Antiemetics if prescribed"]
    },
    "Bronchial Asthma": {
        "description": "Asthma is a chronic condition in which your airways narrow, swell, and produce extra mucus, making breathing difficult.",
        "severity": "Moderate to High",
        "specialist": "Pulmonologist",
        "precautions": [
            "Always carry a quick-relief rescue inhaler (Salbutamol/Albuterol)",
            "Avoid known triggers such as cold air, smoke, dust mites, pet dander, and strong fumes",
            "Use peak flow meters to monitor lung function at home",
            "Practice diaphragmatic breathing and keep indoor air ventilated"
        ],
        "diet": {
            "recommended": ["Foods rich in Vitamin D & E", "Ginger & honey warm infusions", "Flaxseeds (Omega-3)", "Carrots & spinach"],
            "avoid": ["Sulfited foods (dried fruits, wine)", "Ice-cold drinks", "Heavy gas-producing meals"]
        },
        "medications": ["Inhaled Corticosteroids (Budesonide)", "Short-acting bronchodilators (Salbutamol)", "Montelukast"]
    },
    "Hypertension ": {
        "description": "Hypertension (high blood pressure) is a common condition where the long-term force of blood against your artery walls is consistently elevated.",
        "severity": "High",
        "specialist": "Cardiologist / General Physician",
        "precautions": [
            "Check and log blood pressure daily at the same time",
            "Restrict sodium intake to less than 2,000 mg (under 1 teaspoon of salt) per day",
            "Perform 30-45 minutes of moderate aerobic activity like brisk walking 5 days a week",
            "Manage chronic stress through meditation, yoga, or deep breathing techniques"
        ],
        "diet": {
            "recommended": ["DASH diet", "Potassium-rich bananas & spinach", "Beetroot juice", "Garlic", "Berries", "Unsalted almonds"],
            "avoid": ["Pickles and canned processed foods", "Excess table salt", "Salty snacks", "Energy drinks & excess caffeine"]
        },
        "medications": ["Amlodipine", "Telmisartan", "Hydrochlorothiazide", "Enalapril (under prescription)"]
    },
    "Migraine": {
        "description": "A neurological condition characterized by intense, throbbing headaches usually on one side of the head, often accompanied by nausea, vomiting, and extreme sensitivity to light.",
        "severity": "Moderate",
        "specialist": "Neurologist",
        "precautions": [
            "Rest in a quiet, dark, and cool room during an acute attack",
            "Maintain consistent sleep schedules and avoid missing meals",
            "Apply cold compresses or ice packs to the forehead or neck",
            "Identify and record triggers such as screen glare, lack of sleep, or specific foods"
        ],
        "diet": {
            "recommended": ["Magnesium-rich foods (almonds, spinach, pumpkin seeds)", "Hydrating fluids and herbal teas", "Ginger infusions"],
            "avoid": ["Aged cheeses", "Cured meats with nitrates", "Monosodium glutamate (MSG)", "Red wine and artificial sweeteners"]
        },
        "medications": ["Sumatriptan / Zolmitriptan", "Naproxen / Ibuprofen", "Prophylactic Beta-blockers or Topiramate"]
    },
    "Cervical spondylosis": {
        "description": "Age-related wear and tear affecting the spinal disks in your cervical spine (neck), resulting in chronic neck pain, stiffness, and radiating numbness.",
        "severity": "Moderate",
        "specialist": "Orthopedist / Physiotherapist",
        "precautions": [
            "Maintain ergonomic posture while working at desks or viewing mobile phones",
            "Perform gentle neck isometric strengthening and stretching exercises daily",
            "Use a contoured orthopedic cervical pillow while sleeping",
            "Take frequent breaks every 30-45 minutes from seated screen work"
        ],
        "diet": {
            "recommended": ["Calcium & Vitamin D rich foods (milk, sesame seeds)", "Anti-inflammatory turmeric and ginger", "Walnuts"],
            "avoid": ["Excessive refined sugar", "Trans fats", "Pro-inflammatory processed meats"]
        },
        "medications": ["Muscle relaxants (Thiocolchicoside)", "NSAIDs for pain relief", "Vitamin B-complex supplements"]
    },
    "Paralysis (brain hemorrhage)": {
        "description": "Loss of muscle function resulting from bleeding inside the brain tissue which damages brain pathways and motor function.",
        "severity": "Emergency",
        "specialist": "Neurologist / Neurosurgeon",
        "precautions": [
            "Emergency medical care is immediately required at the earliest symptom onset (FAST protocol)",
            "Strictly maintain blood pressure and blood sugar within target clinical ranges",
            "Initiate structured multidisciplinary neuro-rehabilitation and physiotherapy as soon as stable",
            "Prevent pressure ulcers and pulmonary aspiration with proper patient positioning"
        ],
        "diet": {
            "recommended": ["Soft or pureed Mediterranean diet", "Omega-3 rich fish/flaxseed", "Antioxidant-rich berries", "Adequate hydration"],
            "avoid": ["High-sodium foods", "High cholesterol trans-fats", "Alcohol"]
        },
        "medications": ["Antihypertensive infusions", "Osmotic diuretics (Mannitol)", "Neuroprotective agents under ICU care"]
    },
    "Jaundice": {
        "description": "A yellowish pigmentation of the skin, conjunctiva, and mucous membranes caused by high bilirubin levels in the bloodstream.",
        "severity": "Moderate to High",
        "specialist": "Hepatologist / Gastroenterologist",
        "precautions": [
            "Get liver function and viral hepatitis serology panels tested immediately",
            "Ensure complete rest to facilitate hepatocyte recovery",
            "Drink boiled and properly filtered clean water only",
            "Avoid all alcohol and unprescribed over-the-counter painkillers"
        ],
        "diet": {
            "recommended": ["Fresh sugarcane juice (hygienically prepared)", "Radish juice", "Coconut water", "Boiled rice with light lentil broth"],
            "avoid": ["Oily and deep-fried dishes", "Heavy spicy gravies", "Meat and high-fat dairy", "Refined flour"]
        },
        "medications": ["Liver protectants (Silymarin, L-ornithine L-aspartate)", "Electrolyte and fluid support"]
    },
    "Malaria": {
        "description": "A mosquito-borne infectious disease caused by Plasmodium parasites transmitted through the bites of infected female Anopheles mosquitoes.",
        "severity": "High",
        "specialist": "Infectious Disease Specialist / Physician",
        "precautions": [
            "Obtain immediate diagnostic blood smear / rapid antigen test for Plasmodium species",
            "Complete the full course of prescribed antimalarial therapy without skipping doses",
            "Use insecticide-treated mosquito bed nets and insect repellents containing DEET",
            "Eliminate stagnant water collection around living areas"
        ],
        "diet": {
            "recommended": ["High-calorie hydrating soups", "Fresh fruit juices (orange, sweet lime)", "Boiled eggs", "Khichdi (rice-lentil porridge)"],
            "avoid": ["Oily, greasy foods", "Unpasteurized dairy", "Excess caffeine and tea"]
        },
        "medications": ["Artemisinin-based Combination Therapies (ACT)", "Chloroquine / Primaquine (based on species)", "Paracetamol for fever"]
    },
    "Chicken pox": {
        "description": "A highly contagious viral infection caused by the Varicella-zoster virus, characterized by itchy red blisters across the entire body.",
        "severity": "Moderate",
        "specialist": "Pediatrician / General Physician / Dermatologist",
        "precautions": [
            "Isolate the patient until all blisters have completely dried and scabbed over",
            "Trim fingernails short and wear soft gloves to prevent scratching and secondary bacterial infections",
            "Apply calamine lotion to soothe itching skin lesions",
            "Take oatmeal or lukewarm neem-water baths for symptomatic relief"
        ],
        "diet": {
            "recommended": ["Soft cooling foods", "Coconut water", "Yogurt", "Melons", "Vegetable soups"],
            "avoid": ["Salty, spicy, or acidic citrus foods that irritate mouth sores", "Hard crunchy snacks"]
        },
        "medications": ["Acyclovir (Antiviral, if started early)", "Paracetamol (DO NOT give Aspirin)", "Antihistamines for itching"]
    },
    "Dengue": {
        "description": "A mosquito-borne viral infection caused by the dengue virus and transmitted by Aedes mosquitoes, causing high fever, intense joint/muscle aches, and thrombocytopenia.",
        "severity": "High",
        "specialist": "Infectious Disease Specialist / Physician",
        "precautions": [
            "Closely monitor platelet counts and hematocrit levels daily with blood tests",
            "Maintain intensive hydration with fluids, coconut water, and ORS",
            "AVOID Aspirin, Ibuprofen, or other NSAIDs due to severe bleeding risk; use Paracetamol only",
            "Watch out for warning signs: persistent vomiting, abdominal pain, bleeding gums, or severe lethargy"
        ],
        "diet": {
            "recommended": ["Papaya leaf extract / juice", "Kiwi fruit", "Pomegranate juice", "Coconut water", "Clear vegetable broths"],
            "avoid": ["Dark colored foods (which make identifying GI bleeding difficult)", "Spicy food", "Caffeine"]
        },
        "medications": ["Paracetamol strictly for fever", "Oral Rehydration Salts (ORS)", "Intravenous fluid resuscitation if hospitalized"]
    },
    "Typhoid": {
        "description": "A life-threatening systemic infection caused by the bacterium Salmonella enterica serotype Typhi, usually spread through contaminated food or water.",
        "severity": "High",
        "specialist": "Infectious Disease Specialist / Physician",
        "precautions": [
            "Complete the entire antibiotic regimen strictly as prescribed even if fever subsides early",
            "Drink only bottled or thoroughly boiled water",
            "Wash hands thoroughly with soap before food preparation and after using toilets",
            "Avoid eating raw salads or unpeeled fruits from external vendors"
        ],
        "diet": {
            "recommended": ["High-calorie soft diet (well-cooked rice, boiled potatoes, porridge)", "Fruit juices", "Barley water", "Clear broths"],
            "avoid": ["High-fiber raw vegetables", "Fried and spicy curries", "Rich pastries and heavy sauces"]
        },
        "medications": ["Azithromycin / Ceftriaxone (Antibiotics)", "Paracetamol", "Electrolyte replacements"]
    },
    "hepatitis A": {
        "description": "An acute infectious liver disease caused by the Hepatitis A virus (HAV), predominantly transmitted through the fecal-oral route or contaminated food/water.",
        "severity": "Moderate to High",
        "specialist": "Hepatologist / Gastroenterologist",
        "precautions": [
            "Ensure absolute physical rest during the acute phase",
            "Practice meticulous hand hygiene and use dedicated personal utensils",
            "Avoid alcohol and non-essential hepatotoxic drugs for at least 6 months",
            "Get close contacts vaccinated against Hepatitis A"
        ],
        "diet": {
            "recommended": ["Easily digestible carbohydrates (glucose water, sugarcane juice)", "Boiled vegetables", "Apples", "Papaya"],
            "avoid": ["High-fat foods", "Butter and ghee", "Spicy seasoning", "Alcohol"]
        },
        "medications": ["Supportive hydration", "Antiemetics if nausea is severe", "Multivitamin supplements"]
    },
    "Hepatitis B": {
        "description": "A serious liver infection caused by the Hepatitis B virus (HBV) that can lead to chronic liver disease, cirrhosis, or hepatocellular carcinoma.",
        "severity": "High",
        "specialist": "Hepatologist",
        "precautions": [
            "Consult a hepatologist for regular HBV DNA viral load and liver stiffness elastography monitoring",
            "Ensure sexual partners and household members are tested and fully vaccinated",
            "Never share razors, nail clippers, toothbrushes, or needles",
            "Completely abstain from alcohol consumption"
        ],
        "diet": {
            "recommended": ["Plant-based antioxidant-rich meals", "Cruciferous vegetables (broccoli, cabbage)", "Green tea", "Lean protein"],
            "avoid": ["Raw seafood/oysters", "Alcohol", "Processed foods with saturated fats"]
        },
        "medications": ["Tenofovir", "Entecavir", "Pegylated Interferon (under hepatologist care)"]
    },
    "Hepatitis C": {
        "description": "A viral infection caused by HCV that attacks the liver and leads to inflammation, transmitted primarily through blood-to-blood contact.",
        "severity": "High",
        "specialist": "Hepatologist",
        "precautions": [
            "Undergo Direct-Acting Antiviral (DAA) treatment, which provides over 95% cure rates",
            "Avoid sharing personal grooming items like razors or injection equipment",
            "Undergo periodic screening for liver cirrhosis and liver cancer",
            "Avoid all alcohol and tobacco use"
        ],
        "diet": {
            "recommended": ["High-fiber balanced meals", "Fresh organic vegetables", "Nuts and seeds", "Clean filtered water"],
            "avoid": ["Alcohol", "High-iron fortified foods if iron overload is present", "Trans fats"]
        },
        "medications": ["Direct-Acting Antivirals (Sofosbuvir / Velpatasvir / Ledipasvir)"]
    },
    "Hepatitis D": {
        "description": "A serious liver disease caused by the Hepatitis D virus (HDV), which only occurs in individuals already infected with Hepatitis B.",
        "severity": "High",
        "specialist": "Hepatologist",
        "precautions": [
            "Strict management and viral monitoring alongside Hepatitis B treatment",
            "Maintain regular clinical checkups and liver imaging studies",
            "Ensure universal precautions against blood transmission",
            "Zero tolerance for alcohol consumption"
        ],
        "diet": {
            "recommended": ["Antioxidant-dense organic foods", "Easily absorbable proteins", "Herbal teas (dandelion, milk thistle)"],
            "avoid": ["Alcohol", "Heavy fried foods", "Red meat in excess"]
        },
        "medications": ["Pegylated Interferon alfa", "Bulevirtide (where approved)", "Hepatoprotective supplements"]
    },
    "Hepatitis E": {
        "description": "A waterborne viral hepatitis caused by HEV, common in areas with inadequate water sanitation, especially dangerous for pregnant women.",
        "severity": "High",
        "specialist": "Hepatologist / Gastroenterologist",
        "precautions": [
            "Ensure drinking water is boiled for at least 3-5 minutes or safely purified",
            "Special clinical vigilance if patient is pregnant (requires immediate hospitalization)",
            "Get adequate bed rest until liver enzymes normalize",
            "Avoid street foods and unpeeled raw produce"
        ],
        "diet": {
            "recommended": ["Clear fluids", "Boiled rice porridge", "Mashed bananas", "Diluted tender coconut water"],
            "avoid": ["Fats and oils", "Commercial fast food", "Alcohol"]
        },
        "medications": ["Supportive fluid and nutritional management", "Ribavirin in select severe chronic cases"]
    },
    "Alcoholic hepatitis": {
        "description": "Severe inflammation of the liver caused by heavy, long-term alcohol consumption.",
        "severity": "High to Emergency",
        "specialist": "Hepatologist / Addiction Specialist",
        "precautions": [
            "Immediate, permanent, and total cessation of all alcoholic beverages",
            "Undergo medical evaluation for liver cirrhosis and portal hypertension",
            "Enroll in alcohol rehabilitation and counseling support programs",
            "Supplement with therapeutic doses of B-complex vitamins, especially Thiamine"
        ],
        "diet": {
            "recommended": ["High-protein, nutrient-dense meals to reverse malnutrition", "Complex carbohydrates", "Fresh fruits", "Avocado"],
            "avoid": ["Alcohol in any form", "High sodium foods to prevent ascites fluid retention", "Processed junk food"]
        },
        "medications": ["Corticosteroids (Prednisolone in severe acute episodes)", "Thiamine (Vitamin B1)", "Pentoxifylline"]
    },
    "Tuberculosis": {
        "description": "A contagious bacterial infection caused by Mycobacterium tuberculosis that primarily attacks the lungs and can spread to other organs.",
        "severity": "High",
        "specialist": "Pulmonologist / Infectious Disease Specialist",
        "precautions": [
            "Strictly adhere to the complete Directly Observed Treatment, Short-course (DOTS) antibiotic regimen for 6-9 months",
            "Wear a high-filtration mask (N95) in public during the active infectious phase",
            "Cover mouth and nose when coughing or sneezing, and ensure well-ventilated living quarters",
            "Attend scheduled sputum microscopy and chest X-ray follow-up appointments"
        ],
        "diet": {
            "recommended": ["High-calorie, high-protein foods (eggs, paneer, chicken, pulses)", "Vitamin A & C rich produce", "Nuts and milk"],
            "avoid": ["Tobacco and smoking", "Alcohol", "Refined junk food with no nutritional value"]
        },
        "medications": ["Isoniazid", "Rifampicin", "Pyrazinamide", "Ethambutol (DOTS Regimen)"]
    },
    "Common Cold": {
        "description": "A viral infectious disease of the upper respiratory tract that primarily affects the nose, throat, sinuses, and larynx.",
        "severity": "Mild",
        "specialist": "General Physician",
        "precautions": [
            "Get plenty of rest and drink abundant warm fluids like herbal tea and warm lemon water",
            "Perform steam inhalation twice daily with a few drops of eucalyptus oil",
            "Gargle with warm salt water to relieve sore throat irritation",
            "Wash hands regularly and use disposable tissues when sneezing"
        ],
        "diet": {
            "recommended": ["Warm chicken/vegetable soup", "Ginger-honey tea", "Citrus fruits (oranges, lemons)", "Garlic broth"],
            "avoid": ["Chilled cold drinks", "Ice creams", "Heavy dairy if mucus is thick"]
        },
        "medications": ["Paracetamol / Ibuprofen for aches", "Decongestant nasal sprays", "Vitamin C and Zinc lozenges"]
    },
    "Pneumonia": {
        "description": "An inflammatory infection of the air sacs in one or both lungs, which may fill with fluid or purulent material, causing cough, fever, chills, and difficulty breathing.",
        "severity": "High",
        "specialist": "Pulmonologist / General Physician",
        "precautions": [
            "Get immediate medical evaluation with a chest X-ray and pulse oximetry",
            "Complete full course of prescribed antibacterial or antiviral therapy",
            "Perform deep breathing exercises (incentive spirometry) as recovery progresses",
            "Seek urgent emergency care if oxygen saturation (SpO2) falls below 94% or breathlessness worsens"
        ],
        "diet": {
            "recommended": ["Warm nourishing soups", "Turmeric milk", "Protein-rich broths", "Hydrating warm fluids", "Honey and ginger"],
            "avoid": ["Cold foods and iced beverages", "Greasy fried foods", "Refined sugary snacks"]
        },
        "medications": ["Antibiotics (Amoxicillin-Clavulanate, Azithromycin, or Levofloxacin)", "Antipyretics", "Bronchodilators"]
    },
    "Dimorphic hemmorhoids(piles)": {
        "description": "Swollen and inflamed veins in the rectum and anus that cause discomfort, pain, itching, and bleeding during bowel movements.",
        "severity": "Moderate",
        "specialist": "Colorectal Surgeon / Proctologist / General Surgeon",
        "precautions": [
            "Take warm sitz baths for 15-20 minutes, 2 to 3 times a day",
            "Avoid straining during bowel movements and do not sit on the toilet for prolonged periods",
            "Increase dietary fiber gradually and drink at least 2.5 to 3 liters of water daily",
            "Use stool softeners if stools are hard and painful"
        ],
        "diet": {
            "recommended": ["High-fiber foods (psyllium husk/isabgol, oats, flaxseed)", "Prunes and figs", "Leafy green vegetables", "Papaya"],
            "avoid": ["Excessive spicy chili food", "Low-fiber processed foods", "Alcohol", "Caffeine"]
        },
        "medications": ["Topical anesthetic & hydrocortisone creams", "Psyllium husk (Fiber supplement)", "Flavonoids (Diosmin)"]
    },
    "Heart attack": {
        "description": "A medical emergency that occurs when blood flow to a part of the heart muscle is severely reduced or completely blocked, typically due to a buildup of fat and plaque in the coronary arteries.",
        "severity": "Emergency",
        "specialist": "Interventional Cardiologist / Emergency Physician",
        "precautions": [
            "CALL EMERGENCY SERVICES (911 / 112) IMMEDIATELY upon experiencing chest tightness, arm pain, or shortness of breath",
            "Chew one 300-325 mg soluble Aspirin immediately unless strictly contraindicated",
            "Keep patient seated in a comfortable semi-upright posture and loosen tight clothing",
            "Begin CPR immediately if the person becomes unresponsive or stops breathing"
        ],
        "diet": {
            "recommended": ["Heart-healthy Mediterranean diet", "Oily fish (Salmon, Mackerel)", "Extra virgin olive oil", "Oats", "Walnuts", "Fresh berries"],
            "avoid": ["Trans fats and fried snacks", "High sodium processed meats", "Saturated animal fats", "Refined sugars"]
        },
        "medications": ["Aspirin", "Nitroglycerin sublingual", "Clopidogrel", "Statins", "Emergency Angioplasty / Thrombolytics"]
    },
    "Varicose veins": {
        "description": "Enlarged, twisted, and swollen veins that usually appear in the legs and feet, caused by faulty one-way vein valves allowing blood to pool.",
        "severity": "Mild to Moderate",
        "specialist": "Vascular Surgeon / Phlebologist",
        "precautions": [
            "Wear graduated medical compression stockings during waking hours",
            "Elevate your legs above heart level for 15 minutes several times a day",
            "Avoid sitting or standing still for prolonged periods; take regular walking breaks",
            "Maintain a healthy weight to reduce venous pressure in lower extremities"
        ],
        "diet": {
            "recommended": ["Flavonoid-rich foods (berries, citrus, bell peppers)", "High-fiber grains", "Potassium-rich foods (bananas, sweet potatoes)"],
            "avoid": ["High sodium canned foods that cause water retention", "Refined carbohydrates"]
        },
        "medications": ["Venotonic agents (Micronized Purified Flavonoid Fraction - MPFF)", "Topical heparin gels"]
    },
    "Hypothyroidism": {
        "description": "A condition where the thyroid gland does not produce enough crucial thyroid hormones, causing slowed metabolism, fatigue, and weight gain.",
        "severity": "Moderate",
        "specialist": "Endocrinologist",
        "precautions": [
            "Take prescribed levothyroxine tablet every morning on an empty stomach with plain water at least 45 minutes before breakfast",
            "Get serum TSH and Free T4 levels tested every 6 to 12 weeks to optimize dosage",
            "Engage in regular low-impact exercise to boost metabolic rate and energy levels",
            "Avoid taking calcium or iron supplements within 4 hours of thyroid hormone intake"
        ],
        "diet": {
            "recommended": ["Iodized salt in moderation", "Selenium-rich Brazil nuts", "Eggs", "Lean poultry", "Cooked vegetables"],
            "avoid": ["Excessive raw goitrogens (raw cabbage, cauliflower, kale, soy)", "High-gluten processed foods"]
        },
        "medications": ["Levothyroxine Sodium (Thyroxine)"]
    },
    "Hyperthyroidism": {
        "description": "A condition where the thyroid gland produces an excess of thyroid hormones, causing rapid heartbeat, unexplained weight loss, heat intolerance, and nervousness.",
        "severity": "Moderate to High",
        "specialist": "Endocrinologist",
        "precautions": [
            "Take anti-thyroid medications strictly as prescribed by your endocrinologist",
            "Monitor resting heart rate and blood pressure regularly",
            "Avoid strenuous high-intensity workouts until thyroid hormone levels stabilize",
            "Protect eyes with sunglasses and lubricating drops if experiencing thyroid eye disease symptoms"
        ],
        "diet": {
            "recommended": ["Cruciferous vegetables (broccoli, Brussels sprouts)", "Berries", "Calcium and Vitamin D rich foods", "Chia seeds"],
            "avoid": ["Excessive dietary iodine (kelp, seaweeds, iodized supplements)", "Caffeine and energy drinks", "Alcohol"]
        },
        "medications": ["Methimazole", "Propylthiouracil (PTU)", "Beta-blockers (Propranolol) for tachycardia"]
    },
    "Hypoglycemia": {
        "description": "A condition characterized by abnormally low blood glucose levels (below 70 mg/dL), causing shakiness, sweating, confusion, and dizziness.",
        "severity": "Moderate to Emergency",
        "specialist": "Endocrinologist / General Physician",
        "precautions": [
            "Follow the 'Rule of 15': Consume 15 grams of fast-acting sugar (3 glucose tablets, 1/2 cup juice) and retest blood glucose after 15 minutes",
            "Always carry fast-acting glucose tablets, candy, or glucagon emergency kit",
            "Never skip or delay scheduled meals, especially when taking insulin or sulfonylureas",
            "Educate family members and colleagues on recognizing hypoglycemia signs and administering assistance"
        ],
        "diet": {
            "recommended": ["Complex carbohydrates paired with protein", "Peanut butter on whole-grain toast", "Nuts and seeds", "Oatmeal"],
            "avoid": ["Skipping meals", "Drinking alcohol on an empty stomach", "Excessive simple sugars that cause rebound crashes"]
        },
        "medications": ["Oral glucose tablets / gel", "Glucagon emergency nasal spray or injection"]
    },
    "Osteoarthristis": {
        "description": "The most common form of arthritis, caused by the gradual wear and breakdown of protective cartilage that cushions the ends of bones in your joints.",
        "severity": "Moderate",
        "specialist": "Rheumatologist / Orthopedic Surgeon",
        "precautions": [
            "Maintain a healthy body weight to reduce mechanical stress on weight-bearing joints (knees and hips)",
            "Engage in low-impact physical activities such as swimming, cycling, and gentle water aerobics",
            "Apply heat packs for joint stiffness and cold packs for acute swelling or flare-ups",
            "Use ergonomic supportive footwear with cushioned soles"
        ],
        "diet": {
            "recommended": ["Omega-3 rich foods (walnuts, salmon, flaxseeds)", "Turmeric with black pepper", "Leafy green vegetables", "Bone broth"],
            "avoid": ["Fried foods high in advanced glycation end products (AGEs)", "Refined sugars", "Excess red meat"]
        },
        "medications": ["Paracetamol", "Topical NSAID gels (Diclofenac)", "Glucosamine and Chondroitin supplements"]
    },
    "Arthritis": {
        "description": "Inflammation of one or more joints, causing pain, swelling, warmth, and stiffness that can worsen with age.",
        "severity": "Moderate",
        "specialist": "Rheumatologist",
        "precautions": [
            "Participate in physical therapy to strengthen joint-supporting muscle groups",
            "Practice range-of-motion exercises every morning to alleviate joint stiffness",
            "Balance periods of active physical exertion with sufficient joint rest",
            "Use assistive ergonomic devices for daily tasks if hand joints are involved"
        ],
        "diet": {
            "recommended": ["Anti-inflammatory Mediterranean diet", "Extra virgin olive oil", "Tart cherries", "Ginger tea", "Fatty fish"],
            "avoid": ["Processed snacks", "Trans fats", "Sugary sodas", "Excessive alcohol"]
        },
        "medications": ["NSAIDs (Celecoxib, Naproxen)", "DMARDs (Methotrexate under specialist supervision)", "Corticosteroids"]
    },
    "(vertigo) Paroymsal  Positional Vertigo": {
        "description": "Benign Paroxysmal Positional Vertigo (BPPV) is an inner ear disorder causing brief episodes of mild to intense dizziness or spinning sensations triggered by specific head movements.",
        "severity": "Moderate",
        "specialist": "ENT Specialist (Otolaryngologist) / Neurologist",
        "precautions": [
            "Undergo the Epley maneuver performed by a trained healthcare professional to reposition inner ear crystals",
            "Avoid sudden, jerky head movements or bending down rapidly",
            "Sleep with your head elevated slightly on two pillows",
            "Sit down immediately upon feeling dizzy to prevent accidental falls"
        ],
        "diet": {
            "recommended": ["Hydrating fluids and water throughout the day", "Magnesium and Vitamin D rich foods", "Ginger tea"],
            "avoid": ["Excess salt intake (which alters inner ear fluid balance)", "Caffeine", "Alcohol"]
        },
        "medications": ["Betahistine", "Dimenhydrinate / Meclizine (for acute nausea)", "Vestibular rehabilitation exercises"]
    },
    "Acne": {
        "description": "A chronic inflammatory skin condition that occurs when hair follicles become clogged with oil and dead skin cells, causing pimples, blackheads, and cysts.",
        "severity": "Mild",
        "specialist": "Dermatologist",
        "precautions": [
            "Wash your face gently twice a day with a mild, non-comedogenic cleanser",
            "Avoid popping, squeezing, or picking at blemishes to prevent scarring and infection",
            "Use water-based, oil-free skincare, sunscreen, and cosmetic products",
            "Wash pillowcases and clean smartphone screens frequently"
        ],
        "diet": {
            "recommended": ["Low-glycemic whole foods", "Zinc-rich pumpkin seeds", "Antioxidant-rich green tea", "Leafy green vegetables"],
            "avoid": ["Skim milk and whey protein powders", "Sugary baked goods and candy", "Greasy fast foods"]
        },
        "medications": ["Benzoyl Peroxide", "Topical Retinoids (Adapalene)", "Salicylic Acid Cleanser", "Clindamycin topical"]
    },
    "Urinary tract infection": {
        "description": "An infection in any part of the urinary system (kidneys, ureters, bladder, or urethra), most commonly involving the bladder and urethra.",
        "severity": "Moderate",
        "specialist": "Urologist / General Physician",
        "precautions": [
            "Drink plenty of water (at least 2.5 - 3 liters daily) to flush bacteria out of the urinary tract",
            "Urinate promptly when the urge arises; do not hold urine for extended periods",
            "Wipe from front to back after using the toilet to avoid spreading bacteria from the anal region",
            "Urinate soon after sexual intercourse to clear potential bacteria"
        ],
        "diet": {
            "recommended": ["Pure unsweetened cranberry juice", "Probiotic yogurt/kefir", "Vitamin C rich citrus", "Plenty of clean water"],
            "avoid": ["Caffeine, coffee, and black tea", "Alcohol", "Spicy foods", "Artificial sweeteners which irritate the bladder"]
        },
        "medications": ["Nitrofurantoin", "Fosfomycin", "Ciprofloxacin / Trimethoprim (under prescription)", "Phenazopyridine for pain"]
    },
    "Psoriasis": {
        "description": "A chronic autoimmune skin disease that causes skin cells to multiply up to 10 times faster than normal, resulting in raised, red patches covered with silvery scales.",
        "severity": "Moderate",
        "specialist": "Dermatologist",
        "precautions": [
            "Keep skin moisturized throughout the day with thick, fragrance-free ointments or creams",
            "Take short lukewarm baths with colloidal oatmeal or bath oils; avoid hot water",
            "Get small, controlled amounts of natural sunlight exposure",
            "Manage emotional stress and avoid skin trauma, cuts, or sunburns (Koebner phenomenon)"
        ],
        "diet": {
            "recommended": ["Anti-inflammatory Omega-3 foods (salmon, flaxseeds)", "Turmeric", "Colorful vegetables and berries"],
            "avoid": ["Nightshade vegetables (tomatoes, eggplants in sensitive individuals)", "Alcohol", "Red meat", "Gluten if sensitive"]
        },
        "medications": ["Topical Corticosteroids", "Calcipotriol (Vitamin D analogue)", "Coal tar preparations", "Biologic therapy for severe cases"]
    },
    "Impetigo": {
        "description": "A highly contagious superficial bacterial skin infection that mainly affects infants and young children, causing red sores that rupture, ooze for a few days, and form honey-colored crusts.",
        "severity": "Mild to Moderate",
        "specialist": "Dermatologist / Pediatrician",
        "precautions": [
            "Wash the infected skin gently with antibacterial soap and warm water, and cover loosely with gauze",
            "Wash the patient's clothes, bedding, and towels daily at high temperatures and avoid sharing them",
            "Keep nails trimmed short and discourage touching or scratching sores",
            "Complete the entire course of prescribed topical or oral antibiotics"
        ],
        "diet": {
            "recommended": ["Immune-supportive nutrient-rich foods", "Fresh fruits", "Warm hydrating broths", "Adequate protein"],
            "avoid": ["Excessive sugary snacks", "Processed junk foods"]
        },
        "medications": ["Mupirocin 2% topical ointment", "Fusidic acid cream", "Oral Cephalexin or Amoxicillin-Clavulanate if widespread"]
    }
}

ORGAN_CONDITIONS_DATA = {
    "Heart Disease": {
        "description": "Cardiovascular disorders involving narrowed or blocked coronary vessels, arrhythmias, or myocardial dysfunction, increasing the risk of cardiac events.",
        "severity": "High to Emergency",
        "specialist": "Cardiologist",
        "precautions": [
            "Maintain blood pressure under 120/80 mmHg and manage LDL cholesterol",
            "Adopt 150 minutes of weekly moderate aerobic physical activity",
            "Quit all tobacco products and avoid second-hand smoke exposure",
            "Take prescribed statins and cardio-protective drugs regularly"
        ],
        "diet": {
            "recommended": ["DASH / Mediterranean diet", "Walnuts, almonds", "Salmon & chia seeds", "Oats & barley", "Garlic & olive oil"],
            "avoid": ["Saturated & trans fats", "High-sodium processed meats", "Refined carbohydrates & sugary snacks", "Excess alcohol"]
        },
        "medications": ["Aspirin", "Atorvastatin / Rosuvastatin", "ACE Inhibitors / ARBs", "Beta-blockers"]
    },
    "Diabetes": {
        "description": "A metabolic disorder resulting from impaired insulin secretion or cellular resistance, leading to persistent hyperglycemia and multi-organ risks.",
        "severity": "High",
        "specialist": "Endocrinologist / Diabetologist",
        "precautions": [
            "Check fasting and post-meal blood sugar levels routinely and log results",
            "Inspect feet daily for cuts, numbness, or pressure spots",
            "Keep HbA1c levels below 7.0% through diet and medication adherence",
            "Schedule annual diabetic retinopathy eye exams and kidney function checks"
        ],
        "diet": {
            "recommended": ["Low-glycemic whole grains (quinoa, millets)", "Lentils & legumes", "Bitter gourd & fenugreek", "Leafy green vegetables"],
            "avoid": ["Refined white sugar and syrups", "Fruit juices & sodas", "White bread and bakery pastries", "Fried snacks"]
        },
        "medications": ["Metformin", "SGLT2 inhibitors (Empagliflozin)", "GLP-1 receptor agonists", "Insulin therapy"]
    },
    "Chronic Kidney Disease": {
        "description": "Gradual deterioration of renal filtering function over months or years, leading to accumulation of metabolic wastes and fluid electrolyte imbalance.",
        "severity": "High to Critical",
        "specialist": "Nephrologist",
        "precautions": [
            "Strictly control blood pressure and blood sugar to protect remaining nephrons",
            "Avoid NSAID painkillers (like ibuprofen and naproxen) which cause kidney toxicity",
            "Monitor serum creatinine, eGFR, and urinary albumin levels every 3-6 months",
            "Manage daily fluid intake as advised by your nephrologist"
        ],
        "diet": {
            "recommended": ["Controlled-protein meal plans", "Low-potassium fruits (apples, berries, pineapple)", "Cabbage, cauliflower", "Egg whites"],
            "avoid": ["High-sodium foods & table salt", "High-potassium foods (bananas, potatoes, tomatoes) if advised", "High-phosphorus colas & processed meats"]
        },
        "medications": ["ACE inhibitors / ARBs for renal protection", "Phosphate binders", "Erythropoietin-stimulating agents if anemic"]
    },
    "Liver Disease": {
        "description": "Hepatic inflammation or progressive tissue fibrosis (steatosis, hepatitis, cirrhosis) impairing bile secretion, protein synthesis, and metabolic clearance.",
        "severity": "High",
        "specialist": "Hepatologist / Gastroenterologist",
        "precautions": [
            "Complete abstinence from alcohol and avoidance of unprescribed medications",
            "Engage in daily aerobic exercise to reduce hepatic fat accumulation",
            "Get vaccinated against Hepatitis A and Hepatitis B",
            "Maintain periodic liver ultrasound scans and liver enzyme blood panels"
        ],
        "diet": {
            "recommended": ["High-fiber plant-based diet", "Black coffee (hepatoprotective properties)", "Green leafy vegetables", "Nuts & olive oil"],
            "avoid": ["Deep fried & greasy fast foods", "Fructose-sweetened beverages", "Raw or undercooked shellfish", "High-sodium foods"]
        },
        "medications": ["Silymarin (Milk Thistle Extract)", "Ursodeoxycholic Acid (UDCA)", "Vitamin E in select NAFLD cases"]
    },
    "Parkinsons Disease": {
        "description": "A neurodegenerative disease affecting the substantia nigra, resulting in dopamine deficiency and leading to tremors, rigidity, bradykinesia, and postural instability.",
        "severity": "High",
        "specialist": "Movement Disorder Specialist / Neurologist",
        "precautions": [
            "Participate in physical therapy, gait training, and speech-language therapy (LSVT LOUD)",
            "Install home safety modifications (grab bars, non-slip mats, removal of trip hazards)",
            "Take dopaminergic medications at precise, consistent times daily",
            "Perform daily stretching, balance, and aerobic exercises to sustain motor function"
        ],
        "diet": {
            "recommended": ["Antioxidant-rich berries & dark leafy greens", "Omega-3 rich walnuts & seeds", "High-fiber foods with abundant water to prevent constipation"],
            "avoid": ["High-protein meals close to Levodopa medication timing (competes for absorption)", "Excessive saturated fats"]
        },
        "medications": ["Levodopa-Carbidopa", "Dopamine Agonists (Pramipexole, Ropinirole)", "MAO-B Inhibitors (Rasagiline)"]
    }
}


def get_disease_info(disease_name: str) -> dict:
    """Retrieve formatted medical information for a given disease name."""
    clean_name = disease_name.strip()
    if clean_name in CLINICAL_DATA:
        return CLINICAL_DATA[clean_name]
    for key, data in CLINICAL_DATA.items():
        if key.strip().lower() == clean_name.lower():
            return data
    if clean_name in ORGAN_CONDITIONS_DATA:
        return ORGAN_CONDITIONS_DATA[clean_name]
    for key, data in ORGAN_CONDITIONS_DATA.items():
        if key.strip().lower() == clean_name.lower():
            return data

    return {
        "description": f"Condition characterized by specified clinical signs and symptoms relating to {disease_name}.",
        "severity": "Moderate",
        "specialist": "General Physician / Specialist",
        "precautions": [
            "Consult a certified physician for accurate clinical diagnosis",
            "Monitor progression of symptoms closely",
            "Ensure adequate rest, hydration, and wholesome nutrition",
            "Avoid self-medicating with antibiotics or heavy analgesics"
        ],
        "diet": {
            "recommended": ["Fresh vegetables", "Whole grains", "Hydrating fluids", "Balanced light meals"],
            "avoid": ["Deep-fried greasy foods", "High-sodium processed snacks", "Alcohol and smoking"]
        },
        "medications": ["Medications prescribed after diagnostic consultation"]
    }
