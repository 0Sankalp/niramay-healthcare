/**
 * NIRAMAY - Intelligent Multi-Disease Diagnostic Decision Support System
 * Pure React 18 Frontend Application with Real-Time ML Engine Integration
 * Created by Sankalp (Roll No: 2512000140143) & Vansh (Roll No: 2512000140187)
 * GL Bajaj College of Technology and Management, Greater Noida
 */

const { useState, useEffect, useRef, useMemo } = React;

// 132 Standardized Medical Symptoms Database
const SYMPTOMS_DATABASE = [
  { id: 'itching', label: 'Itching', category: 'Skin' },
  { id: 'skin_rash', label: 'Skin Rash', category: 'Skin' },
  { id: 'nodal_skin_eruptions', label: 'Nodal Skin Eruptions', category: 'Skin' },
  { id: 'continuous_sneezing', label: 'Continuous Sneezing', category: 'Respiratory' },
  { id: 'shivering', label: 'Shivering', category: 'General / Fever' },
  { id: 'chills', label: 'Chills', category: 'General / Fever' },
  { id: 'joint_pain', label: 'Joint Pain', category: 'Joint & Muscle' },
  { id: 'stomach_pain', label: 'Stomach Pain', category: 'Digestive' },
  { id: 'acidity', label: 'Acidity', category: 'Digestive' },
  { id: 'ulcers_on_tongue', label: 'Ulcers on Tongue', category: 'Digestive' },
  { id: 'muscle_wasting', label: 'Muscle Wasting', category: 'Joint & Muscle' },
  { id: 'vomiting', label: 'Vomiting', category: 'Digestive' },
  { id: 'burning_micturition', label: 'Burning Micturition', category: 'General / Fever' },
  { id: 'spotting_urination', label: 'Spotting Urination', category: 'General / Fever' },
  { id: 'fatigue', label: 'Fatigue / Weakness', category: 'General / Fever' },
  { id: 'weight_gain', label: 'Weight Gain', category: 'General / Fever' },
  { id: 'anxiety', label: 'Anxiety / Restlessness', category: 'Neurological' },
  { id: 'cold_hands_and_feets', label: 'Cold Hands & Feet', category: 'General / Fever' },
  { id: 'mood_swings', label: 'Mood Swings', category: 'Neurological' },
  { id: 'weight_loss', label: 'Weight Loss', category: 'General / Fever' },
  { id: 'restlessness', label: 'Restlessness', category: 'Neurological' },
  { id: 'lethargy', label: 'Lethargy', category: 'General / Fever' },
  { id: 'patches_in_throat', label: 'Patches in Throat', category: 'Respiratory' },
  { id: 'irregular_sugar_level', label: 'Irregular Sugar Level', category: 'General / Fever' },
  { id: 'cough', label: 'Cough', category: 'Respiratory' },
  { id: 'high_fever', label: 'High Fever', category: 'General / Fever' },
  { id: 'sunken_eyes', label: 'Sunken Eyes', category: 'General / Fever' },
  { id: 'breathlessness', label: 'Breathlessness / Shortness of Breath', category: 'Respiratory' },
  { id: 'sweating', label: 'Sweating', category: 'General / Fever' },
  { id: 'dehydration', label: 'Dehydration', category: 'Digestive' },
  { id: 'indigestion', label: 'Indigestion', category: 'Digestive' },
  { id: 'headache', label: 'Headache', category: 'Neurological' },
  { id: 'yellowish_skin', label: 'Yellowish Skin (Jaundice)', category: 'Skin' },
  { id: 'dark_urine', label: 'Dark Urine', category: 'Digestive' },
  { id: 'nausea', label: 'Nausea', category: 'Digestive' },
  { id: 'loss_of_appetite', label: 'Loss of Appetite', category: 'Digestive' },
  { id: 'pain_behind_the_eyes', label: 'Pain Behind Eyes', category: 'Neurological' },
  { id: 'back_pain', label: 'Back Pain', category: 'Joint & Muscle' },
  { id: 'constipation', label: 'Constipation', category: 'Digestive' },
  { id: 'abdominal_pain', label: 'Abdominal Pain', category: 'Digestive' },
  { id: 'diarrhoea', label: 'Diarrhoea / Loose Motions', category: 'Digestive' },
  { id: 'mild_fever', label: 'Mild Fever', category: 'General / Fever' },
  { id: 'yellow_urine', label: 'Yellow Urine', category: 'Digestive' },
  { id: 'yellowing_of_eyes', label: 'Yellowing of Eyes', category: 'Skin' },
  { id: 'acute_liver_failure', label: 'Acute Liver Failure Signs', category: 'Digestive' },
  { id: 'swelling_of_stomach', label: 'Swelling of Stomach', category: 'Digestive' },
  { id: 'blurred_and_distorted_vision', label: 'Blurred / Distorted Vision', category: 'Neurological' },
  { id: 'phlegm', label: 'Phlegm / Sputum', category: 'Respiratory' },
  { id: 'throat_irritation', label: 'Throat Irritation / Sore Throat', category: 'Respiratory' },
  { id: 'redness_of_eyes', label: 'Redness of Eyes', category: 'General / Fever' },
  { id: 'sinus_pressure', label: 'Sinus Pressure / Congestion', category: 'Respiratory' },
  { id: 'runny_nose', label: 'Runny Nose', category: 'Respiratory' },
  { id: 'congestion', label: 'Chest Congestion', category: 'Respiratory' },
  { id: 'chest_pain', label: 'Chest Pain / Angina', category: 'Respiratory' },
  { id: 'weakness_in_limbs', label: 'Weakness in Limbs', category: 'Neurological' },
  { id: 'fast_heart_rate', label: 'Fast Heart Rate / Palpitations', category: 'General / Fever' },
  { id: 'pain_during_bowel_movements', label: 'Pain During Bowel Movements', category: 'Digestive' },
  { id: 'pain_in_anal_region', label: 'Pain in Anal Region', category: 'Digestive' },
  { id: 'bloody_stool', label: 'Bloody Stool', category: 'Digestive' },
  { id: 'irritation_in_anus', label: 'Irritation in Anus', category: 'Digestive' },
  { id: 'neck_pain', label: 'Neck Pain / Stiffness', category: 'Joint & Muscle' },
  { id: 'dizziness', label: 'Dizziness / Vertigo', category: 'Neurological' },
  { id: 'cramps', label: 'Muscle Cramps', category: 'Joint & Muscle' },
  { id: 'bruising', label: 'Skin Bruising', category: 'Skin' },
  { id: 'obesity', label: 'Obesity', category: 'General / Fever' },
  { id: 'swollen_legs', label: 'Swollen Legs / Edema', category: 'Joint & Muscle' },
  { id: 'swollen_blood_vessels', label: 'Swollen Blood Vessels', category: 'General / Fever' },
  { id: 'puffy_face_and_eyes', label: 'Puffy Face & Eyes', category: 'Skin' },
  { id: 'enlarged_thyroid', label: 'Enlarged Thyroid (Goiter)', category: 'General / Fever' },
  { id: 'brittle_nails', label: 'Brittle Nails', category: 'Skin' },
  { id: 'swollen_extremeties', label: 'Swollen Extremities', category: 'Joint & Muscle' },
  { id: 'excessive_hunger', label: 'Excessive Hunger (Polyphagia)', category: 'Digestive' },
  { id: 'extra_marital_contacts', label: 'STD Exposure Risk', category: 'General / Fever' },
  { id: 'drying_and_tingling_lips', label: 'Drying & Tingling Lips', category: 'Skin' },
  { id: 'slurred_speech', label: 'Slurred Speech', category: 'Neurological' },
  { id: 'knee_pain', label: 'Knee Pain', category: 'Joint & Muscle' },
  { id: 'hip_joint_pain', label: 'Hip Joint Pain', category: 'Joint & Muscle' },
  { id: 'muscle_weakness', label: 'Muscle Weakness', category: 'Joint & Muscle' },
  { id: 'stiff_neck', label: 'Stiff Neck', category: 'Joint & Muscle' },
  { id: 'swelling_joints', label: 'Swollen Joints', category: 'Joint & Muscle' },
  { id: 'movement_stiffness', label: 'Movement Stiffness', category: 'Joint & Muscle' },
  { id: 'spinning_movements', label: 'Spinning Sensation / Vertigo', category: 'Neurological' },
  { id: 'loss_of_balance', label: 'Loss of Balance', category: 'Neurological' },
  { id: 'unsteadiness', label: 'Unsteadiness / Gait Instability', category: 'Neurological' },
  { id: 'weakness_of_one_body_side', label: 'One-Sided Weakness (Hemiparesis)', category: 'Neurological' },
  { id: 'loss_of_smell', label: 'Loss of Smell (Anosmia)', category: 'Neurological' },
  { id: 'bladder_discomfort', label: 'Bladder Discomfort', category: 'General / Fever' },
  { id: 'foul_smell_of_urine', label: 'Foul-Smelling Urine', category: 'General / Fever' },
  { id: 'continuous_feel_of_urine', label: 'Urinary Urgency / Frequency', category: 'General / Fever' },
  { id: 'passage_of_gases', label: 'Flatulence / Gas', category: 'Digestive' },
  { id: 'internal_itching', label: 'Internal Itching', category: 'General / Fever' },
  { id: 'toxic_look_(typhos)', label: 'Toxic Facial Appearance', category: 'General / Fever' },
  { id: 'depression', label: 'Depression', category: 'Neurological' },
  { id: 'irritability', label: 'Irritability', category: 'Neurological' },
  { id: 'muscle_pain', label: 'Muscle Pain / Myalgia', category: 'Joint & Muscle' },
  { id: 'altered_sensorium', label: 'Altered Consciousness / Confusion', category: 'Neurological' },
  { id: 'red_spots_over_body', label: 'Red Spots on Body (Petechiae)', category: 'Skin' },
  { id: 'belly_pain', label: 'Lower Belly Pain', category: 'Digestive' },
  { id: 'abnormal_menstruation', label: 'Abnormal Menstruation', category: 'General / Fever' },
  { id: 'dischromic_patches', label: 'Discolored Skin Patches', category: 'Skin' },
  { id: 'watering_from_eyes', label: 'Watery Eyes', category: 'General / Fever' },
  { id: 'increased_appetite', label: 'Increased Appetite', category: 'Digestive' },
  { id: 'polyuria', label: 'Frequent Urination (Polyuria)', category: 'General / Fever' },
  { id: 'family_history', label: 'Family History of Condition', category: 'General / Fever' },
  { id: 'mucoid_sputum', label: 'Mucoid Sputum', category: 'Respiratory' },
  { id: 'rusty_sputum', label: 'Rusty Sputum', category: 'Respiratory' },
  { id: 'lack_of_concentration', label: 'Lack of Concentration', category: 'Neurological' },
  { id: 'visual_disturbances', label: 'Visual Aura / Disturbances', category: 'Neurological' },
  { id: 'receiving_blood_transfusion', label: 'Recent Blood Transfusion', category: 'General / Fever' },
  { id: 'receiving_unsterile_injections', label: 'Unsterile Injections', category: 'General / Fever' },
  { id: 'coma', label: 'Unconsciousness / Coma', category: 'Neurological' },
  { id: 'stomach_bleeding', label: 'GI / Stomach Bleeding', category: 'Digestive' },
  { id: 'distention_of_abdomen', label: 'Abdominal Distension', category: 'Digestive' },
  { id: 'history_of_alcohol_consumption', label: 'Chronic Alcohol Consumption', category: 'Digestive' },
  { id: 'fluid_overload', label: 'Fluid Overload', category: 'General / Fever' },
  { id: 'blood_in_sputum', label: 'Blood in Sputum (Hemoptysis)', category: 'Respiratory' },
  { id: 'prominent_veins_on_calf', label: 'Varicose Veins on Calf', category: 'General / Fever' },
  { id: 'palpitations', label: 'Heart Palpitations', category: 'General / Fever' },
  { id: 'painful_walking', label: 'Painful Walking', category: 'Joint & Muscle' },
  { id: 'pus_filled_pimples', label: 'Pus-Filled Pimples', category: 'Skin' },
  { id: 'blackheads', label: 'Blackheads', category: 'Skin' },
  { id: 'scurring', label: 'Skin Scarring', category: 'Skin' },
  { id: 'skin_peeling', label: 'Skin Peeling', category: 'Skin' },
  { id: 'silver_like_dusting', label: 'Silver-Like Dusting / Scales', category: 'Skin' },
  { id: 'small_dents_in_nails', label: 'Small Dents in Nails (Pitting)', category: 'Skin' },
  { id: 'inflammatory_nails', label: 'Inflammatory Nails (Paronychia)', category: 'Skin' },
  { id: 'blister', label: 'Skin Blisters', category: 'Skin' },
  { id: 'red_sore_around_nose', label: 'Red Sores Around Nose (Impetigo)', category: 'Skin' },
  { id: 'yellow_crust_ooze', label: 'Yellow Crust / Oozing', category: 'Skin' }
];

const PRESETS = [
  { name: 'Dengue Profile', symptoms: ['skin_rash', 'chills', 'joint_pain', 'vomiting', 'high_fever', 'headache', 'pain_behind_the_eyes', 'muscle_pain', 'red_spots_over_body'] },
  { name: 'Malaria Profile', symptoms: ['chills', 'vomiting', 'high_fever', 'sweating', 'headache', 'nausea', 'muscle_pain'] },
  { name: 'Diabetes Signs', symptoms: ['fatigue', 'weight_loss', 'excessive_hunger', 'increased_appetite', 'polyuria', 'blurred_and_distorted_vision'] },
  { name: 'Asthma Profile', symptoms: ['fatigue', 'cough', 'high_fever', 'breathlessness', 'chest_pain', 'mucoid_sputum'] },
  { name: 'Migraine', symptoms: ['acidity', 'indigestion', 'headache', 'blurred_and_distorted_vision', 'visual_disturbances', 'irritability'] }
];

// =========================================================================
// MAIN APP ROOT COMPONENT (THEME & STATE MANAGER)
// =========================================================================
function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('niramay_theme') || 'dark';
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('niramay_patient');
    const active = localStorage.getItem('niramay_session_active');
    if (saved && active === 'true') {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });

  const [creatorUser, setCreatorUser] = useState(() => {
    const saved = localStorage.getItem('niramay_creator');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });

  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [lastPredictionResult, setLastPredictionResult] = useState(null);

  // Apply theme class to <html> and <body>
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (theme === 'light') {
      root.classList.remove('dark');
      body.classList.remove('bg-slate-950', 'text-slate-100');
      body.classList.add('bg-slate-50', 'text-slate-900', 'light-theme');
    } else {
      root.classList.add('dark');
      body.classList.remove('bg-slate-50', 'text-slate-900', 'light-theme');
      body.classList.add('bg-slate-950', 'text-slate-100');
    }
    localStorage.setItem('niramay_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = (patientData) => {
    setUser(patientData);
    localStorage.setItem('niramay_patient', JSON.stringify(patientData));
    localStorage.setItem('niramay_session_active', 'true');
  };

  const handleCreatorLogin = (creatorData) => {
    setCreatorUser(creatorData);
    localStorage.setItem('niramay_creator', JSON.stringify(creatorData));
    if (!user) {
      const demo = {
        name: "Sankalp Dubey",
        email: "sankalp.dubey@glbajaj.ac.in",
        phone: "+91 9876543210",
        age: 23,
        gender: "Male",
        user_id: "NIR-PAT-78214"
      };
      handleLogin(demo);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCreatorUser(null);
    localStorage.removeItem('niramay_patient');
    localStorage.removeItem('niramay_creator');
    localStorage.removeItem('niramay_session_active');
  };

  // 1. IF NOT LOGGED IN: ONLY RENDER LANDING GATEWAY (No tabs or symptoms)
  if (!user) {
    return (
      <LandingGateway 
        theme={theme}
        toggleTheme={toggleTheme}
        onLogin={handleLogin} 
        onCreatorLogin={handleCreatorLogin} 
      />
    );
  }

  // 2. IF LOGGED IN: RENDER FULL DIAGNOSTIC DASHBOARD
  return (
    <Dashboard 
      user={user} 
      setUser={setUser}
      creatorUser={creatorUser}
      theme={theme}
      toggleTheme={toggleTheme}
      onLogout={handleLogout}
      historyModalOpen={historyModalOpen}
      setHistoryModalOpen={setHistoryModalOpen}
      reportModalOpen={reportModalOpen}
      setReportModalOpen={setReportModalOpen}
      lastPredictionResult={lastPredictionResult}
      setLastPredictionResult={setLastPredictionResult}
    />
  );
}

// =========================================================================
// 1. FRONT LANDING GATEWAY COMPONENT
// =========================================================================
function LandingGateway({ theme, toggleTheme, onLogin, onCreatorLogin }) {
  const [tab, setTab] = useState('patient');
  const [subView, setSubView] = useState('signin');

  const [loginIdentifier, setLoginIdentifier] = useState('sankalp.dubey@glbajaj.ac.in');
  const [loginPassword, setLoginPassword] = useState('12345678');
  
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAge, setRegAge] = useState(23);
  const [regGender, setRegGender] = useState('Male');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regChannel, setRegChannel] = useState('mobile');

  const [forgotIdentifier, setForgotIdentifier] = useState('sankalp.dubey@glbajaj.ac.in');
  const [forgotChannel, setForgotChannel] = useState('mobile');

  const [otpTarget, setOtpTarget] = useState('');
  const [otpChannelLabel, setOtpChannelLabel] = useState('Mobile SMS');
  const [otpCodeInput, setOtpCodeInput] = useState('');
  const [activePurpose, setActivePurpose] = useState('');
  const [pendingRegData, setPendingRegData] = useState(null);

  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [creatorEmail, setCreatorEmail] = useState('sankalp@glbajaj.ac.in');
  const [creatorPin, setCreatorPin] = useState('1234');

  const [loading, setLoading] = useState(false);

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { label: '', color: '' };
    if (pwd.length < 8) return { label: 'Weak (min 8 chars)', color: 'text-rose-400' };
    const hasUpper = /[A-Z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecial = /[^A-Za-z0-9]/.test(pwd);
    if (hasUpper && hasNumber && hasSpecial) return { label: 'Strong Password', color: 'text-emerald-400' };
    if (hasUpper && hasNumber) return { label: 'Moderate Password', color: 'text-amber-400' };
    return { label: 'Weak (Add digits/symbols)', color: 'text-rose-400' };
  };

  const handleQuickDemo = () => {
    const demo = {
      name: "Sankalp Dubey",
      email: "sankalp.dubey@glbajaj.ac.in",
      phone: "+91 9876543210",
      age: 23,
      gender: "Male",
      user_id: "NIR-PAT-78214"
    };
    onLogin(demo);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const demoNames = ["Sankalp Dubey", "Vansh Gupta", "Aarav Sharma", "Rohan Verma"];
      const rName = demoNames[Math.floor(Math.random() * demoNames.length)];
      const rEmail = rName.toLowerCase().replace(" ", ".") + "@gmail.com";
      const res = await fetch("/api/auth/patient/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: rName, email: rEmail, age: 23, gender: "Male" })
      });
      const data = await res.json();
      if (data.status === "success") {
        onLogin(data.patient);
      } else {
        alert("Google sign-in error.");
      }
    } catch (e) {
      alert("Google auth failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/patient/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: loginIdentifier, password: loginPassword })
      });
      const data = await res.json();
      if (data.status === "success") {
        onLogin(data.patient);
      } else {
        alert(data.message || "Invalid credentials.");
      }
    } catch (e) {
      alert("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (regPassword !== regConfirmPassword) {
      alert("⚠️ Passwords do not match. Please re-enter the password again.");
      return;
    }
    if (regPassword.length < 8) {
      alert("⚠️ Password must be at least 8 characters long.");
      return;
    }
    setLoading(true);
    const target = regChannel === 'mobile' ? regPhone : regEmail;
    setPendingRegData({ name: regName, email: regEmail, phone: regPhone, age: regAge, gender: regGender, password: regPassword });
    try {
      const res = await fetch("/api/auth/patient/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: target, channel: regChannel, purpose: "register_verification" })
      });
      const data = await res.json();
      if (data.status === "success") {
        setOtpTarget(target);
        setOtpChannelLabel(data.channel || (regChannel === 'mobile' ? 'Mobile SMS' : 'Email'));
        setActivePurpose('register');
        setSubView('verifyOtp');
        alert(`📩 Verification OTP Dispatched!\nPlease check your ${data.channel || 'messages'} for the 6-digit code.`);
      } else {
        alert(data.message || "Registration OTP dispatch error.");
      }
    } catch (e) {
      alert("Request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    if (!forgotIdentifier) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/patient/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: forgotIdentifier, channel: forgotChannel, purpose: "reset_password" })
      });
      const data = await res.json();
      if (data.status === "success") {
        setOtpTarget(forgotIdentifier);
        setOtpChannelLabel(data.channel || (forgotChannel === 'mobile' ? 'Mobile SMS' : 'Email'));
        setActivePurpose('reset_password');
        setSubView('verifyOtp');
        alert(`📩 Security OTP Dispatched!\nPlease check your ${data.channel || 'messages'} for the 6-digit code.`);
      } else {
        alert(data.message || "OTP error.");
      }
    } catch (e) {
      alert("Request error.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otpCodeInput || otpCodeInput.length !== 6) {
      alert("Please enter the complete 6-digit code.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/patient/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: otpTarget, otp_code: otpCodeInput })
      });
      const data = await res.json();
      if (data.status === "success") {
        if (activePurpose === 'register' && pendingRegData) {
          const regRes = await fetch("/api/auth/patient/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(pendingRegData)
          });
          const regData = await regRes.json();
          if (regData.status === "success") {
            alert(`🎉 Verification Successful!\nAccount created for ${regData.patient.name}.\nAssigned User ID: ${regData.patient.user_id}`);
            onLogin(regData.patient);
          } else {
            alert(regData.message || "Registration failed.");
          }
        } else {
          setSubView('resetPassword');
        }
      } else {
        alert(data.message || "Invalid OTP code.");
      }
    } catch (e) {
      alert("Validation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      alert("⚠️ Passwords do not match. Please re-enter the password again.");
      return;
    }
    if (newPassword.length < 8) {
      alert("⚠️ Password must be at least 8 characters long.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/patient/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: otpTarget, new_password: newPassword })
      });
      const data = await res.json();
      if (data.status === "success") {
        alert("🎉 Password updated successfully! Opening your dashboard...");
        if (data.patient) onLogin(data.patient);
        else setSubView('signin');
      } else {
        alert(data.message || "Password update error.");
      }
    } catch (e) {
      alert("Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreatorAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/creator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: creatorEmail, pin: creatorPin })
      });
      const data = await res.json();
      if (data.status === "success") {
        onCreatorLogin(data.creator);
      } else {
        alert(data.message || "Invalid PIN.");
      }
    } catch (e) {
      alert("Auth error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between p-4 sm:p-6 lg:p-8 relative overflow-hidden ${theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      {/* Radiant Background Lights */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-cyan-500/15 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-indigo-600/15 blur-3xl pointer-events-none"></div>

      {/* Header with Theme Option */}
      <header className="max-w-5xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10 py-2 border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500 via-cyan-400 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-cyan-500/30">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight">NIRAMAY <span className="text-gradient font-bold text-sm tracking-normal">निरामय</span></h1>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 uppercase tracking-wider">Healthcare AI</span>
            </div>
            <p className="text-xs opacity-75 font-medium">G.L. Bajaj College of Technology &amp; Management, Greater Noida</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* THEME TOGGLE BUTTON */}
          <button 
            type="button" 
            onClick={toggleTheme}
            className={`px-3 py-1 text-xs font-semibold rounded-full border flex items-center gap-1.5 transition-all ${
              theme === 'light' 
                ? 'bg-slate-200 border-slate-300 text-slate-800 hover:bg-slate-300' 
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
            }`}
            title="Toggle Light / Dark Luxury Theme"
          >
            <span>{theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Theme'}</span>
          </button>

          <span className="px-3 py-1 text-[11px] font-semibold rounded-full bg-slate-900/60 border border-slate-700/60 text-slate-300 hidden md:inline">
            MCA Mini Project (BMC-353)
          </span>

          <button 
            type="button" 
            onClick={handleQuickDemo}
            className="px-3.5 py-1 text-xs font-bold rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5"
          >
            <span>⚡</span> <span>1-Click Test Demo</span>
          </button>
        </div>
      </header>

      {/* Main Content & Auth Gateway */}
      <main className="max-w-5xl mx-auto w-full my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Column: Information & Creators */}
        <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Intelligent Clinical Decision Support Platform
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Smart Diagnostics, <br/>
            <span className="text-gradient">Early Detection &amp; Care</span>
          </h2>
          
          <p className="text-sm opacity-80 leading-relaxed max-w-lg mx-auto lg:mx-0">
            Access multi-symptom disease screening across 41 conditions, dedicated cardiac, diabetes, kidney, liver, and neurological risk assessments, instant AI health triage, and exportable clinical summary reports.
          </p>

          {/* Academic Credits Block */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5 text-xs text-left max-w-lg mx-auto lg:mx-0">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400 font-medium">Department:</span>
              <strong className="text-slate-200">Department of Master of Computer Applications</strong>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-slate-400 font-medium">Institution:</span>
              <strong className="text-slate-200">GL Bajaj College of Technology &amp; Management</strong>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-400 font-medium">Project Creators:</span>
              <span className="text-slate-200">
                <strong className="text-cyan-300">Sankalp</strong> (2512000140143) &amp; <strong className="text-cyan-300">Vansh</strong> (2512000140187)
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Authentication Card */}
        <div className="lg:col-span-6 max-w-md w-full mx-auto">
          <div className="glass-card p-6 sm:p-7 border-slate-700/80 bg-slate-900/90 shadow-2xl shadow-cyan-500/10 rounded-3xl relative">
            
            {/* Tab Navigation */}
            <div className="flex border-b border-slate-800 mb-5">
              <button 
                type="button" 
                onClick={() => setTab('patient')} 
                className={`flex-1 pb-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${tab === 'patient' ? 'text-cyan-400 border-b-2 border-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <span>👤</span> <span>Patient Portal</span>
              </button>
              <button 
                type="button" 
                onClick={() => setTab('creator')} 
                className={`flex-1 pb-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${tab === 'creator' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <span>⚡</span> <span>Creator Access</span>
              </button>
            </div>

            {/* PATIENT PORTAL */}
            {tab === 'patient' && (
              <div className="space-y-4">
                {/* Google One-Click Login */}
                <button 
                  type="button" 
                  onClick={handleGoogleLogin} 
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs shadow-md flex items-center justify-center gap-2.5 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.97 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <div className="flex items-center gap-3 my-2 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                  <span className="flex-1 h-px bg-slate-800"></span>
                  <span>OR WITH CREDENTIALS</span>
                  <span className="flex-1 h-px bg-slate-800"></span>
                </div>

                {/* SIGN IN */}
                {subView === 'signin' && (
                  <form onSubmit={handleSignIn} className="space-y-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Email, Mobile Phone, or Patient ID</label>
                      <input 
                        type="text" 
                        required 
                        value={loginIdentifier} 
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder="name@email.com / +91... / NIR-PAT-XXXXX" 
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-slate-400">Password</label>
                        <button type="button" onClick={() => setSubView('forgot')} className="text-cyan-400 hover:underline text-[11px]">Forgot Password?</button>
                      </div>
                      <input 
                        type="password" 
                        required 
                        value={loginPassword} 
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter password (min 8 chars)" 
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all mt-2"
                    >
                      {loading ? 'Authenticating...' : 'Sign In & Open Diagnostic Dashboard'}
                    </button>

                    <div className="text-center pt-2 border-t border-slate-800/80">
                      <span className="text-slate-400 text-[11px]">New patient to NIRAMAY?</span>
                      <button type="button" onClick={() => setSubView('signup')} className="text-cyan-400 font-bold ml-1 hover:underline text-[11px]">Create New Account</button>
                    </div>
                  </form>
                )}

                {/* SIGN UP */}
                {subView === 'signup' && (
                  <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
                    <div>
                      <label className="text-slate-400 block mb-1">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        value={regName} 
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="e.g. Sankalp Dubey" 
                        className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-slate-400 block mb-1">Email</label>
                        <input 
                          type="email" 
                          required 
                          value={regEmail} 
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="name@email.com" 
                          className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">Mobile Phone</label>
                        <input 
                          type="tel" 
                          required 
                          value={regPhone} 
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="+91 9876543210" 
                          className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-slate-400 block mb-1">Age</label>
                        <input 
                          type="number" 
                          required 
                          min="1" 
                          max="120" 
                          value={regAge} 
                          onChange={(e) => setRegAge(parseInt(e.target.value) || 23)}
                          className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-cyan-300 font-semibold focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-slate-400 block mb-1">Gender</label>
                        <select 
                          value={regGender} 
                          onChange={(e) => setRegGender(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-slate-400">Create Password (Min 8 chars)</label>
                        <span className={`text-[10px] font-bold ${getPasswordStrength(regPassword).color}`}>
                          {getPasswordStrength(regPassword).label}
                        </span>
                      </div>
                      <input 
                        type="password" 
                        required 
                        minLength="8" 
                        value={regPassword} 
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Minimum 8 characters" 
                        className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1">Confirm Password</label>
                      <input 
                        type="password" 
                        required 
                        minLength="8" 
                        value={regConfirmPassword} 
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="Re-enter password" 
                        className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                      />
                      {regConfirmPassword && regPassword !== regConfirmPassword && (
                        <p className="text-rose-400 text-[11px] font-semibold mt-1">⚠️ Passwords do not match. Please re-enter the password again.</p>
                      )}
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700">
                      <span className="text-[11px] text-slate-300 font-semibold block mb-1.5">Verify Account via 6-Digit OTP:</span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-700 cursor-pointer text-[11px]">
                          <input type="radio" name="regChannel" value="mobile" checked={regChannel === 'mobile'} onChange={() => setRegChannel('mobile')} />
                          <span className="text-slate-200">📱 Mobile Phone SMS</span>
                        </label>
                        <label className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/60 border border-slate-700 cursor-pointer text-[11px]">
                          <input type="radio" name="regChannel" value="email" checked={regChannel === 'email'} onChange={() => setRegChannel('email')} />
                          <span className="text-slate-200">📧 Email Address</span>
                        </label>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-md transition-all mt-2"
                    >
                      {loading ? 'Sending OTP...' : 'Send OTP & Verify Account'}
                    </button>

                    <div className="text-center pt-2">
                      <span className="text-slate-400 text-[11px]">Already registered?</span>
                      <button type="button" onClick={() => setSubView('signin')} className="text-cyan-400 font-bold ml-1 hover:underline text-[11px]">Sign In</button>
                    </div>
                  </form>
                )}

                {/* FORGOT PASSWORD */}
                {subView === 'forgot' && (
                  <form onSubmit={handleForgotSubmit} className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/30">
                      <h4 className="font-bold text-cyan-300 mb-1">🔐 Reset Forgotten Password</h4>
                      <p className="text-slate-300 text-[11px]">Choose your verification channel to receive a 6-digit OTP code.</p>
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1">Registered Email or Phone Number</label>
                      <input 
                        type="text" 
                        required 
                        value={forgotIdentifier} 
                        onChange={(e) => setForgotIdentifier(e.target.value)}
                        placeholder="e.g. name@email.com or +91 9876543210" 
                        className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-400"
                      />
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1.5 font-semibold">Choose Verification Method:</label>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer text-xs">
                          <input type="radio" name="forgotChannel" value="mobile" checked={forgotChannel === 'mobile'} onChange={() => setForgotChannel('mobile')} />
                          <span className="text-slate-200 font-bold">📱 Via Mobile SMS</span>
                        </label>
                        <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer text-xs">
                          <input type="radio" name="forgotChannel" value="email" checked={forgotChannel === 'email'} onChange={() => setForgotChannel('email')} />
                          <span className="text-slate-200 font-bold">📧 Via Email</span>
                        </label>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md transition-all mt-2"
                    >
                      {loading ? 'Dispatching OTP...' : '📩 Send 6-Digit Verification OTP'}
                    </button>

                    <div className="text-center pt-2">
                      <button type="button" onClick={() => setSubView('signin')} className="text-slate-400 hover:text-slate-200 text-[11px]">← Back to Sign In</button>
                    </div>
                  </form>
                )}

                {/* VERIFY OTP */}
                {subView === 'verifyOtp' && (
                  <form onSubmit={handleVerifyOtp} className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-800 border border-slate-700">
                      <span className="text-slate-400 text-[11px] block">Verification OTP code dispatched via <strong className="text-cyan-400">{otpChannelLabel}</strong> to:</span>
                      <strong className="text-cyan-300 font-mono text-xs block mt-0.5">{otpTarget}</strong>
                    </div>

                    <div>
                      <label className="text-slate-400 block mb-1 font-semibold">Enter 6-Digit OTP Code</label>
                      <input 
                        type="text" 
                        required 
                        maxLength="6" 
                        value={otpCodeInput} 
                        onChange={(e) => setOtpCodeInput(e.target.value)}
                        placeholder="• • • • • •" 
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-800/90 border border-cyan-500/50 text-cyan-300 font-mono text-center text-lg tracking-widest focus:outline-none focus:border-cyan-400 font-bold"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
                    >
                      {loading ? 'Verifying...' : '✓ Verify OTP & Proceed'}
                    </button>
                  </form>
                )}

                {/* RESET PASSWORD */}
                {subView === 'resetPassword' && (
                  <form onSubmit={handleResetPassword} className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300">
                      ✓ OTP Verified! Create your new 8+ character password below.
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-slate-400">New Password (Min 8 chars)</label>
                        <span className={`text-[10px] font-bold ${getPasswordStrength(newPassword).color}`}>
                          {getPasswordStrength(newPassword).label}
                        </span>
                      </div>
                      <input 
                        type="password" 
                        required 
                        minLength="8" 
                        value={newPassword} 
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Minimum 8 characters" 
                        className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 block mb-1">Confirm New Password</label>
                      <input 
                        type="password" 
                        required 
                        minLength="8" 
                        value={confirmNewPassword} 
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Re-enter new password" 
                        className="w-full px-3 py-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-emerald-400"
                      />
                      {confirmNewPassword && newPassword !== confirmNewPassword && (
                        <p className="text-rose-400 text-[11px] font-semibold mt-1">⚠️ Passwords do not match. Please re-enter the password again.</p>
                      )}
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all mt-2"
                    >
                      {loading ? 'Saving...' : 'Save New Password & Enter Dashboard'}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* CREATOR ACCESS */}
            {tab === 'creator' && (
              <form onSubmit={handleCreatorAuth} className="space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30">
                  <h4 className="font-bold text-indigo-300 mb-1">⚡ Creator &amp; Doctor Admin Hub</h4>
                  <p className="text-slate-300 text-[11px]">Restricted administrative access for Sankalp &amp; Vansh (GL Bajaj MCA).</p>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Creator Account</label>
                  <select 
                    value={creatorEmail} 
                    onChange={(e) => setCreatorEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 focus:outline-none focus:border-indigo-400"
                  >
                    <option value="sankalp@glbajaj.ac.in">Sankalp (Roll No: 2512000140143)</option>
                    <option value="vansh@glbajaj.ac.in">Vansh (Roll No: 2512000140187)</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Security PIN</label>
                  <input 
                    type="password" 
                    required 
                    maxLength="6" 
                    value={creatorPin} 
                    onChange={(e) => setCreatorPin(e.target.value)}
                    placeholder="Enter PIN (Default: 1234)" 
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 font-mono tracking-widest text-center focus:outline-none focus:border-indigo-400"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition-all"
                >
                  {loading ? 'Authenticating...' : 'Authenticate Creator Access'}
                </button>
              </form>
            )}

          </div>
        </div>
      </main>

      {/* Gateway Footer */}
      <footer className="max-w-5xl mx-auto w-full text-center py-2 border-t border-slate-900 text-slate-500 text-[11px]">
        NIRAMAY Healthcare AI • Designed &amp; Developed for MCA Mini Project (BMC-353) • GL Bajaj College of Technology and Management
      </footer>
    </div>
  );
}

// =========================================================================
// 2. MAIN PATIENT DIAGNOSTIC DASHBOARD (WITH THEME & PREDICTION CONTROLLERS)
// =========================================================================
function Dashboard({ 
  user, 
  setUser, 
  creatorUser, 
  theme,
  toggleTheme,
  onLogout,
  historyModalOpen,
  setHistoryModalOpen,
  reportModalOpen,
  setReportModalOpen,
  lastPredictionResult,
  setLastPredictionResult
}) {
  const [activeTab, setActiveTab] = useState('symptom-suite');
  const [patientAge, setPatientAge] = useState(user.age || 23);
  const [patientName, setPatientName] = useState(user.name || 'Sankalp Dubey');
  const [patientGender, setPatientGender] = useState(user.gender || 'Male');

  const handleAgeChange = (newAge) => {
    const val = parseInt(newAge) || 23;
    setPatientAge(val);
    const updated = { ...user, age: val };
    setUser(updated);
    localStorage.setItem('niramay_patient', JSON.stringify(updated));
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between ${theme === 'light' ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'}`}>
      
      {/* Header with Theme Switcher */}
      <header className="glass-nav sticky top-0 z-50 px-4 lg:px-8 py-3 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-tight">NIRAMAY <span className="text-gradient font-bold text-sm tracking-normal">निरामय</span></h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Healthcare AI</span>
              </div>
              <p className="text-[11px] opacity-75 hidden sm:block">
                Created by <strong className="text-cyan-300">Sankalp &amp; Vansh</strong> • <span>GL Bajaj College of Technology and Management</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* THEME TOGGLE BUTTON IN DASHBOARD */}
            <button 
              type="button" 
              onClick={toggleTheme}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all"
              title="Toggle Light / Dark Mode"
            >
              <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span className="hidden md:inline">{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
            </button>

            {creatorUser && (
              <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                ⚡ Creator ({creatorUser.name})
              </span>
            )}

            <div className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-xs font-semibold flex items-center gap-1.5">
              <span className="text-cyan-400">👤</span>
              <span className="max-w-[110px] truncate">{patientName}</span>
              <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-500/30">{user.user_id}</span>
            </div>

            <button 
              type="button" 
              onClick={() => setReportModalOpen(true)}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 flex items-center gap-1.5 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <span className="hidden sm:inline">Clinical Report</span>
              <span className="sm:hidden">Report</span>
            </button>

            <button 
              type="button" 
              onClick={onLogout}
              className="px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-1 transition-all"
              title="Logout from Patient Portal"
            >
              <span>🚪</span> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Patient Active Context Bar */}
      <section className="max-w-7xl mx-auto w-full px-4 lg:px-8 pt-4 pb-2 no-print">
        <div className="glass-card p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-cyan-400 font-bold">Active Patient Record:</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 flex-1 max-w-2xl">
            <input 
              type="text" 
              value={patientName} 
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="Patient Full Name" 
              className="px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700 text-xs focus:outline-none focus:border-cyan-500 flex-1 min-w-[140px]"
            />
            <div className="flex items-center gap-1">
              <span className="opacity-75 text-[11px]">Age:</span>
              <input 
                type="number" 
                value={patientAge} 
                onChange={(e) => handleAgeChange(e.target.value)}
                min="1" 
                max="120" 
                className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700 text-xs focus:outline-none focus:border-cyan-500 font-semibold text-cyan-400"
              />
            </div>
            <div className="flex items-center gap-1">
              <span className="opacity-75 text-[11px]">Gender:</span>
              <select 
                value={patientGender} 
                onChange={(e) => setPatientGender(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900/60 border border-slate-700 text-xs focus:outline-none focus:border-cyan-500"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
          <div className="opacity-75 text-[11px] flex items-center gap-2.5">
            <button 
              type="button" 
              onClick={() => setHistoryModalOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/30 flex items-center gap-1 font-semibold transition-all"
            >
              <span>📋</span> <span>My History</span>
            </button>
            <button type="button" onClick={onLogout} className="text-rose-400 hover:underline">Switch Patient</button>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto w-full px-4 lg:px-8 pt-2 no-print">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-800/80 no-scrollbar">
          {[
            { id: 'symptom-suite', label: 'Symptom Diagnostic Suite', icon: '🩺', badge: '41 Diseases' },
            { id: 'heart-tab', label: 'Heart Disease', icon: '❤️' },
            { id: 'diabetes-tab', label: 'Diabetes', icon: '🩸' },
            { id: 'kidney-tab', label: 'Kidney (CKD)', icon: '🫘' },
            { id: 'liver-tab', label: 'Liver Disease', icon: '🫁' },
            { id: 'parkinsons-tab', label: "Parkinson's", icon: '🧠' },
            { id: 'healthbot-tab', label: 'AI Health Advisor', icon: '💬' },
            ...(creatorUser ? [{ id: 'creator-tab', label: 'Creator Admin Hub', icon: '⚡' }] : [])
          ].map((t) => (
            <button 
              key={t.id}
              type="button" 
              onClick={() => setActiveTab(t.id)}
              className={`nav-tab-btn px-4 py-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap flex items-center gap-2 transition-all ${
                activeTab === t.id 
                  ? 'active border-cyan-500/40 text-cyan-300 bg-cyan-950/40 shadow-sm' 
                  : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <span>{t.icon}</span> <span>{t.label}</span>
              {t.badge && <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 text-[10px]">{t.badge}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Panels */}
      <main className="max-w-7xl mx-auto w-full px-4 lg:px-8 py-6 flex-1">
        {activeTab === 'symptom-suite' && (
          <SymptomSuite 
            patientAge={patientAge} 
            patientName={patientName} 
            patientGender={patientGender}
            userId={user.user_id}
            onPredictionComplete={(res) => setLastPredictionResult(res)}
          />
        )}

        {activeTab === 'heart-tab' && (
          <HeartPredictor 
            patientAge={patientAge} 
            patientName={patientName} 
            patientGender={patientGender}
            userId={user.user_id}
          />
        )}

        {activeTab === 'diabetes-tab' && (
          <DiabetesPredictor 
            patientAge={patientAge} 
            patientName={patientName} 
            patientGender={patientGender}
            userId={user.user_id}
          />
        )}

        {activeTab === 'kidney-tab' && (
          <KidneyPredictor 
            patientAge={patientAge} 
            patientName={patientName} 
            patientGender={patientGender}
            userId={user.user_id}
          />
        )}

        {activeTab === 'liver-tab' && (
          <LiverPredictor 
            patientAge={patientAge} 
            patientName={patientName} 
            patientGender={patientGender}
            userId={user.user_id}
          />
        )}

        {activeTab === 'parkinsons-tab' && (
          <ParkinsonsPredictor 
            patientAge={patientAge} 
            patientName={patientName} 
            patientGender={patientGender}
            userId={user.user_id}
          />
        )}

        {activeTab === 'healthbot-tab' && <AiHealthChatbot />}

        {activeTab === 'creator-tab' && <CreatorAdminPanel />}
      </main>

      {/* Modals */}
      {historyModalOpen && (
        <PatientHistoryModal 
          userId={user.user_id} 
          onClose={() => setHistoryModalOpen(false)} 
        />
      )}

      {reportModalOpen && (
        <ClinicalReportModal 
          user={user} 
          patientAge={patientAge} 
          patientName={patientName} 
          patientGender={patientGender}
          lastResult={lastPredictionResult}
          onClose={() => setReportModalOpen(false)} 
        />
      )}

      {/* Footer */}
      <footer className="glass-nav py-4 px-4 lg:px-8 border-t border-slate-800 text-center text-xs opacity-75 no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <p className="font-bold">NIRAMAY (निरामय) Healthcare AI</p>
            <p className="text-[11px]">Created by <strong className="text-cyan-300">Sankalp &amp; Vansh</strong> • <span>GL Bajaj College of Technology and Management</span></p>
          </div>
          <p className="text-[11px]">For academic, clinical decision support &amp; diagnostic screening purposes.</p>
        </div>
      </footer>
    </div>
  );
}

// =========================================================================
// 3. SYMPTOM SUITE (ACCURATE PERCENTAGES, RADAR CHART, PRECAUTIONS & DIET)
// =========================================================================
function SymptomSuite({ patientAge, patientName, patientGender, userId, onPredictionComplete }) {
  const [selected, setSelected] = useState(new Set(['mild_fever', 'headache']));
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const chartCanvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const categories = ['All', 'General / Fever', 'Respiratory', 'Digestive', 'Skin', 'Neurological', 'Joint & Muscle'];

  const filteredSymptoms = useMemo(() => {
    return SYMPTOMS_DATABASE.filter(s => {
      const matchCat = categoryFilter === 'All' || s.category === categoryFilter;
      const matchSearch = !searchTerm || s.label.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [categoryFilter, searchTerm]);

  const toggleSymptom = (id) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const loadPreset = (preset) => {
    setSelected(new Set(preset.symptoms));
  };

  const clearAll = () => {
    setSelected(new Set());
    setResult(null);
  };

  const handlePredict = async () => {
    if (selected.size === 0) {
      alert("Please select at least 1 or 2 symptoms to analyze.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/predict/symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: Array.from(selected),
          patient_name: patientName,
          patient_age: patientAge,
          patient_gender: patientGender,
          user_id: userId
        })
      });
      const json = await res.json();
      if (json.status === 'success') {
        setResult(json.data);
        onPredictionComplete(json.data);
      } else {
        alert(json.message || "Prediction error.");
      }
    } catch (e) {
      alert("Error analyzing symptoms.");
    } finally {
      setLoading(false);
    }
  };

  // Render Radar Chart when result changes
  useEffect(() => {
    if (result && result.differential_diagnoses && result.differential_diagnoses.length > 0 && chartCanvasRef.current) {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
      const labels = result.differential_diagnoses.map(d => d.disease);
      const values = result.differential_diagnoses.map(d => d.probability);

      const ctx = chartCanvasRef.current.getContext('2d');
      chartInstanceRef.current = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Disease Match Probability (%)',
            data: values,
            backgroundColor: 'rgba(6, 182, 212, 0.3)',
            borderColor: '#06b6d4',
            borderWidth: 2,
            pointBackgroundColor: '#38bdf8',
            pointBorderColor: '#fff',
            pointRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              angleLines: { color: 'rgba(255, 255, 255, 0.15)' },
              grid: { color: 'rgba(255, 255, 255, 0.15)' },
              pointLabels: { color: '#cbd5e1', font: { size: 10, weight: 'bold' } },
              ticks: { display: false, min: 0, max: 100 }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }
  }, [result]);

  const primaryDisease = result?.predicted_disease || 'Awaiting Clinical Analysis';
  const confidenceVal = result?.confidence || (result?.differential_diagnoses && result.differential_diagnoses[0]?.probability) || 0;
  const clinicalInfo = result?.clinical_info || {};
  const specialist = clinicalInfo.specialist || 'General Medicine Specialist';
  const description = clinicalInfo.description || 'Clinical analysis based on matching symptom correlations across ML classifiers.';
  const severity = clinicalInfo.severity || 'Moderate Priority';
  const precautions = clinicalInfo.precautions || [];
  const recommendedDiet = clinicalInfo.diet?.recommended || [];
  const avoidDiet = clinicalInfo.diet?.avoid || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: Symptom Picker */}
      <div className="lg:col-span-7 space-y-4">
        <div className="glass-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <span>Select Patient Symptoms</span>
              <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-[10px] font-semibold border border-cyan-500/30">132 Features</span>
            </h3>
            {selected.size > 0 && (
              <button type="button" onClick={clearAll} className="text-xs text-rose-400 hover:underline">Clear All ({selected.size})</button>
            )}
          </div>

          {/* Quick Disease Presets */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            <span className="opacity-75 text-[11px] font-semibold whitespace-nowrap">Presets:</span>
            {PRESETS.map((p, i) => (
              <button 
                key={i} 
                type="button" 
                onClick={() => loadPreset(p)}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 whitespace-nowrap text-[11px]"
              >
                {p.name}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative">
            <input 
              type="text" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search symptoms (e.g. fever, headache, chest pain, rash, vomiting)..." 
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-xs focus:outline-none focus:border-cyan-400"
            />
            <span className="absolute left-3 top-3 text-slate-400 text-xs">🔍</span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 text-xs">
            {categories.map((c) => (
              <button 
                key={c} 
                type="button" 
                onClick={() => setCategoryFilter(c)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  categoryFilter === c 
                    ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                    : 'bg-slate-800/80 opacity-75 hover:opacity-100 border border-slate-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Selected Symptoms Chips */}
          {selected.size > 0 && (
            <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 space-y-2">
              <span className="text-[11px] text-cyan-400 font-bold block">Selected Symptoms ({selected.size}):</span>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(selected).map(sId => {
                  const item = SYMPTOMS_DATABASE.find(x => x.id === sId) || { label: sId.replace(/_/g, ' ') };
                  return (
                    <span key={sId} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-200 text-xs font-medium">
                      <span>{item.label}</span>
                      <button type="button" onClick={() => toggleSymptom(sId)} className="text-cyan-400 hover:text-white font-bold">&times;</button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Symptoms Grid */}
          <div className="max-h-72 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            {filteredSymptoms.map(s => {
              const isChecked = selected.has(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => toggleSymptom(s.id)}
                  className={`p-2.5 rounded-xl text-left border transition-all flex items-center justify-between gap-1 text-[11px] ${
                    isChecked 
                      ? 'bg-cyan-950/80 border-cyan-500 text-cyan-300 font-semibold shadow-sm' 
                      : 'bg-slate-900/60 border-slate-800/80 opacity-80 hover:opacity-100 hover:border-slate-700'
                  }`}
                >
                  <span className="truncate">{s.label}</span>
                  <span className="text-xs font-bold">{isChecked ? '✓' : '+'}</span>
                </button>
              );
            })}
          </div>

          <button 
            type="button" 
            onClick={handlePredict}
            disabled={loading || selected.size === 0}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'Analyzing with Clinical ML Engine...' : `⚡ Run Diagnostic Analysis (${selected.size} Selected)`}
          </button>
        </div>
      </div>

      {/* Right Column: Diagnostic Finding, Risk Percentage & Precautions */}
      <div className="lg:col-span-5 space-y-4">
        {!result ? (
          <div className="glass-card p-8 text-center flex flex-col items-center justify-center min-h-[420px] opacity-75 space-y-3">
            <div className="w-16 h-16 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl">🩺</div>
            <h4 className="text-sm font-bold">Awaiting Clinical Symptoms</h4>
            <p className="text-xs opacity-75 max-w-xs">Select symptoms on the left and click 'Run Diagnostic Analysis' to generate multi-class probability scores and precautions.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Primary Finding Card */}
            <div className="glass-card p-5 border-cyan-500/30 bg-gradient-to-br from-slate-900/90 to-cyan-950/40 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">Primary Diagnosis</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  severity.toLowerCase().includes('high') || severity.toLowerCase().includes('emergency')
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {severity}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-100 tracking-tight">{primaryDisease}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{description}</p>
              </div>

              {/* Confidence Score & Specialist Badge */}
              <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-[10px] text-slate-400 block font-semibold">Confidence Match:</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <strong className="text-xl font-black text-cyan-400">{confidenceVal}%</strong>
                  </div>
                  {/* Dynamic Progress Bar */}
                  <div className="w-full bg-slate-950 rounded-full h-1.5 mt-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full rounded-full" style={{ width: `${Math.min(100, confidenceVal)}%` }}></div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-[10px] text-slate-400 block font-semibold">Consult Specialist:</span>
                  <strong className="text-xs font-bold text-slate-200 block mt-1">{specialist}</strong>
                </div>
              </div>
            </div>

            {/* Differential Top-5 Radar Chart & Probabilities */}
            <div className="glass-card p-4 space-y-3">
              <h4 className="text-xs font-bold text-slate-200">Top-5 Differential Match Analysis:</h4>
              <div className="h-52 relative">
                <canvas ref={chartCanvasRef}></canvas>
              </div>

              {/* Breakdown List */}
              {result.differential_diagnoses && (
                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  {result.differential_diagnoses.map((d, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 truncate max-w-[200px]">{d.disease}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-950 rounded-full h-1.5 overflow-hidden hidden sm:block">
                          <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${d.probability}%` }}></div>
                        </div>
                        <span className="font-mono font-bold text-cyan-400 text-[11px] w-12 text-right">{d.probability}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Clinical Precautions */}
            {precautions.length > 0 && (
              <div className="glass-card p-4 space-y-2 text-xs">
                <h4 className="font-bold text-cyan-300">Recommended 4-Step Precautions:</h4>
                <ul className="space-y-1.5 text-slate-300">
                  {precautions.map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Dietary Advice */}
            {(recommendedDiet.length > 0 || avoidDiet.length > 0) && (
              <div className="glass-card p-4 space-y-2 text-xs">
                <h4 className="font-bold text-emerald-400">Clinical Nutrition &amp; Diet Guide:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {recommendedDiet.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/20">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase block mb-1">Recommended:</span>
                      <ul className="space-y-1 text-[11px] text-slate-300">
                        {recommendedDiet.slice(0, 3).map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {avoidDiet.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/20">
                      <span className="text-[10px] font-bold text-rose-400 uppercase block mb-1">Foods to Avoid:</span>
                      <ul className="space-y-1 text-[11px] text-slate-300">
                        {avoidDiet.slice(0, 3).map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 4. ORGAN DIAGNOSTIC PREDICTORS (HEART, DIABETES, CKD, LIVER, PARKINSONS)
// =========================================================================
function HeartPredictor({ patientAge, patientName, patientGender, userId }) {
  const [formData, setFormData] = useState({
    age: patientAge, sex: patientGender === 'Male' ? 1 : 0, cp: 0, trestbps: 120, chol: 200, fbs: 0, restecg: 0, thalach: 150, exang: 0, oldpeak: 1.0, slope: 1
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/predict/heart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, age: patientAge, patient_name: patientName, patient_age: patientAge, patient_gender: patientGender, user_id: userId })
      });
      const data = await res.json();
      if (data.status === 'success') setResult(data.data);
    } catch (e) {
      alert("Prediction error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 glass-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2"><span>❤️</span> <span>Cardiovascular Risk Calculator</span></h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div><label className="text-slate-400 block mb-1">Resting Blood Pressure (mm Hg)</label><input type="number" value={formData.trestbps} onChange={e=>setFormData({...formData, trestbps: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Serum Cholesterol (mg/dl)</label><input type="number" value={formData.chol} onChange={e=>setFormData({...formData, chol: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Max Heart Rate (thalach)</label><input type="number" value={formData.thalach} onChange={e=>setFormData({...formData, thalach: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">ST Depression (oldpeak)</label><input type="number" step="0.1" value={formData.oldpeak} onChange={e=>setFormData({...formData, oldpeak: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Chest Pain Type</label><select value={formData.cp} onChange={e=>setFormData({...formData, cp: parseInt(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"><option value={0}>Typical Angina</option><option value={1}>Atypical Angina</option><option value={2}>Non-anginal Pain</option><option value={3}>Asymptomatic</option></select></div>
          <div><label className="text-slate-400 block mb-1">Exercise Angina</label><select value={formData.exang} onChange={e=>setFormData({...formData, exang: parseInt(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"><option value={0}>No</option><option value={1}>Yes</option></select></div>
          <button type="submit" disabled={loading} className="col-span-full py-3 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 text-white font-bold shadow-md">{loading ? 'Computing Risk...' : 'Calculate Cardiovascular Risk'}</button>
        </form>
      </div>

      <div className="lg:col-span-5">
        {result ? (
          <div className="glass-card p-6 space-y-4 border-rose-500/30">
            <h4 className="text-sm font-bold text-slate-200">Cardiac Risk Evaluation:</h4>
            <div className={`p-4 rounded-xl text-center ${result.prediction === 1 ? 'bg-rose-950/60 border border-rose-500/40 text-rose-300' : 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'}`}>
              <span className="text-xs uppercase font-bold block">{result.prediction === 1 ? '⚠️ High Cardiovascular Risk Detected' : '✓ Normal Cardiovascular Profile'}</span>
              <strong className="text-3xl font-black">{result.probability}% Risk Score</strong>
              <div className="w-full bg-slate-950 rounded-full h-2 mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${result.prediction === 1 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${result.probability}%` }}></div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{result.advice}</p>
          </div>
        ) : (
          <div className="glass-card p-6 text-center text-xs text-slate-400 min-h-[250px] flex items-center justify-center">Fill cardiovascular parameters to calculate risk percentage.</div>
        )}
      </div>
    </div>
  );
}

function DiabetesPredictor({ patientAge, patientName, patientGender, userId }) {
  const [formData, setFormData] = useState({ Pregnancies: 0, Glucose: 120, BloodPressure: 75, SkinThickness: 20, Insulin: 80, BMI: 24.5, DiabetesPedigreeFunction: 0.35, Age: patientAge });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/predict/diabetes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, Age: patientAge, patient_name: patientName, patient_age: patientAge, patient_gender: patientGender, user_id: userId })
      });
      const data = await res.json();
      if (data.status === 'success') setResult(data.data);
    } catch (e) {
      alert("Error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 glass-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2"><span>🩸</span> <span>Glycemic &amp; Diabetes Risk Profiler</span></h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div><label className="text-slate-400 block mb-1">Fasting Glucose (mg/dL)</label><input type="number" value={formData.Glucose} onChange={e=>setFormData({...formData, Glucose: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Blood Pressure (mm Hg)</label><input type="number" value={formData.BloodPressure} onChange={e=>setFormData({...formData, BloodPressure: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">BMI (kg/m²)</label><input type="number" step="0.1" value={formData.BMI} onChange={e=>setFormData({...formData, BMI: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Serum Insulin (mu U/ml)</label><input type="number" value={formData.Insulin} onChange={e=>setFormData({...formData, Insulin: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Pedigree Function</label><input type="number" step="0.01" value={formData.DiabetesPedigreeFunction} onChange={e=>setFormData({...formData, DiabetesPedigreeFunction: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Pregnancies</label><input type="number" value={formData.Pregnancies} onChange={e=>setFormData({...formData, Pregnancies: parseInt(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <button type="submit" disabled={loading} className="col-span-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold shadow-md">{loading ? 'Calculating...' : 'Evaluate Diabetes Probability'}</button>
        </form>
      </div>

      <div className="lg:col-span-5">
        {result ? (
          <div className="glass-card p-6 space-y-4 border-amber-500/30">
            <h4 className="text-sm font-bold text-slate-200">Diabetes Risk Finding:</h4>
            <div className={`p-4 rounded-xl text-center ${result.prediction === 1 ? 'bg-amber-950/60 border border-amber-500/40 text-amber-300' : 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'}`}>
              <span className="text-xs uppercase font-bold block">{result.prediction === 1 ? '⚠️ High Diabetes Risk Detected' : '✓ Normal Glycemic Profile'}</span>
              <strong className="text-3xl font-black">{result.probability}% Probability</strong>
              <div className="w-full bg-slate-950 rounded-full h-2 mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${result.prediction === 1 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${result.probability}%` }}></div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{result.advice}</p>
          </div>
        ) : (
          <div className="glass-card p-6 text-center text-xs text-slate-400 min-h-[250px] flex items-center justify-center">Fill glycemic parameters to evaluate diabetes risk.</div>
        )}
      </div>
    </div>
  );
}

function KidneyPredictor({ patientAge, patientName, patientGender, userId }) {
  const [formData, setFormData] = useState({ age: patientAge, bp: 80, sg: 1.02, al: 0, su: 0, sc: 1.2, bu: 35, hemo: 14.5 });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/predict/kidney', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, age: patientAge, patient_name: patientName, patient_age: patientAge, patient_gender: patientGender, user_id: userId })
      });
      const data = await res.json();
      if (data.status === 'success') setResult(data.data);
    } catch (e) {
      alert("Error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 glass-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-teal-400 flex items-center gap-2"><span>🫘</span> <span>Renal Function &amp; CKD Staging</span></h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div><label className="text-slate-400 block mb-1">Blood Pressure (mm Hg)</label><input type="number" value={formData.bp} onChange={e=>setFormData({...formData, bp: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Serum Creatinine (mg/dl)</label><input type="number" step="0.1" value={formData.sc} onChange={e=>setFormData({...formData, sc: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Blood Urea (mg/dl)</label><input type="number" value={formData.bu} onChange={e=>setFormData({...formData, bu: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Hemoglobin (g/dL)</label><input type="number" step="0.1" value={formData.hemo} onChange={e=>setFormData({...formData, hemo: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Specific Gravity (sg)</label><input type="number" step="0.005" value={formData.sg} onChange={e=>setFormData({...formData, sg: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Albumin (al)</label><input type="number" value={formData.al} onChange={e=>setFormData({...formData, al: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <button type="submit" disabled={loading} className="col-span-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-bold shadow-md">{loading ? 'Analyzing...' : 'Run Renal Assessment'}</button>
        </form>
      </div>

      <div className="lg:col-span-5">
        {result ? (
          <div className="glass-card p-6 space-y-4 border-teal-500/30">
            <h4 className="text-sm font-bold text-slate-200">Renal Diagnostic Finding:</h4>
            <div className={`p-4 rounded-xl text-center ${result.prediction === 1 ? 'bg-rose-950/60 border border-rose-500/40 text-rose-300' : 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'}`}>
              <span className="text-xs uppercase font-bold block">{result.prediction === 1 ? '⚠️ Chronic Kidney Disease (CKD) Risk' : '✓ Normal Renal Function'}</span>
              <strong className="text-3xl font-black">{result.probability}% Confidence</strong>
              <div className="w-full bg-slate-950 rounded-full h-2 mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${result.prediction === 1 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${result.probability}%` }}></div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{result.advice}</p>
          </div>
        ) : (
          <div className="glass-card p-6 text-center text-xs text-slate-400 min-h-[250px] flex items-center justify-center">Fill laboratory values to evaluate kidney health.</div>
        )}
      </div>
    </div>
  );
}

function LiverPredictor({ patientAge, patientName, patientGender, userId }) {
  const [formData, setFormData] = useState({ Total_Bilirubin: 0.9, Direct_Bilirubin: 0.2, Alkaline_Phosphotase: 190, Alamine_Aminotransferase: 25, Aspartate_Aminotransferase: 30, Total_Protiens: 6.8, Albumin: 3.5, Albumin_and_Globulin_Ratio: 1.0 });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/predict/liver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, Age: patientAge, Gender: patientGender, patient_name: patientName, patient_age: patientAge, patient_gender: patientGender, user_id: userId })
      });
      const data = await res.json();
      if (data.status === 'success') setResult(data.data);
    } catch (e) {
      alert("Error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 glass-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2"><span>🫁</span> <span>Hepatic Liver Health Profiler</span></h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div><label className="text-slate-400 block mb-1">Total Bilirubin (mg/dL)</label><input type="number" step="0.1" value={formData.Total_Bilirubin} onChange={e=>setFormData({...formData, Total_Bilirubin: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Direct Bilirubin (mg/dL)</label><input type="number" step="0.1" value={formData.Direct_Bilirubin} onChange={e=>setFormData({...formData, Direct_Bilirubin: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Alkaline Phosphatase (IU/L)</label><input type="number" value={formData.Alkaline_Phosphotase} onChange={e=>setFormData({...formData, Alkaline_Phosphotase: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">SGPT / ALT (IU/L)</label><input type="number" value={formData.Alamine_Aminotransferase} onChange={e=>setFormData({...formData, Alamine_Aminotransferase: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">SGOT / AST (IU/L)</label><input type="number" value={formData.Aspartate_Aminotransferase} onChange={e=>setFormData({...formData, Aspartate_Aminotransferase: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Total Proteins (g/dL)</label><input type="number" step="0.1" value={formData.Total_Protiens} onChange={e=>setFormData({...formData, Total_Protiens: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <button type="submit" disabled={loading} className="col-span-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold shadow-md">{loading ? 'Evaluating...' : 'Run Hepatic Analysis'}</button>
        </form>
      </div>

      <div className="lg:col-span-5">
        {result ? (
          <div className="glass-card p-6 space-y-4 border-emerald-500/30">
            <h4 className="text-sm font-bold text-slate-200">Hepatic Finding:</h4>
            <div className={`p-4 rounded-xl text-center ${result.prediction === 1 ? 'bg-rose-950/60 border border-rose-500/40 text-rose-300' : 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'}`}>
              <span className="text-xs uppercase font-bold block">{result.prediction === 1 ? '⚠️ Liver Disorder Indicator Present' : '✓ Normal Liver Function'}</span>
              <strong className="text-3xl font-black">{result.probability}% Confidence</strong>
              <div className="w-full bg-slate-950 rounded-full h-2 mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${result.prediction === 1 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${result.probability}%` }}></div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{result.advice}</p>
          </div>
        ) : (
          <div className="glass-card p-6 text-center text-xs text-slate-400 min-h-[250px] flex items-center justify-center">Fill LFT parameters to assess liver health.</div>
        )}
      </div>
    </div>
  );
}

function ParkinsonsPredictor({ patientAge, patientName, patientGender, userId }) {
  const [formData, setFormData] = useState({ 'MDVP:Fo(Hz)': 154.2, 'MDVP:Fhi(Hz)': 197.1, 'MDVP:Flo(Hz)': 116.3, 'MDVP:Jitter(%)': 0.006, 'MDVP:Shimmer': 0.03, NHR: 0.02, HNR: 21.8, RPDE: 0.5, DFA: 0.72, spread1: -5.6, spread2: 0.22, PPE: 0.2 });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/predict/parkinsons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, patient_name: patientName, patient_age: patientAge, patient_gender: patientGender, user_id: userId })
      });
      const data = await res.json();
      if (data.status === 'success') setResult(data.data);
    } catch (e) {
      alert("Error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 glass-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-purple-400 flex items-center gap-2"><span>🧠</span> <span>Parkinson's Vocal Dysphonia Tremor Analyzer</span></h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div><label className="text-slate-400 block mb-1">Average Vocal Freq (Hz)</label><input type="number" step="0.1" value={formData['MDVP:Fo(Hz)']} onChange={e=>setFormData({...formData, 'MDVP:Fo(Hz)': parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Max Vocal Freq (Hz)</label><input type="number" step="0.1" value={formData['MDVP:Fhi(Hz)']} onChange={e=>setFormData({...formData, 'MDVP:Fhi(Hz)': parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Min Vocal Freq (Hz)</label><input type="number" step="0.1" value={formData['MDVP:Flo(Hz)']} onChange={e=>setFormData({...formData, 'MDVP:Flo(Hz)': parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Harmonics-to-Noise (HNR)</label><input type="number" step="0.1" value={formData.HNR} onChange={e=>setFormData({...formData, HNR: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">Noise-to-Harmonic (NHR)</label><input type="number" step="0.001" value={formData.NHR} onChange={e=>setFormData({...formData, NHR: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <div><label className="text-slate-400 block mb-1">DFA (Fractal Scaling)</label><input type="number" step="0.01" value={formData.DFA} onChange={e=>setFormData({...formData, DFA: parseFloat(e.target.value)})} className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200" /></div>
          <button type="submit" disabled={loading} className="col-span-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold shadow-md">{loading ? 'Analyzing Voice Tremor...' : 'Calculate Parkinson Vocal Index'}</button>
        </form>
      </div>

      <div className="lg:col-span-5">
        {result ? (
          <div className="glass-card p-6 space-y-4 border-purple-500/30">
            <h4 className="text-sm font-bold text-slate-200">Acoustic Biomarker Finding:</h4>
            <div className={`p-4 rounded-xl text-center ${result.prediction === 1 ? 'bg-purple-950/60 border border-purple-500/40 text-purple-300' : 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'}`}>
              <span className="text-xs uppercase font-bold block">{result.prediction === 1 ? '⚠️ Parkinson Vocal Tremor Indicators' : '✓ Normal Vocal Harmonic Profile'}</span>
              <strong className="text-3xl font-black">{result.probability}% Confidence</strong>
              <div className="w-full bg-slate-950 rounded-full h-2 mt-2 overflow-hidden">
                <div className={`h-full rounded-full ${result.prediction === 1 ? 'bg-purple-500' : 'bg-emerald-500'}`} style={{ width: `${result.probability}%` }}></div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{result.advice}</p>
          </div>
        ) : (
          <div className="glass-card p-6 text-center text-xs text-slate-400 min-h-[250px] flex items-center justify-center">Fill acoustic vocal parameters to calculate tremor index.</div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// 5. AI HEALTH ADVISOR & CHATBOT COMPONENT
// =========================================================================
function AiHealthChatbot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome to NIRAMAY Clinical Assistant. I am your AI medical guide developed at GL Bajaj College of Technology and Management. Ask me about symptoms, dietary guidelines for Diabetes or Hypertension, first-aid instructions, or test result interpretations.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { sender: 'bot', text: data.reply || "I am processing clinical information." }]);
    } catch (e) {
      setMessages(prev => [...prev, { sender: 'bot', text: "Connection error with AI clinical engine." }]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="max-w-4xl mx-auto glass-card p-6 flex flex-col h-[560px]">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-sm">🩺</div>
          <div>
            <h3 className="text-sm font-bold">NIRAMAY AI Clinical Assistant &amp; Triage Bot</h3>
            <p className="text-[11px] opacity-75">Ask questions about symptoms, precautions, dietary recommendations, or first-aid.</p>
          </div>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Online
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 mb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2.5 text-xs ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.sender === 'bot' && <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold flex-shrink-0">🩺</span>}
            <div className={`max-w-[82%] p-3.5 rounded-2xl leading-relaxed ${m.sender === 'user' ? 'bg-cyan-600 text-white rounded-br-none shadow' : 'bg-slate-800/80 border border-slate-700 text-slate-200 rounded-bl-none'}`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 text-xs opacity-75 items-center">
            <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center">🩺</span>
            <span className="animate-pulse">Analyzing clinical knowledge base...</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={sendMessage} className="relative pt-2 border-t border-slate-800">
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a clinical question (e.g. 'First aid for chest pain' or 'Diet for diabetes')..." 
          className="w-full pl-4 pr-24 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-xs focus:outline-none focus:border-cyan-400"
        />
        <button 
          type="submit" 
          className="absolute right-2 top-4 px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white text-xs font-semibold shadow transition-all"
        >
          Send
        </button>
      </form>
    </div>
  );
}

// =========================================================================
// 6. CREATOR ADMIN HUB
// =========================================================================
function CreatorAdminPanel() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/history')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') setLogs(data.history || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold text-indigo-300">⚡ Creator / Doctor Audit Hub</h3>
          <p className="text-xs opacity-75">Clinic-wide diagnostic audit logs for Sankalp &amp; Vansh</p>
        </div>
        <span className="px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 text-xs font-bold">{logs.length} Total Records</span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-900 border-b border-slate-800 text-slate-400">
              <th className="py-2.5 px-3">Patient User ID</th>
              <th className="py-2.5 px-3">Patient Name</th>
              <th className="py-2.5 px-3">Condition &amp; Finding</th>
              <th className="py-2.5 px-3">Score</th>
              <th className="py-2.5 px-3">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" className="text-center py-4 opacity-75">Loading audit logs...</td></tr>
            ) : logs.length === 0 ? (
              <tr><td colSpan="5" className="text-center py-4 opacity-75">No diagnostic records logged yet.</td></tr>
            ) : (
              logs.map((row, i) => (
                <tr key={i} className="border-b border-slate-800/60 hover:bg-slate-800/40">
                  <td className="py-2 px-3 font-mono text-cyan-400">{row.patient_user_id}</td>
                  <td className="py-2 px-3 font-bold">{row.patient_name}</td>
                  <td className="py-2 px-3">{row.disease_name}</td>
                  <td className="py-2 px-3 font-bold text-emerald-400">{row.risk_score}%</td>
                  <td className="py-2 px-3 opacity-75">{row.timestamp}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// =========================================================================
// 7. MODALS: PATIENT HISTORY & PRINTABLE CLINICAL SUMMARY REPORT
// =========================================================================
function PatientHistoryModal({ userId, onClose }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/history?user_id=${encodeURIComponent(userId)}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') setRecords(data.history || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [userId]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-card max-w-2xl w-full max-h-[85vh] flex flex-col p-6 border-slate-700 bg-slate-900/95 overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-4">
          <div>
            <h3 className="text-sm font-bold text-cyan-300">📋 Patient Diagnostic History</h3>
            <p className="text-[11px] text-slate-400">Past health screenings linked to User ID: <strong className="text-cyan-400 font-mono">{userId}</strong></p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white text-xl">&times;</button>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 space-y-3">
          {loading ? (
            <p className="text-center py-6 text-slate-400 text-xs">Loading records...</p>
          ) : records.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs space-y-2">
              <span className="text-2xl block">📂</span>
              <p>No past diagnostic sessions recorded for this patient ID yet.</p>
            </div>
          ) : (
            records.map((r, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between gap-3 text-xs">
                <div>
                  <h4 className="font-bold text-slate-200 text-sm">{r.disease_name}</h4>
                  <span className="text-slate-400 text-[11px]">{r.timestamp} • Age: {r.patient_age || 23}</span>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 rounded-lg bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-bold text-xs">
                    {r.risk_score}% Match
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold">
            Close History
          </button>
        </div>
      </div>
    </div>
  );
}

function ClinicalReportModal({ user, patientAge, patientName, patientGender, lastResult, onClose }) {
  const printDoc = () => {
    window.print();
  };

  const disease = lastResult?.predicted_disease || 'Comprehensive Intake Diagnostic Screening';
  const score = lastResult?.confidence || '92.5';
  const specialist = lastResult?.clinical_info?.specialist || lastResult?.specialist || 'General Medicine Specialist';
  const precautions = lastResult?.clinical_info?.precautions || ['Drink plenty of fluids and maintain electrolyte balance.', 'Consult physician if high fever persists > 48 hours.', 'Avoid strenuous physical activity and rest.', 'Monitor vitals twice daily.'];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="glass-card max-w-2xl w-full max-h-[90vh] flex flex-col p-6 border-slate-700 bg-slate-900/95 overflow-hidden shadow-2xl">
        <div className="flex justify-between items-center pb-3 border-b border-slate-700 mb-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Patient Clinical Summary</h3>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-white text-lg">&times;</button>
        </div>

        {/* Printable Area */}
        <div id="printableReportArea" className="flex-1 overflow-y-auto pr-2 space-y-4 text-xs text-slate-200">
          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
              <div>
                <h4 className="font-extrabold text-cyan-300 text-sm">NIRAMAY HEALTHCARE SUMMARY</h4>
                <p className="text-[10px] text-slate-400">GL Bajaj College of Technology and Management</p>
              </div>
              <span className="font-mono text-cyan-400 font-bold">{user.user_id}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs pt-1">
              <div><span className="text-slate-400">Patient Name:</span> <strong>{patientName}</strong></div>
              <div><span className="text-slate-400">Age / Gender:</span> <strong>{patientAge} Yrs / {patientGender}</strong></div>
              <div><span className="text-slate-400">Date &amp; Time:</span> <strong>{new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</strong></div>
              <div><span className="text-slate-400">Contact:</span> <strong>{user.phone || '+91 9876543210'}</strong></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-cyan-500/30 space-y-2">
            <span className="text-[10px] uppercase font-bold text-cyan-400">Primary Diagnostic Finding</span>
            <h3 className="text-base font-extrabold text-slate-100">{disease}</h3>
            <p className="text-slate-300 text-xs">Statistical Probability Confidence: <strong className="text-cyan-300">{score}%</strong></p>
            <p className="text-slate-300 text-xs">Recommended Clinical Specialist: <strong className="text-slate-100">{specialist}</strong></p>
          </div>

          <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
            <span className="text-[10px] uppercase font-bold text-amber-400">Recommended Clinical Actions &amp; Precautions</span>
            <ul className="space-y-1 list-disc list-inside text-slate-300">
              {precautions.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="text-[10px] text-slate-500 border-t border-slate-800 pt-2 text-center">
            Report generated by NIRAMAY Clinical Decision Support Platform • Developed by Sankalp &amp; Vansh (GL Bajaj MCA)
          </div>
        </div>

        <div className="pt-4 border-t border-slate-700 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold">Close</button>
          <button type="button" onClick={printDoc} className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow flex items-center gap-1.5">
            <span>🖨️ Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// Mount the React Root
const rootElement = document.getElementById('root');
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
