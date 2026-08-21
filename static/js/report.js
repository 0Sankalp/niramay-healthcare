/**
 * NIRAMAY Medical Clinical Report Generator
 * Developed by Sankalp & Vansh | GL Bajaj College of Technology and Management
 */

const ClinicalReportGenerator = {
  currentReportData: null,

  setReportData: function(data, type = "symptom") {
    // Determine the exact age used in the active form or patient profile
    let activeAge = "23";
    let activeName = "Sankalp Dubey";
    let activeGender = "Male";
    let activeUserId = "NIR-PAT-78214";

    if (window.NiramayAuth && window.NiramayAuth.currentPatient) {
      const p = window.NiramayAuth.currentPatient;
      activeName = p.name || activeName;
      activeAge = p.age || activeAge;
      activeGender = p.gender || activeGender;
      activeUserId = p.user_id || activeUserId;
    } else {
      const topName = document.getElementById("patientNameInput")?.value;
      const topAge = document.getElementById("patientAgeInput")?.value;
      const topGender = document.getElementById("patientGenderInput")?.value;
      if (topName) activeName = topName;
      if (topAge) activeAge = topAge;
      if (topGender) activeGender = topGender;
    }

    // Specific form age priority
    if (type === "heart") {
      const heartAge = document.querySelector("#heartForm input[name='age']")?.value;
      if (heartAge) activeAge = heartAge;
    } else if (type === "diabetes") {
      const diabAge = document.querySelector("#diabetesForm input[name='Age']")?.value;
      if (diabAge) activeAge = diabAge;
    } else if (type === "kidney") {
      const kidAge = document.querySelector("#kidneyForm input[name='age']")?.value;
      if (kidAge) activeAge = kidAge;
    } else if (type === "liver") {
      const livAge = document.querySelector("#liverForm input[name='Age']")?.value;
      if (livAge) activeAge = livAge;
    }

    this.currentReportData = {
      type: type,
      timestamp: new Date().toLocaleString(),
      reportId: "NIR-REP-" + Math.floor(100000 + Math.random() * 900000),
      patientName: activeName,
      patientAge: activeAge,
      patientGender: activeGender,
      patientUserId: activeUserId,
      data: data
    };
  },

  openReportModal: function() {
    const modal = document.getElementById("reportModal");
    const container = document.getElementById("reportContentContainer");
    if (!modal || !container) return;

    // If no test has been run yet, generate a comprehensive patient intake summary
    if (!this.currentReportData) {
      const p = (window.NiramayAuth && window.NiramayAuth.currentPatient) ? window.NiramayAuth.currentPatient : {};
      const activeName = p.name || document.getElementById("patientNameInput")?.value || "Sankalp Dubey";
      const activeAge = p.age || document.getElementById("patientAgeInput")?.value || "23";
      const activeGender = p.gender || document.getElementById("patientGenderInput")?.value || "Male";
      const activeUserId = p.user_id || "NIR-PAT-78214";

      container.innerHTML = `
        <div class="border-b border-slate-700/50 pb-4 mb-5">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-2xl font-black text-cyan-400">NIRAMAY</h2>
                <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Clinical Intake & Diagnostic Record</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">Created by <strong class="text-slate-200">Sankalp & Vansh</strong> | <span class="text-slate-300">GL Bajaj College of Technology and Management</span></p>
              <p class="text-[11px] text-slate-400 mt-0.5">Report ID: <span class="font-mono text-cyan-300 font-semibold">NIR-REP-INITAL</span> | Generated: ${new Date().toLocaleString()}</p>
            </div>
            <div class="text-right">
              <span class="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-slate-800 text-cyan-400 border border-cyan-500/30">${activeUserId}</span>
              <span class="block text-[10px] text-slate-400 uppercase mt-1">Patient User ID</span>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3 mt-4 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 text-xs">
            <div><span class="text-slate-400 block text-[11px]">Patient Name:</span> <strong class="text-slate-100 text-sm">${activeName}</strong></div>
            <div><span class="text-slate-400 block text-[11px]">Age / Gender:</span> <strong class="text-slate-100 text-sm">${activeAge} yrs / ${activeGender}</strong></div>
            <div><span class="text-slate-400 block text-[11px]">Session Status:</span> <strong class="text-emerald-400 text-sm">Active Screening Profile</strong></div>
          </div>
        </div>

        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-slate-800/60 border border-slate-700">
            <h4 class="text-sm font-bold text-cyan-300 mb-1">Diagnostic Screening Instructions</h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              This clinical summary is active for patient <strong class="text-slate-100">${activeName}</strong>. 
              To append specific organ evaluations or multi-symptom differential diagnoses to this record, please run any of the diagnostic modules:
            </p>
            <ul class="mt-2.5 space-y-1.5 text-xs text-slate-300">
              <li class="flex items-center gap-2"><span class="text-cyan-400">•</span> <span><strong>Symptom Diagnostic Suite</strong>: Evaluates 132+ clinical symptoms.</span></li>
              <li class="flex items-center gap-2"><span class="text-cyan-400">•</span> <span><strong>Cardiovascular Profiler</strong>: Evaluates resting BP, cholesterol, ECG, and angina.</span></li>
              <li class="flex items-center gap-2"><span class="text-cyan-400">•</span> <span><strong>Metabolic Diabetes Profiler</strong>: Evaluates fasting glucose, insulin, and BMI.</span></li>
              <li class="flex items-center gap-2"><span class="text-cyan-400">•</span> <span><strong>Renal & Hepatic Panels</strong>: Assesses creatinine, urea, bilirubin, and enzymes.</span></li>
            </ul>
          </div>

          <div class="p-3.5 rounded-lg bg-indigo-950/20 border border-indigo-500/30 text-xs">
            <h5 class="font-bold text-indigo-300 mb-1">General Preventive Health Protocol</h5>
            <p class="text-slate-300 text-[11px]">Maintain adequate hydration (2.5L/day), schedule regular annual preventive health checkups, and consult certified physicians at GL Bajaj Health Centers for personalized medical advice.</p>
          </div>

          <div class="text-[11px] text-slate-500 border-t border-slate-800 pt-3 flex justify-between items-center">
            <span>NIRAMAY • GL Bajaj College of Technology and Management</span>
            <span class="italic">Clinical AI Screening Summary</span>
          </div>
        </div>
      `;
      modal.classList.remove("hidden");
      return;
    }

    const r = this.currentReportData;
    let contentHtml = "";

    if (r.type === "symptom") {
      const d = r.data;
      contentHtml = `
        <div class="border-b border-slate-700/50 pb-4 mb-5">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-2xl font-black text-cyan-400">NIRAMAY</h2>
                <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">Clinical Diagnostic Summary</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">Created by <strong class="text-slate-200">Sankalp & Vansh</strong> | <span class="text-slate-300">GL Bajaj College of Technology and Management</span></p>
              <p class="text-[11px] text-slate-400 mt-0.5">Report ID: <span class="font-mono text-cyan-300 font-semibold">${r.reportId}</span> | Generated: ${r.timestamp}</p>
            </div>
            <div class="text-right">
              <span class="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-slate-800 text-cyan-400 border border-cyan-500/30">${r.patientUserId}</span>
              <span class="block text-[10px] text-slate-400 uppercase mt-1">Patient User ID</span>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3 mt-4 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 text-xs">
            <div><span class="text-slate-400 block text-[11px]">Patient Name:</span> <strong class="text-slate-100 text-sm">${r.patientName}</strong></div>
            <div><span class="text-slate-400 block text-[11px]">Age / Gender:</span> <strong class="text-slate-100 text-sm">${r.patientAge} yrs / ${r.patientGender}</strong></div>
            <div><span class="text-slate-400 block text-[11px]">Triage Urgency:</span> <strong class="text-amber-400 text-sm">${d.clinical_info.severity}</strong></div>
          </div>
        </div>

        <div class="space-y-5">
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">1. Primary Diagnostic Finding</h3>
            <div class="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex justify-between items-center">
              <div>
                <h4 class="text-xl font-bold text-cyan-300">${d.predicted_disease}</h4>
                <p class="text-xs text-slate-300 mt-1 max-w-xl">${d.clinical_info.description}</p>
              </div>
              <div class="text-right pl-4 flex-shrink-0">
                <span class="text-3xl font-extrabold text-cyan-400">${d.confidence}%</span>
                <span class="block text-[10px] text-slate-400 uppercase">Match Score</span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">2. Reported Symptoms (${d.matched_symptoms_count})</h3>
            <div class="flex flex-wrap gap-1.5">
              ${d.matched_symptoms.map(s => `<span class="px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300 border border-slate-700">${s.replace(/_/g, ' ')}</span>`).join('')}
            </div>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">3. Recommended Clinical Precautions</h3>
            <ul class="space-y-1.5 text-xs text-slate-300">
              ${d.clinical_info.precautions.map((p, i) => `<li class="flex items-start gap-2"><span class="text-cyan-400 font-bold">${i+1}.</span> <span>${p}</span></li>`).join('')}
            </ul>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="p-3 rounded-lg bg-slate-800/40 border border-slate-700/40">
              <h4 class="text-xs font-semibold text-emerald-400 mb-1">Dietary Guidance</h4>
              <ul class="text-xs text-slate-300 space-y-1">
                ${d.clinical_info.diet.recommended.map(food => `<li>• ${food}</li>`).join('')}
              </ul>
            </div>
            <div class="p-3 rounded-lg bg-slate-800/40 border border-slate-700/40">
              <h4 class="text-xs font-semibold text-indigo-400 mb-1">Specialist Consultation</h4>
              <p class="text-sm font-medium text-slate-200">${d.clinical_info.specialist}</p>
              <p class="text-[11px] text-slate-400 mt-1">Consult with specialist for thorough diagnostic evaluation.</p>
            </div>
          </div>

          <div class="text-[11px] text-slate-500 border-t border-slate-800 pt-3 flex justify-between items-center">
            <span>NIRAMAY • GL Bajaj College of Technology and Management</span>
            <span class="italic">Clinical AI Screening Report</span>
          </div>
        </div>
      `;
    } else {
      const d = r.data;
      contentHtml = `
        <div class="border-b border-slate-700/50 pb-4 mb-5">
          <div class="flex justify-between items-start">
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-2xl font-black text-cyan-400">NIRAMAY</h2>
                <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">${d.condition} Assessment</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">Created by <strong class="text-slate-200">Sankalp & Vansh</strong> | <span class="text-slate-300">GL Bajaj College of Technology and Management</span></p>
              <p class="text-[11px] text-slate-400 mt-0.5">Report ID: <span class="font-mono text-cyan-300 font-semibold">${r.reportId}</span> | Generated: ${r.timestamp}</p>
            </div>
            <div class="text-right">
              <span class="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-slate-800 text-cyan-400 border border-cyan-500/30">${r.patientUserId}</span>
              <span class="block text-[10px] text-slate-400 uppercase mt-1">Patient User ID</span>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3 mt-4 p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 text-xs">
            <div><span class="text-slate-400 block text-[11px]">Patient Name:</span> <strong class="text-slate-100 text-sm">${r.patientName}</strong></div>
            <div><span class="text-slate-400 block text-[11px]">Age / Gender:</span> <strong class="text-slate-100 text-sm">${r.patientAge} yrs / ${r.patientGender}</strong></div>
            <div><span class="text-slate-400 block text-[11px]">Risk Category:</span> <strong class="text-rose-400 text-sm">${d.risk_level}</strong></div>
          </div>
        </div>

        <div class="space-y-5">
          <div class="p-4 rounded-xl bg-slate-800/60 border border-slate-700 flex justify-between items-center">
            <div>
              <h4 class="text-lg font-bold text-slate-200">${d.condition} Risk Analysis</h4>
              <p class="text-xs text-slate-400 mt-1">${d.clinical_info.description}</p>
            </div>
            <div class="text-right pl-4 flex-shrink-0">
              <span class="text-3xl font-extrabold text-rose-400">${d.probability}%</span>
              <span class="block text-[10px] text-slate-400 uppercase">Calculated Risk</span>
            </div>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Clinical Biomarkers Evaluated</h3>
            <ul class="space-y-1 text-xs text-slate-300">
              ${d.insights ? d.insights.map(item => `<li class="flex items-center gap-2"><span class="text-cyan-400">•</span> ${item}</li>`).join('') : ''}
            </ul>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Recommended Lifestyle & Preventive Protocol</h3>
            <ul class="space-y-1.5 text-xs text-slate-300">
              ${d.clinical_info.precautions.map((p, i) => `<li class="flex items-start gap-2"><span class="text-cyan-400 font-bold">${i+1}.</span> <span>${p}</span></li>`).join('')}
            </ul>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="p-3 rounded-lg bg-slate-800/40 border border-slate-700/40">
              <h4 class="text-xs font-semibold text-emerald-400 mb-1">Dietary Strategies</h4>
              <ul class="text-xs text-slate-300 space-y-1">
                ${d.clinical_info.diet.recommended.map(food => `<li>• ${food}</li>`).join('')}
              </ul>
            </div>
            <div class="p-3 rounded-lg bg-slate-800/40 border border-slate-700/40">
              <h4 class="text-xs font-semibold text-indigo-400 mb-1">Recommended Specialist</h4>
              <p class="text-sm font-medium text-slate-200">${d.clinical_info.specialist}</p>
              <p class="text-[11px] text-slate-400 mt-1">Schedule an in-person consultation with a certified doctor.</p>
            </div>
          </div>

          <div class="text-[11px] text-slate-500 border-t border-slate-800 pt-3 flex justify-between items-center">
            <span>NIRAMAY • GL Bajaj College of Technology and Management</span>
            <span class="italic">Clinical AI Screening Report</span>
          </div>
        </div>
      `;
    }

    container.innerHTML = contentHtml;
    modal.classList.remove("hidden");
  },

  closeReportModal: function() {
    const modal = document.getElementById("reportModal");
    if (modal) modal.classList.add("hidden");
  },

  printReport: function() {
    window.print();
  }
};
