// ==========================================
// 1. INISIALISASI STATE (DEFENSIVE PATTERN)
// ==========================================
window.appState = window.appState || { data: {} };
if (!window.appState.data) window.appState.data = {};

// Default parameter jika belum ada di state
if (window.appState.data.rawDiameter === undefined) window.appState.data.rawDiameter = 25;
if (window.appState.data.isCalibrated === undefined) window.appState.data.isCalibrated = false;

// ==========================================
// 2. TEMPLATE & RENDERER DYNAMIK LANGKAH 3
// ==========================================
function renderStep3Content() {
  const container = document.getElementById('sim-step-content');
  if (!container) return;

  const rawDia = window.appState.data.rawDiameter || 25;

  container.innerHTML = `
    <div class="step-card">
      <h3 style="color: #38bdf8; margin-top: 0;">Langkah 3: Pengukuran Stok & Zero-Check Alat Ukur</h3>
      <p style="color: #94a3b8;">Tentukan diameter bahan baku awal dan lakukan kalibrasi nol pada alat ukur presisi sebelum masuk ke eksekusi pemesinan:</p>

      <!-- Input Ukuran Material Awal -->
      <div class="ctrl-group" style="max-width: 400px; margin: 20px 0;">
        <label for="inputRawStock">
          Diameter Material Awal (Raw Stock): <strong id="valRawStock" style="color: #5eead4;">${rawDia}</strong> mm
        </label>
        <input type="range" id="inputRawStock" min="20" max="50" value="${rawDia}" oninput="updateRawStock(this.value)">
      </div>

      <!-- Display Digital Readout Vernier / Mikrometer -->
      <div class="digital-readout" id="readoutValue">
        <div class="num">[ 0.00 mm ]</div>
        <div id="gaugeStatus" style="color: #fbbf24; font-weight: bold; margin-top: 8px; font-size: 0.9rem;">
          ⚠️ Status Alat Ukur: BELUM TERKALIBRASI
        </div>
      </div>

      <!-- Tombol Aksi & Navigasi -->
      <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px;">
        <button class="btn btn-warning" type="button" onclick="doZeroCheck()">
          🎯 Tekan & Kalibrasi Zero-Check
        </button>

        <button id="btnToStep4" class="btn btn-primary" type="button" onclick="handleGoToStep4()" disabled>
          Masuk Eksekusi Mesin Live (Langkah 4) ➔
        </button>
      </div>
    </div>
  `;

  // Sinkronkan status UI sesuai state terakhir
  syncStep3UI();
}

// ==========================================
// 3. LOGIKA KONTROL INTERAKSI & KALIBRASI
// ==========================================

// Update diameter stok material awal
function updateRawStock(val) {
  const numVal = parseFloat(val) || 25;

  if (window.appState && window.appState.data) {
    window.appState.data.rawDiameter = numVal;
  }

  const valEl = document.getElementById('valRawStock');
  if (valEl) valEl.innerText = numVal;
}

// Proses Kalibrasi Nol (Zero-Check)
function doZeroCheck() {
  if (typeof playClickSound === 'function') {
    playClickSound();
  }

  if (window.appState && window.appState.data) {
    window.appState.data.isCalibrated = true;
  }

  const gaugeStatus = document.getElementById('gaugeStatus');
  const btnNext = document.getElementById('btnToStep4');
  const readout = document.getElementById('readoutValue');

  if (gaugeStatus) {
    gaugeStatus.innerText = 'Status Alat Ukur: TERKALIBRASI NOL ✅';
    gaugeStatus.style.color = '#5eead4';
  }

  if (readout) {
    readout.style.borderColor = '#5eead4';
  }

  if (btnNext) {
    btnNext.disabled = false;
  }
}

// Sinkronisasi status UI jika komponen di-render ulang
function syncStep3UI() {
  const isCal = window.appState && window.appState.data && window.appState.data.isCalibrated;
  const rawDia = (window.appState && window.appState.data && window.appState.data.rawDiameter) || 25;

  const inputEl = document.getElementById('inputRawStock');
  const valEl = document.getElementById('valRawStock');
  const btnNext = document.getElementById('btnToStep4');
  const gaugeStatus = document.getElementById('gaugeStatus');
  const readout = document.getElementById('readoutValue');

  if (inputEl) inputEl.value = rawDia;
  if (valEl) valEl.innerText = rawDia;

  if (isCal) {
    if (btnNext) btnNext.disabled = false;
    if (gaugeStatus) {
      gaugeStatus.innerText = 'Status Alat Ukur: TERKALIBRASI NOL ✅';
      gaugeStatus.style.color = '#5eead4';
    }
    if (readout) readout.style.borderColor = '#5eead4';
  } else {
    if (btnNext) btnNext.disabled = true;
    if (gaugeStatus) {
      gaugeStatus.innerText = '⚠️ Status Alat Ukur: BELUM TERKALIBRASI';
      gaugeStatus.style.color = '#fbbf24';
    }
    if (readout) readout.style.borderColor = '#1e293b';
  }
}

// Handler Navigasi yang Aman ke Langkah 4
function handleGoToStep4() {
  if (typeof jumpSimStep === 'function') {
    jumpSimStep(4);
  } else if (typeof goToStep === 'function') {
    goToStep(4);
  } else {
    console.warn("Fungsi navigasi Langkah 4 belum terdeteksi.");
  }
}

// Auto-sync saat dokumen siap
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('screenStep3')) {
    syncStep3UI();
  }
});