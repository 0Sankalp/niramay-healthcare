/**
 * NIRAMAY - Healthcare AI Application Logic & Auth Controller
 * Developed by Sankalp & Vansh | GL Bajaj College of Technology and Management
 */

let allSymptoms = [];
let selectedSymptoms = new Set();
let currentTab = 'symptom-suite';

const NiramayAuth = {
  currentPatient: null,
  currentCreator: null,
  activeOtpIdentifier: null,
  activeOtpPurpose: null,
  pendingRegistration: null,

  init: function() {
    const savedPatient = localStorage.getItem("niramay_patient");
    const isSessionActive = localStorage.getItem("niramay_session_active");

    if (savedPatient && isSessionActive === "true") {
      try {
        this.currentPatient = JSON.parse(savedPatient);
        this.updateProfileUI();
        this.showDashboard();
      } catch (e) {
        this.showGateway();
      }
    } else {
      // Show Front Landing Gateway by default
      this.showGateway();
    }

    const savedCreator = localStorage.getItem("niramay_creator");
    if (savedCreator) {
      try {
        this.currentCreator = JSON.parse(savedCreator);
        this.enableCreatorMode();
      } catch (e) {}
    }

    this.bindAgeSync();
  },

  showGateway: function() {
    const gateway = document.getElementById("frontLandingGateway");
    const dashboard = document.getElementById("mainAppDashboard");
    if (gateway) gateway.classList.remove("hidden");
    if (dashboard) dashboard.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  showDashboard: function() {
    const gateway = document.getElementById("frontLandingGateway");
    const dashboard = document.getElementById("mainAppDashboard");
    if (gateway) gateway.classList.add("hidden");
    if (dashboard) dashboard.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  loginAsDemoPatient: function() {
    const demoPatient = {
      name: "Sankalp Dubey",
      email: "sankalp.dubey@glbajaj.ac.in",
      phone: "+91 9876543210",
      age: 23,
      gender: "Male",
      user_id: "NIR-PAT-78214"
    };
    this.currentPatient = demoPatient;
    localStorage.setItem("niramay_patient", JSON.stringify(demoPatient));
    localStorage.setItem("niramay_session_active", "true");
    this.updateProfileUI();
    this.showDashboard();
  },

  logout: function() {
    this.currentPatient = null;
    localStorage.removeItem("niramay_patient");
    localStorage.removeItem("niramay_session_active");
    this.showGateway();
  },

  switchGatewayTab: function(tabName) {
    const pTab = document.getElementById("gatewayTabPatient");
    const cTab = document.getElementById("gatewayTabCreator");
    const pBtn = document.getElementById("gatewayTabPatientBtn");
    const cBtn = document.getElementById("gatewayTabCreatorBtn");

    if (tabName === "patient") {
      if (pTab) pTab.classList.remove("hidden");
      if (cTab) cTab.classList.add("hidden");
      if (pBtn) pBtn.className = "flex-1 pb-3 text-xs font-bold text-cyan-400 border-b-2 border-cyan-400 transition-all flex items-center justify-center gap-1.5";
      if (cBtn) cBtn.className = "flex-1 pb-3 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center gap-1.5";
    } else {
      if (pTab) pTab.classList.add("hidden");
      if (cTab) cTab.classList.remove("hidden");
      if (cBtn) cBtn.className = "flex-1 pb-3 text-xs font-bold text-indigo-400 border-b-2 border-indigo-400 transition-all flex items-center justify-center gap-1.5";
      if (pBtn) pBtn.className = "flex-1 pb-3 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center gap-1.5";
    }
  },

  switchGatewaySubView: function(viewName) {
    const views = ["gatewayViewSignIn", "gatewayViewSignUp", "gatewayViewForgot", "gatewayViewVerifyOtp", "gatewayViewResetPassword"];
    views.forEach(v => {
      const el = document.getElementById(v);
      if (el) el.classList.add("hidden");
    });

    let targetElId = "gatewayViewSignIn";
    if (viewName === "signup") targetElId = "gatewayViewSignUp";
    else if (viewName === "forgot") targetElId = "gatewayViewForgot";
    else if (viewName === "verifyOtp") targetElId = "gatewayViewVerifyOtp";
    else if (viewName === "resetPassword") targetElId = "gatewayViewResetPassword";

    const targetEl = document.getElementById(targetElId);
    if (targetEl) targetEl.classList.remove("hidden");
  },

  updateProfileUI: function() {
    if (!this.currentPatient) return;
    const p = this.currentPatient;

    const nameInput = document.getElementById("patientNameInput");
    const ageInput = document.getElementById("patientAgeInput");
    const genderInput = document.getElementById("patientGenderInput");
    const userIdBadge = document.getElementById("patientUserIdDisplay");
    const userDisplayName = document.getElementById("currentUserDisplayName");

    if (nameInput) nameInput.value = p.name;
    if (ageInput) ageInput.value = p.age;
    if (genderInput) genderInput.value = p.gender;
    if (userIdBadge) userIdBadge.textContent = p.user_id;
    if (userDisplayName) userDisplayName.textContent = p.name;

    // Sync age to organ forms
    this.syncAgeToForms(p.age);
  },

  syncAgeToForms: function(newAge) {
    const heartAge = document.querySelector("#heartForm input[name='age']");
    const diabAge = document.querySelector("#diabetesForm input[name='Age']");
    const kidAge = document.querySelector("#kidneyForm input[name='age']");
    const livAge = document.querySelector("#liverForm input[name='Age']");

    if (heartAge && !heartAge.dataset.userModified) heartAge.value = newAge;
    if (diabAge && !diabAge.dataset.userModified) diabAge.value = newAge;
    if (kidAge && !kidAge.dataset.userModified) kidAge.value = newAge;
    if (livAge && !livAge.dataset.userModified) livAge.value = newAge;
  },

  bindAgeSync: function() {
    const topAgeInput = document.getElementById("patientAgeInput");
    if (topAgeInput) {
      topAgeInput.addEventListener("input", (e) => {
        const val = parseInt(e.target.value) || 25;
        if (this.currentPatient) this.currentPatient.age = val;
        this.syncAgeToForms(val);
      });
    }

    const topNameInput = document.getElementById("patientNameInput");
    if (topNameInput) {
      topNameInput.addEventListener("input", (e) => {
        if (this.currentPatient) this.currentPatient.name = e.target.value;
      });
    }

    const topGenderInput = document.getElementById("patientGenderInput");
    if (topGenderInput) {
      topGenderInput.addEventListener("change", (e) => {
        if (this.currentPatient) this.currentPatient.gender = e.target.value;
      });
    }

    // When age in heart/diabetes/kidney forms is modified, sync back to global patient
    const formAgeInputs = document.querySelectorAll("input[name='age'], input[name='Age']");
    formAgeInputs.forEach(input => {
      input.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        if (val && val > 0) {
          input.dataset.userModified = "true";
          if (topAgeInput) topAgeInput.value = val;
          if (this.currentPatient) this.currentPatient.age = val;
        }
      });
    });
  },

  checkPasswordStrength: function(inputId, badgeId) {
    const input = document.getElementById(inputId);
    const badge = document.getElementById(badgeId);
    if (!input || !badge) return;

    const val = input.value;
    if (!val) {
      badge.textContent = "";
      return;
    }

    if (val.length < 8) {
      badge.textContent = "Weak (min 8 chars)";
      badge.className = "text-[10px] font-bold text-rose-400";
    } else {
      const hasUpper = /[A-Z]/.test(val);
      const hasNumber = /[0-9]/.test(val);
      const hasSpecial = /[^A-Za-z0-9]/.test(val);

      if (hasUpper && hasNumber && hasSpecial) {
        badge.textContent = "Strong Password";
        badge.className = "text-[10px] font-bold text-emerald-400";
      } else if ((hasUpper && hasNumber) || (hasNumber && hasSpecial) || hasUpper) {
        badge.textContent = "Moderate Password";
        badge.className = "text-[10px] font-bold text-amber-400";
      } else {
        badge.textContent = "Weak (Add digits/symbols)";
        badge.className = "text-[10px] font-bold text-rose-400";
      }
    }
  },

  checkPasswordMatch: function(pwdId, confirmPwdId, warningId) {
    const pwd = document.getElementById(pwdId)?.value || "";
    const confirmPwd = document.getElementById(confirmPwdId)?.value || "";
    const warning = document.getElementById(warningId);
    if (!warning) return;

    if (confirmPwd.length > 0 && pwd !== confirmPwd) {
      warning.classList.remove("hidden");
    } else {
      warning.classList.add("hidden");
    }
  },

  handlePatientPasswordLogin: async function(e) {
    e.preventDefault();
    const identifier = (document.getElementById("gatewayLoginIdentifier") || document.getElementById("loginIdentifierInput")).value.trim();
    const password = (document.getElementById("gatewayLoginPassword") || document.getElementById("loginPasswordInput")).value.trim();

    try {
      const res = await fetch("/api/auth/patient/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password })
      });
      const json = await res.json();
      if (json.status === "success") {
        this.currentPatient = json.patient;
        localStorage.setItem("niramay_patient", JSON.stringify(json.patient));
        localStorage.setItem("niramay_session_active", "true");
        this.updateProfileUI();
        this.showDashboard();
      } else {
        alert(json.message || "Invalid credentials.");
      }
    } catch (err) {
      alert("Error connecting to auth server.");
    }
  },

  handleGatewayRegister: async function(e) {
    e.preventDefault();
    const name = document.getElementById("gwRegName").value.trim();
    const email = document.getElementById("gwRegEmail").value.trim();
    const phone = document.getElementById("gwRegPhone").value.trim();
    const age = parseInt(document.getElementById("gwRegAge").value) || 23;
    const gender = document.getElementById("gwRegGender").value;
    const password = document.getElementById("gwRegPassword").value.trim();
    const confirmPassword = document.getElementById("gwRegConfirmPassword").value.trim();
    const channel = document.querySelector("input[name='gwRegChannel']:checked")?.value || "mobile";

    if (password !== confirmPassword) {
      alert("⚠️ Passwords do not match. Please re-enter the password again.");
      document.getElementById("gwRegPasswordWarning")?.classList.remove("hidden");
      return;
    }

    if (password.length < 8) {
      alert("⚠️ Password must be at least 8 characters long.");
      return;
    }

    this.pendingRegistration = { name, email, phone, age, gender, password };
    const identifier = channel === "mobile" ? phone : email;

    try {
      const res = await fetch("/api/auth/patient/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, channel, purpose: "register_verification" })
      });
      const json = await res.json();
      if (json.status === "success") {
        this.activeOtpIdentifier = identifier;
        this.activeOtpPurpose = "register";

        const targetDisplay = document.getElementById("gwOtpTargetDisplay");
        const channelDisplay = document.getElementById("gwOtpChannelDisplay");
        if (targetDisplay) targetDisplay.textContent = identifier;
        if (channelDisplay) channelDisplay.textContent = json.channel || (channel === "mobile" ? "Mobile SMS" : "Email");

        this.switchGatewaySubView("verifyOtp");
        alert(`📩 Verification OTP Dispatched!\nPlease check your ${json.channel || "messages"} for the 6-digit verification code.`);
      } else {
        alert(json.message || "Registration OTP error.");
      }
    } catch (err) {
      alert("Registration request failed.");
    }
  },

  handleGatewaySendOtp: async function(e) {
    e.preventDefault();
    const identifier = document.getElementById("gwForgotIdentifier").value.trim();
    const channel = document.querySelector("input[name='gwForgotChannel']:checked")?.value || "mobile";

    if (!identifier) {
      alert("Please enter your registered email or phone number.");
      return;
    }

    try {
      const res = await fetch("/api/auth/patient/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, channel, purpose: "reset_password" })
      });
      const json = await res.json();
      if (json.status === "success") {
        this.activeOtpIdentifier = identifier;
        this.activeOtpPurpose = "reset_password";

        const targetDisplay = document.getElementById("gwOtpTargetDisplay");
        const channelDisplay = document.getElementById("gwOtpChannelDisplay");
        if (targetDisplay) targetDisplay.textContent = identifier;
        if (channelDisplay) channelDisplay.textContent = json.channel || (channel === "mobile" ? "Mobile SMS" : "Email");

        this.switchGatewaySubView("verifyOtp");
        alert(`📩 Security OTP Dispatched!\nPlease check your ${json.channel || "messages"} for the 6-digit code.`);
      } else {
        alert(json.message || "Error dispatching OTP.");
      }
    } catch (err) {
      alert("Network error sending OTP.");
    }
  },

  handleGatewayVerifyOtp: async function(e) {
    e.preventDefault();
    const otpCode = document.getElementById("gwOtpCodeInput").value.trim();
    if (!this.activeOtpIdentifier || !otpCode) {
      alert("Please enter the 6-digit code.");
      return;
    }

    try {
      const res = await fetch("/api/auth/patient/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: this.activeOtpIdentifier, otp_code: otpCode })
      });
      const json = await res.json();
      if (json.status === "success") {
        if (this.activeOtpPurpose === "register" && this.pendingRegistration) {
          // Finalize registration
          const regRes = await fetch("/api/auth/patient/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(this.pendingRegistration)
          });
          const regJson = await regRes.json();
          if (regJson.status === "success") {
            this.currentPatient = regJson.patient;
            localStorage.setItem("niramay_patient", JSON.stringify(regJson.patient));
            localStorage.setItem("niramay_session_active", "true");
            this.updateProfileUI();
            this.showDashboard();
            alert(`🎉 Verification Successful!\nAccount created for ${regJson.patient.name}.\nYour Assigned Patient User ID: ${regJson.patient.user_id}`);
          } else {
            alert(regJson.message || "Registration completion error.");
          }
        } else {
          this.switchGatewaySubView("resetPassword");
        }
      } else {
        alert(json.message || "Invalid OTP code.");
      }
    } catch (err) {
      alert("OTP validation error.");
    }
  },

  handleGatewayResetPassword: async function(e) {
    e.preventDefault();
    const newPassword = document.getElementById("gwNewPasswordInput").value.trim();
    const confirmPassword = document.getElementById("gwConfirmNewPasswordInput").value.trim();

    if (newPassword !== confirmPassword) {
      alert("⚠️ Passwords do not match. Please re-enter the password again.");
      document.getElementById("gwResetPasswordWarning")?.classList.remove("hidden");
      return;
    }

    if (newPassword.length < 8) {
      alert("⚠️ Password must be at least 8 characters long.");
      return;
    }

    try {
      const res = await fetch("/api/auth/patient/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: this.activeOtpIdentifier, new_password: newPassword })
      });
      const json = await res.json();
      if (json.status === "success") {
        alert("🎉 Password updated successfully! Opening your diagnostic dashboard...");
        if (json.patient) {
          this.currentPatient = json.patient;
          localStorage.setItem("niramay_patient", JSON.stringify(json.patient));
          localStorage.setItem("niramay_session_active", "true");
          this.updateProfileUI();
        }
        this.showDashboard();
      } else {
        alert(json.message || "Password reset failed.");
      }
    } catch (err) {
      alert("Error saving new password.");
    }
  },

  handleGatewayCreatorLogin: async function(e) {
    e.preventDefault();
    const email = document.getElementById("gwCreatorEmailSelect").value;
    const pin = document.getElementById("gwCreatorPinInput").value.trim();

    try {
      const res = await fetch("/api/auth/creator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pin })
      });
      const json = await res.json();
      if (json.status === "success") {
        this.currentCreator = json.creator;
        localStorage.setItem("niramay_creator", JSON.stringify(json.creator));
        localStorage.setItem("niramay_session_active", "true");
        this.enableCreatorMode();
        this.showDashboard();
        alert(`⚡ Creator Authenticated!\nWelcome, ${json.creator.name} (${json.creator.college})`);
      } else {
        alert(json.message || "Invalid Creator PIN.");
      }
    } catch (err) {
      alert("Creator login service error.");
    }
  },

  loginWithGoogle: async function() {
    try {
      const demoGoogleNames = ["Sankalp Dubey", "Vansh Gupta", "Aarav Sharma", "Rohan Verma"];
      const randName = demoGoogleNames[Math.floor(Math.random() * demoGoogleNames.length)];
      const randEmail = randName.toLowerCase().replace(" ", ".") + "@gmail.com";

      const res = await fetch("/api/auth/patient/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: randName,
          email: randEmail,
          age: 23,
          gender: "Male"
        })
      });
      const json = await res.json();
      if (json.status === "success") {
        this.currentPatient = json.patient;
        localStorage.setItem("niramay_patient", JSON.stringify(json.patient));
        localStorage.setItem("niramay_session_active", "true");
        this.updateProfileUI();
        this.showDashboard();
        alert(`🎉 Signed in with Google Account: ${randEmail}\nAssigned Patient User ID: ${json.patient.user_id}`);
      } else {
        alert("Google Authentication failed.");
      }
    } catch (e) {
      alert("Google Sign-In service error.");
    }
  },

  loginCreator: async function(e) {
    e.preventDefault();
    const email = document.getElementById("loginCreatorEmail").value.trim();
    const pin = document.getElementById("loginCreatorPin").value.trim();

    try {
      const res = await fetch("/api/auth/creator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pin })
      });
      const json = await res.json();
      if (json.status === "success") {
        this.currentCreator = json.creator;
        localStorage.setItem("niramay_creator", JSON.stringify(json.creator));
        this.enableCreatorMode();
        this.closeAuthModal();
        alert(`Authenticated: Welcome Creator ${json.creator.name}!`);
      } else {
        alert(json.message || "Invalid Creator PIN.");
      }
    } catch (err) {
      alert("Server communication error.");
    }
  },

  enableCreatorMode: function() {
    const adminTabBtn = document.getElementById("creatorAdminTabBtn");
    if (adminTabBtn) adminTabBtn.classList.remove("hidden");
    const badge = document.getElementById("creatorStatusBadge");
    if (badge && this.currentCreator) {
      badge.textContent = `Creator Mode: ${this.currentCreator.name}`;
      badge.classList.remove("hidden");
    }
  },

  logout: function() {
    localStorage.removeItem("niramay_patient");
    localStorage.removeItem("niramay_creator");
    location.reload();
  },

  openAuthModal: function(defaultTab = 'patient') {
    const modal = document.getElementById("authModal");
    if (modal) modal.classList.remove("hidden");
    this.switchAuthTab(defaultTab);
    if (defaultTab === 'patient') {
      this.switchPatientSubView('signin');
    }
  },

  closeAuthModal: function() {
    const modal = document.getElementById("authModal");
    if (modal) modal.classList.add("hidden");
  },

  switchAuthTab: function(tabName) {
    const pTab = document.getElementById("authTabPatient");
    const cTab = document.getElementById("authTabCreator");
    const pBtn = document.getElementById("authTabPatientBtn");
    const cBtn = document.getElementById("authTabCreatorBtn");

    if (tabName === 'patient') {
      if (pTab) pTab.classList.remove("hidden");
      if (cTab) cTab.classList.add("hidden");
      if (pBtn) pBtn.className = "flex-1 py-2 text-xs font-bold text-cyan-400 border-b-2 border-cyan-400";
      if (cBtn) cBtn.className = "flex-1 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200";
    } else {
      if (pTab) pTab.classList.add("hidden");
      if (cTab) cTab.classList.remove("hidden");
      if (pBtn) pBtn.className = "flex-1 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200";
      if (cBtn) cBtn.className = "flex-1 py-2 text-xs font-bold text-indigo-400 border-b-2 border-indigo-400";
    }
  },

  selectQuickCreator: function(name) {
    const emailInput = document.getElementById("loginCreatorEmail");
    const pinInput = document.getElementById("loginCreatorPin");
    if (name === 'Sankalp') {
      if (emailInput) emailInput.value = "sankalp@glbajaj.ac.in";
      if (pinInput) pinInput.value = "1234";
    } else if (name === 'Vansh') {
      if (emailInput) emailInput.value = "vansh@glbajaj.ac.in";
      if (pinInput) pinInput.value = "1234";
    }
  },

  openPatientHistoryModal: async function() {
    const modal = document.getElementById("patientHistoryModal");
    const listContainer = document.getElementById("patientHistoryListContainer");
    const badge = document.getElementById("historyUserIdBadge");
    const nameEl = document.getElementById("historyPatientName");

    if (!modal) return;
    modal.classList.remove("hidden");

    const patient = this.currentPatient || {};
    const userId = patient.user_id || "NIR-PAT-78214";
    const patientName = patient.name || document.getElementById("patientNameInput")?.value || "Patient";

    if (badge) badge.textContent = userId;
    if (nameEl) nameEl.textContent = patientName;

    if (listContainer) {
      listContainer.innerHTML = `<div class="text-center py-6 text-slate-400 text-xs animate-pulse">Loading past diagnostic records for ${userId}...</div>`;
    }

    try {
      const res = await fetch(`/api/patient/history?user_id=${encodeURIComponent(userId)}`);
      const json = await res.json();
      if (json.status === "success" && json.history) {
        if (json.history.length === 0) {
          listContainer.innerHTML = `
            <div class="text-center py-8 px-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <span class="text-3xl block mb-2">📋</span>
              <h4 class="text-xs font-bold text-slate-300">No Past Diagnostic Records Found</h4>
              <p class="text-[11px] text-slate-400 mt-1">Run any symptom or organ assessment to automatically save records under User ID <strong class="text-cyan-400 font-mono">${userId}</strong>.</p>
            </div>
          `;
        } else {
          listContainer.innerHTML = json.history.map(item => `
            <div class="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-600 transition-all text-xs flex items-center justify-between gap-3">
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">${item.condition_type}</span>
                  <span class="text-slate-400 text-[11px]">${item.timestamp}</span>
                </div>
                <h4 class="text-sm font-bold text-slate-100">${item.primary_finding}</h4>
                <p class="text-[11px] text-slate-400">Patient: <span class="text-slate-300">${item.patient_name} (${item.patient_age} yrs, ${item.patient_gender})</span></p>
              </div>
              <div class="text-right flex-shrink-0">
                <span class="px-2.5 py-1 rounded-full text-xs font-bold ${item.risk_score >= 65 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : (item.risk_score >= 35 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40')}">
                  ${item.risk_score}% (${item.severity})
                </span>
              </div>
            </div>
          `).join('');
        }
      }
    } catch (e) {
      if (listContainer) {
        listContainer.innerHTML = `<div class="text-center py-4 text-rose-400 text-xs">Error loading history from server.</div>`;
      }
    }
  },

  closePatientHistoryModal: function() {
    const modal = document.getElementById("patientHistoryModal");
    if (modal) modal.classList.add("hidden");
  }
};

window.NiramayAuth = NiramayAuth;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  NiramayAuth.init();
  loadSymptoms();
  initTabs();
  initSymptomSearch();
  initChat();
  loadAdminStats();
});

// Theme Management
function initTheme() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  const isLight = localStorage.getItem("medical_theme") === "light";
  if (isLight) {
    document.body.classList.add("light-theme");
  }
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-theme");
      const active = document.body.classList.contains("light-theme");
      localStorage.setItem("medical_theme", active ? "light" : "dark");
    });
  }
}

// Tab Navigation
function initTabs() {
  const tabs = document.querySelectorAll(".nav-tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const targetId = tab.getAttribute("data-target");
      currentTab = targetId;

      document.querySelectorAll(".tab-pane").forEach(pane => {
        pane.classList.add("hidden");
      });

      const activePane = document.getElementById(targetId);
      if (activePane) {
        activePane.classList.remove("hidden");
        activePane.classList.add("animate-fade-in");
      }

      if (targetId === "creator-admin-tab") {
        loadAdminStats();
      }
    });
  });
}

// Symptoms Loader & Selector
async function loadSymptoms() {
  try {
    const res = await fetch("/api/symptoms");
    const json = await res.json();
    if (json.status === "success") {
      allSymptoms = json.symptoms;
      renderSymptomSuggestions(allSymptoms.slice(0, 24));
    }
  } catch (e) {
    console.error("Failed to load symptoms:", e);
  }
}

function initSymptomSearch() {
  const searchInput = document.getElementById("symptomSearchInput");
  const categoryFilters = document.querySelectorAll(".symptom-cat-btn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        renderSymptomSuggestions(allSymptoms.slice(0, 24));
        return;
      }
      const filtered = allSymptoms.filter(s =>
        s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
      );
      renderSymptomSuggestions(filtered.slice(0, 30));
    });
  }

  categoryFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryFilters.forEach(b => b.classList.remove("bg-cyan-500/20", "text-cyan-400", "border-cyan-500/40"));
      btn.classList.add("bg-cyan-500/20", "text-cyan-400", "border-cyan-500/40");

      const cat = btn.getAttribute("data-category");
      if (cat === "All") {
        renderSymptomSuggestions(allSymptoms.slice(0, 28));
      } else {
        const filtered = allSymptoms.filter(s => s.category.toLowerCase().includes(cat.toLowerCase()));
        renderSymptomSuggestions(filtered);
      }
    });
  });
}

function renderSymptomSuggestions(list) {
  const container = document.getElementById("symptomSuggestionsContainer");
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<p class="text-xs text-slate-400 py-3 text-center col-span-full">No matching symptoms found.</p>`;
    return;
  }

  container.innerHTML = list.map(s => {
    const isSelected = selectedSymptoms.has(s.id);
    return `
      <button type="button" onclick="toggleSymptom('${s.id}')"
        class="symptom-tag flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all text-left ${
          isSelected
            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-500/20'
            : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
        }">
        <span class="truncate">${s.name}</span>
        <span class="text-xs ${isSelected ? 'text-cyan-400 font-bold' : 'text-slate-400'}">${isSelected ? '✓' : '+'}</span>
      </button>
    `;
  }).join('');
}

function toggleSymptom(symptomId) {
  if (selectedSymptoms.has(symptomId)) {
    selectedSymptoms.delete(symptomId);
  } else {
    selectedSymptoms.add(symptomId);
  }
  updateSelectedPills();
  const searchInput = document.getElementById("symptomSearchInput");
  const q = searchInput ? searchInput.value.toLowerCase().trim() : "";
  if (q) {
    renderSymptomSuggestions(allSymptoms.filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)).slice(0, 30));
  } else {
    renderSymptomSuggestions(allSymptoms.slice(0, 24));
  }
}

function removeSymptom(symptomId) {
  selectedSymptoms.delete(symptomId);
  updateSelectedPills();
  renderSymptomSuggestions(allSymptoms.slice(0, 24));
}

function clearAllSymptoms() {
  selectedSymptoms.clear();
  updateSelectedPills();
  renderSymptomSuggestions(allSymptoms.slice(0, 24));
  const resultsCard = document.getElementById("symptomResultsContainer");
  if (resultsCard) resultsCard.classList.add("hidden");
}

function updateSelectedPills() {
  const container = document.getElementById("selectedSymptomsPills");
  const countBadge = document.getElementById("selectedCountBadge");
  const predictBtn = document.getElementById("predictSymptomsBtn");

  if (countBadge) countBadge.textContent = selectedSymptoms.size;
  if (predictBtn) predictBtn.disabled = selectedSymptoms.size === 0;

  if (!container) return;

  if (selectedSymptoms.size === 0) {
    container.innerHTML = `<span class="text-xs text-slate-400 italic">No symptoms selected yet. Click any symptom below or search above.</span>`;
    return;
  }

  const pillsHtml = Array.from(selectedSymptoms).map(id => {
    const sObj = allSymptoms.find(item => item.id === id);
    const label = sObj ? sObj.name : id.replace(/_/g, ' ');
    return `
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 shadow-sm animate-fade-in">
        <span>${label}</span>
        <button type="button" onclick="removeSymptom('${id}')" class="text-cyan-400 hover:text-rose-400 font-bold ml-1 focus:outline-none">&times;</button>
      </span>
    `;
  }).join('');

  container.innerHTML = pillsHtml;
}

// Preset Quick-Fill Demo Profiles
function loadPresetProfile(presetType) {
  clearAllSymptoms();
  let presets = [];
  if (presetType === "dengue") {
    presets = ["skin_rash", "chills", "joint_pain", "vomiting", "high_fever", "headache", "loss_of_appetite", "pain_behind_the_eyes", "muscle_pain"];
  } else if (presetType === "malaria") {
    presets = ["chills", "vomiting", "high_fever", "sweating", "headache", "nausea", "muscle_pain"];
  } else if (presetType === "diabetes") {
    presets = ["fatigue", "weight_loss", "restlessness", "lethargy", "irregular_sugar_level", "blurred_and_distorted_vision", "excessive_hunger", "polyuria"];
  } else if (presetType === "asthma") {
    presets = ["fatigue", "cough", "high_fever", "breathlessness", "mucoid_sputum"];
  } else if (presetType === "migraine") {
    presets = ["acidity", "indigestion", "headache", "blurred_and_distorted_vision", "excessive_hunger", "stiff_neck", "visual_disturbances"];
  }

  presets.forEach(p => selectedSymptoms.add(p));
  updateSelectedPills();
  renderSymptomSuggestions(allSymptoms.slice(0, 24));
  runSymptomPrediction();
}

// Predict Disease from Symptoms
async function runSymptomPrediction() {
  if (selectedSymptoms.size === 0) {
    alert("Please select at least one symptom.");
    return;
  }

  const btn = document.getElementById("predictSymptomsBtn");
  const spinner = document.getElementById("symptomPredictSpinner");
  const resultsContainer = document.getElementById("symptomResultsContainer");

  if (btn) btn.disabled = true;
  if (spinner) spinner.classList.remove("hidden");

  const patient = NiramayAuth.currentPatient || {};
  const currentAge = parseInt(document.getElementById("patientAgeInput")?.value) || patient.age || 25;
  const currentName = document.getElementById("patientNameInput")?.value || patient.name || "Sankalp Dubey";
  const currentGender = document.getElementById("patientGenderInput")?.value || patient.gender || "Male";

  try {
    const res = await fetch("/api/predict/symptoms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        symptoms: Array.from(selectedSymptoms),
        user_id: patient.user_id || "NIR-PAT-GUEST",
        patient_name: currentName,
        patient_age: currentAge,
        patient_gender: currentGender
      })
    });

    const json = await res.json();
    if (json.status === "success") {
      const data = json.data;
      displaySymptomResults(data);
      ClinicalReportGenerator.setReportData(data, "symptom");
      if (resultsContainer) {
        resultsContainer.classList.remove("hidden");
        resultsContainer.classList.add("animate-fade-in");
        resultsContainer.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      alert(json.message || "Error running symptom diagnostic analysis.");
    }
  } catch (err) {
    console.error("Diagnostic error:", err);
    alert("Failed to connect to diagnostic server.");
  } finally {
    if (btn) btn.disabled = false;
    if (spinner) spinner.classList.add("hidden");
  }
}

function displaySymptomResults(data) {
  const nameEl = document.getElementById("resultDiseaseName");
  const confEl = document.getElementById("resultConfidenceScore");
  const descEl = document.getElementById("resultDiseaseDesc");
  const severityEl = document.getElementById("resultSeverityBadge");
  const specialistEl = document.getElementById("resultSpecialistName");
  const precautionsListEl = document.getElementById("resultPrecautionsList");
  const dietListEl = document.getElementById("resultDietList");
  const medsListEl = document.getElementById("resultMedsList");

  if (nameEl) nameEl.textContent = data.predicted_disease;
  if (confEl) confEl.textContent = `${data.confidence}%`;
  if (descEl) descEl.textContent = data.clinical_info.description;
  if (specialistEl) specialistEl.textContent = data.clinical_info.specialist;

  if (severityEl) {
    severityEl.textContent = `Severity: ${data.clinical_info.severity}`;
    severityEl.className = "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ";
    const sev = data.clinical_info.severity.toLowerCase();
    if (sev.includes("emergency")) severityEl.classList.add("badge-emergency");
    else if (sev.includes("high")) severityEl.classList.add("badge-high");
    else if (sev.includes("moderate")) severityEl.classList.add("badge-moderate");
    else severityEl.classList.add("badge-mild");
  }

  if (precautionsListEl) {
    precautionsListEl.innerHTML = data.clinical_info.precautions.map((p, idx) => `
      <li class="flex items-start gap-2 text-xs text-slate-300">
        <span class="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-[11px]">${idx + 1}</span>
        <span>${p}</span>
      </li>
    `).join('');
  }

  if (dietListEl) {
    dietListEl.innerHTML = data.clinical_info.diet.recommended.map(food => `
      <span class="px-2.5 py-1 rounded-md text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 flex items-center gap-1">
        <span>✓</span> <span>${food}</span>
      </span>
    `).join('');
  }

  if (medsListEl) {
    const meds = data.clinical_info.medications || [];
    medsListEl.innerHTML = meds.map(m => `
      <span class="px-2.5 py-1 rounded-md text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
        💊 ${m}
      </span>
    `).join('');
  }

  HealthcareCharts.renderDifferentialRadar("differentialRadarCanvas", data.differential_diagnoses);
}

// Dedicated Organ Prediction Form Handlers
async function submitOrganForm(formId, endpoint, resultContainerId, conditionKey) {
  const form = document.getElementById(formId);
  if (!form) return;

  const formData = new FormData(form);
  const payload = {};
  formData.forEach((val, key) => {
    payload[key] = isNaN(val) ? val : parseFloat(val);
  });

  const patient = NiramayAuth.currentPatient || {};
  payload.user_id = patient.user_id || "NIR-PAT-GUEST";
  payload.patient_name = document.getElementById("patientNameInput")?.value || patient.name || "Sankalp Dubey";
  payload.patient_age = payload.age || payload.Age || parseInt(document.getElementById("patientAgeInput")?.value) || 25;
  payload.patient_gender = document.getElementById("patientGenderInput")?.value || patient.gender || "Male";

  const resContainer = document.getElementById(resultContainerId);
  const submitBtn = form.querySelector("button[type=submit]");
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json.status === "success") {
      const data = json.data;
      displayOrganResult(data, resultContainerId, conditionKey);
      ClinicalReportGenerator.setReportData(data, conditionKey);
      if (resContainer) {
        resContainer.classList.remove("hidden");
        resContainer.classList.add("animate-fade-in");
        resContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } else {
      alert(json.message || "Prediction error.");
    }
  } catch (e) {
    console.error("Organ prediction error:", e);
    alert("Server communication error.");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function displayOrganResult(data, containerId, conditionKey) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const probEl = container.querySelector(".organ-prob-value");
  const riskBadge = container.querySelector(".organ-risk-badge");
  const insightsList = container.querySelector(".organ-insights-list");
  const precautionsList = container.querySelector(".organ-precautions-list");
  const specialistEl = container.querySelector(".organ-specialist-name");

  if (probEl) probEl.textContent = `${data.probability}%`;
  if (riskBadge) {
    riskBadge.textContent = data.risk_level;
    riskBadge.className = "organ-risk-badge px-3 py-1 text-xs font-semibold rounded-full ";
    if (data.probability >= 65) riskBadge.classList.add("bg-rose-500/20", "text-rose-400", "border", "border-rose-500/40");
    else if (data.probability >= 35) riskBadge.classList.add("bg-amber-500/20", "text-amber-400", "border", "border-amber-500/40");
    else riskBadge.classList.add("bg-emerald-500/20", "text-emerald-400", "border", "border-emerald-500/40");
  }

  if (insightsList && data.insights) {
    insightsList.innerHTML = data.insights.map(item => `
      <li class="flex items-center gap-2 text-xs text-slate-300">
        <span class="text-cyan-400">•</span>
        <span>${item}</span>
      </li>
    `).join('');
  }

  if (precautionsList && data.clinical_info && data.clinical_info.precautions) {
    precautionsList.innerHTML = data.clinical_info.precautions.map(p => `
      <li class="text-xs text-slate-300 flex items-start gap-1.5">
        <span class="text-cyan-400 font-bold">✓</span> <span>${p}</span>
      </li>
    `).join('');
  }

  if (specialistEl && data.clinical_info) {
    specialistEl.textContent = data.clinical_info.specialist;
  }

  const canvasId = `${conditionKey}GaugeCanvas`;
  HealthcareCharts.renderRiskGauge(canvasId, data.probability, data.condition);
}

// Sample Data Fillers with age synchronization
function fillSampleHeart(type) {
  const form = document.getElementById("heartForm");
  if (!form) return;
  const targetAge = type === "high" ? 62 : 23;
  form.age.value = targetAge;
  form.age.dataset.userModified = "true";
  document.getElementById("patientAgeInput").value = targetAge;
  if (NiramayAuth.currentPatient) NiramayAuth.currentPatient.age = targetAge;

  if (type === "high") {
    form.sex.value = 1; form.cp.value = 3; form.trestbps.value = 160;
    form.chol.value = 286; form.fbs.value = 1; form.restecg.value = 0; form.thalach.value = 108;
    form.exang.value = 1; form.oldpeak.value = 2.4; form.slope.value = 1; form.ca.value = 2; form.thal.value = 3;
  } else {
    form.sex.value = 1; form.cp.value = 0; form.trestbps.value = 118;
    form.chol.value = 185; form.fbs.value = 0; form.restecg.value = 1; form.thalach.value = 168;
    form.exang.value = 0; form.oldpeak.value = 0.2; form.slope.value = 2; form.ca.value = 0; form.thal.value = 2;
  }
}

function fillSampleDiabetes(type) {
  const form = document.getElementById("diabetesForm");
  if (!form) return;
  const targetAge = type === "high" ? 52 : 24;
  form.Age.value = targetAge;
  form.Age.dataset.userModified = "true";
  document.getElementById("patientAgeInput").value = targetAge;
  if (NiramayAuth.currentPatient) NiramayAuth.currentPatient.age = targetAge;

  if (type === "high") {
    form.Pregnancies.value = 6; form.Glucose.value = 168; form.BloodPressure.value = 88;
    form.SkinThickness.value = 38; form.Insulin.value = 195; form.BMI.value = 36.2;
    form.DiabetesPedigreeFunction.value = 0.85;
  } else {
    form.Pregnancies.value = 1; form.Glucose.value = 92; form.BloodPressure.value = 72;
    form.SkinThickness.value = 18; form.Insulin.value = 65; form.BMI.value = 22.4;
    form.DiabetesPedigreeFunction.value = 0.28;
  }
}

function fillSampleKidney(type) {
  const form = document.getElementById("kidneyForm");
  if (!form) return;
  const targetAge = type === "high" ? 65 : 26;
  form.age.value = targetAge;
  form.age.dataset.userModified = "true";
  document.getElementById("patientAgeInput").value = targetAge;
  if (NiramayAuth.currentPatient) NiramayAuth.currentPatient.age = targetAge;

  if (type === "high") {
    form.bp.value = 90; form.al.value = 3; form.su.value = 2;
    form.bgr.value = 210; form.bu.value = 78; form.sc.value = 3.8; form.sod.value = 130;
    form.pot.value = 5.6; form.hemo.value = 9.2; form.htn.value = 1; form.dm.value = 1;
  } else {
    form.bp.value = 75; form.al.value = 0; form.su.value = 0;
    form.bgr.value = 100; form.bu.value = 26; form.sc.value = 0.9; form.sod.value = 140;
    form.pot.value = 4.2; form.hemo.value = 14.5; form.htn.value = 0; form.dm.value = 0;
  }
}

function fillSampleLiver(type) {
  const form = document.getElementById("liverForm");
  if (!form) return;
  const targetAge = type === "high" ? 55 : 25;
  form.Age.value = targetAge;
  form.Age.dataset.userModified = "true";
  document.getElementById("patientAgeInput").value = targetAge;
  if (NiramayAuth.currentPatient) NiramayAuth.currentPatient.age = targetAge;

  if (type === "high") {
    form.Gender.value = 1; form.Total_Bilirubin.value = 4.2;
    form.Direct_Bilirubin.value = 2.1; form.Alkaline_Phosphotase.value = 450;
    form.Alamine_Aminotransferase.value = 85; form.Aspartate_Aminotransferase.value = 110;
    form.Total_Protiens.value = 5.6; form.Albumin.value = 2.4; form.Albumin_and_Globulin_Ratio.value = 0.75;
  } else {
    form.Gender.value = 0; form.Total_Bilirubin.value = 0.8;
    form.Direct_Bilirubin.value = 0.2; form.Alkaline_Phosphotase.value = 180;
    form.Alamine_Aminotransferase.value = 22; form.Aspartate_Aminotransferase.value = 26;
    form.Total_Protiens.value = 7.1; form.Albumin.value = 4.2; form.Albumin_and_Globulin_Ratio.value = 1.45;
  }
}

function fillSampleParkinsons(type) {
  const form = document.getElementById("parkinsonsForm");
  if (!form) return;
  if (type === "high") {
    form.MDVP_Fo_Hz.value = 116.8; form.MDVP_Fhi_Hz.value = 137.2; form.MDVP_Flo_Hz.value = 86.4;
    form.MDVP_Jitter_percent.value = 0.0092; form.MDVP_Shimmer.value = 0.048;
    form.HNR.value = 17.2; form.RPDE.value = 0.62; form.DFA.value = 0.78;
    form.spread1.value = -4.2; form.PPE.value = 0.32;
  } else {
    form.MDVP_Fo_Hz.value = 197.1; form.MDVP_Fhi_Hz.value = 230.4; form.MDVP_Flo_Hz.value = 182.6;
    form.MDVP_Jitter_percent.value = 0.0021; form.MDVP_Shimmer.value = 0.016;
    form.HNR.value = 26.8; form.RPDE.value = 0.41; form.DFA.value = 0.66;
    form.spread1.value = -7.1; form.PPE.value = 0.06;
  }
}

// Load Creator & Admin Stats
async function loadAdminStats() {
  try {
    const res = await fetch("/api/admin/dashboard");
    const json = await res.json();
    if (json.status === "success") {
      const d = json.data;
      const totalPatEl = document.getElementById("adminTotalPatients");
      const totalTestsEl = document.getElementById("adminTotalTests");
      const historyTable = document.getElementById("adminRecentTestsTable");

      if (totalPatEl) totalPatEl.textContent = d.total_patients;
      if (totalTestsEl) totalTestsEl.textContent = d.total_tests;

      if (historyTable && d.recent_tests) {
        if (d.recent_tests.length === 0) {
          historyTable.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-slate-400 text-xs">No diagnostic tests logged yet.</td></tr>`;
        } else {
          historyTable.innerHTML = d.recent_tests.map(r => `
            <tr class="border-b border-slate-800 text-xs">
              <td class="py-2.5 px-3 font-mono text-cyan-400">${r.patient_user_id || "GUEST"}</td>
              <td class="py-2.5 px-3 text-slate-200 font-semibold">${r.patient_name}</td>
              <td class="py-2.5 px-3 text-slate-300">${r.patient_age} yrs / ${r.patient_gender}</td>
              <td class="py-2.5 px-3 text-slate-200">${r.condition_type}: <strong>${r.primary_finding}</strong></td>
              <td class="py-2.5 px-3"><span class="px-2 py-0.5 rounded text-[11px] font-semibold ${r.risk_score >= 65 ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}">${r.risk_score}% (${r.severity})</span></td>
              <td class="py-2.5 px-3 text-slate-400 text-[11px]">${r.timestamp}</td>
            </tr>
          `).join('');
        }
      }
    }
  } catch (e) {
    console.error("Failed to load admin stats:", e);
  }
}

// AI Health Advisor Chat Controller
function initChat() {
  const chatInput = document.getElementById("chatInput");
  const chatSendBtn = document.getElementById("chatSendBtn");
  const chatMessages = document.getElementById("chatMessages");

  if (!chatInput || !chatSendBtn || !chatMessages) return;

  const sendMessage = async () => {
    const text = chatInput.value.trim();
    if (!text) return;

    appendChatMessage("user", text);
    chatInput.value = "";
    chatSendBtn.disabled = true;

    const typingId = "typing-" + Date.now();
    const typingHtml = `
      <div id="${typingId}" class="flex gap-3 text-xs text-slate-400 animate-pulse">
        <span class="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold">🩺</span>
        <div class="p-3 rounded-xl bg-slate-800/70 border border-slate-700 text-slate-300">
          NIRAMAY AI analyzing clinical advisory database...
        </div>
      </div>
    `;
    chatMessages.insertAdjacentHTML("beforeend", typingHtml);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const json = await res.json();
      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();

      if (json.status === "success") {
        appendBotResponse(json.reply);
      } else {
        appendChatMessage("bot", "I encountered an error processing your query. Please try again.");
      }
    } catch (e) {
      const typingEl = document.getElementById(typingId);
      if (typingEl) typingEl.remove();
      appendChatMessage("bot", "Network communication error with NIRAMAY health assistant.");
    } finally {
      chatSendBtn.disabled = false;
    }
  };

  chatSendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
}

function appendChatMessage(sender, text) {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  const isUser = sender === "user";
  const html = `
    <div class="flex gap-3 text-xs ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in">
      ${!isUser ? '<span class="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold flex-shrink-0">🩺</span>' : ''}
      <div class="max-w-[80%] p-3 rounded-xl ${
        isUser
          ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-br-none'
          : 'bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-bl-none'
      }">
        ${text}
      </div>
    </div>
  `;
  chatMessages.insertAdjacentHTML("beforeend", html);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendBotResponse(reply) {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  let actionsHtml = "";
  if (reply.actions && reply.actions.length > 0) {
    actionsHtml = `
      <div class="mt-2.5 pt-2 border-t border-slate-700/60">
        <span class="text-[11px] font-bold text-cyan-300 block mb-1">Recommended Guidelines:</span>
        <ul class="space-y-1 text-[11px] text-slate-300">
          ${reply.actions.map(a => `<li class="flex items-start gap-1.5"><span class="text-cyan-400">•</span><span>${a}</span></li>`).join('')}
        </ul>
      </div>
    `;
  }

  let specialistHtml = "";
  if (reply.specialist) {
    specialistHtml = `<div class="mt-2 text-[11px] text-indigo-300"><strong>Consult Specialist:</strong> ${reply.specialist}</div>`;
  }

  const isEmergency = reply.type === "emergency";
  const cardBorder = isEmergency ? "border-rose-500/60 bg-rose-950/20" : "border-slate-700/60 bg-slate-800/80";

  const html = `
    <div class="flex gap-3 text-xs justify-start animate-fade-in">
      <span class="w-6 h-6 rounded-full ${isEmergency ? 'bg-rose-500/20 text-rose-400' : 'bg-cyan-500/20 text-cyan-300'} flex items-center justify-center font-bold flex-shrink-0">
        ${isEmergency ? '🚨' : '🩺'}
      </span>
      <div class="max-w-[85%] p-3.5 rounded-xl border ${cardBorder} text-slate-200 rounded-bl-none">
        <h4 class="text-xs font-bold ${isEmergency ? 'text-rose-400' : 'text-cyan-300'} mb-1">${reply.title}</h4>
        <p class="text-xs leading-relaxed text-slate-300">${reply.content}</p>
        ${actionsHtml}
        ${specialistHtml}
      </div>
    </div>
  `;

  chatMessages.insertAdjacentHTML("beforeend", html);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
