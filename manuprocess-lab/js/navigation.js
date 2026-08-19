// ==========================================
// 5. NAVIGATION & KALKULASI SKOR
// ==========================================
function switchMainView(view) {
  stopEngineAudio();
  playClickSound();
  appState.currentView = view;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));

  if(view === 'home') {
    document.getElementById('screen-home').classList.add('active');
    document.getElementById('btnNavHome').classList.add('active');
  } else if(view === 'theory') {
    document.getElementById('screen-theory').classList.add('active');
    document.getElementById('btnNavTheory').classList.add('active');
    renderTheory();
  } else if(view === 'sim') {
    document.getElementById('screen-sim').classList.add('active');
    document.getElementById('btnNavSim').classList.add('active');
    renderSimStep();
  }
}

function openTheoryTab(tabKey) {
  appState.theoryTab = tabKey;
  switchMainView('theory');
}

function switchTheoryTab(tabKey) {
  playClickSound();
  appState.theoryTab = tabKey;
  renderTheory();
}

function renderTheory() {
  document.querySelectorAll('.theory-menu button').forEach(b => b.classList.remove('active'));
  const activeBtn = document.getElementById(`tab-btn-${appState.theoryTab}`);
  if(activeBtn) activeBtn.classList.add('active');

  const contentBox = document.getElementById('theory-body');
  if (contentBox) contentBox.innerHTML = theoryData[appState.theoryTab] || '<p>Modul tidak ditemukan.</p>';
}

function jumpSimStep(stepNum) {
  stopEngineAudio();
  playClickSound();
  appState.simStep = stepNum;
  renderSimStep();
}

function setProcessType(type) {
  appState.data.processType = type;
  if(type === 'non-cutting') {
    changeOperationMode('print3d');
    const sel = document.getElementById('selectMode');
    if(sel) sel.value = 'print3d';
  } else {
    changeOperationMode('lathe');
    const sel = document.getElementById('selectMode');
    if(sel) sel.value = 'lathe';
  }
}

function renderSimStep() {
  for(let i=1; i<=5; i++) {
    const node = document.getElementById(`node-${i}`);
    if (node) {
      node.className = 'step-node';
      if(i === appState.simStep) node.classList.add('active');
      if(i < appState.simStep) node.classList.add('completed');
    }
  }

  const stepContent = document.getElementById('sim-step-content');
  const engineViewport = document.getElementById('sim-engine-viewport');
  if (!stepContent || !engineViewport) return;

  engineViewport.style.display = 'none';

  if (appState.simStep === 4) {
    stepContent.innerHTML = '';
    engineViewport.style.display = 'block';
    return;
  }

  switch(appState.simStep) {
    case 1:
      stepContent.innerHTML = `
        <div class="step-card">
          <h3>Langkah 1: Identifikasi Rute Proses & K3LH</h3>
          <p>Tentukan rute produksi untuk Job Card Bracket Penyangga dan lengkapi APD wajib:</p>
          <div style="margin-bottom: 16px;">
            <label><strong>Pilih Rute Utama Manufaktur:</strong></label><br>
            <input type="radio" id="rtCutting" name="proc" ${appState.data.processType==='cutting'?'checked':''} onchange="setProcessType('cutting')">
            <label for="rtCutting">✂️ <strong>Cutting</strong> (Bubut / Pengelasan SMAW)</label><br>
            <input type="radio" id="rtNonCutting" name="proc" ${appState.data.processType==='non-cutting'?'checked':''} onchange="setProcessType('non-cutting')">
            <label for="rtNonCutting">🖨️ <strong>Non-Cutting</strong> (3D Printing FDM / Additive Manufacturing)</label>
          </div>
          <div style="margin-bottom: 20px;">
            <input type="checkbox" id="chkApd" ${appState.data.apdSelected?'checked':''} onchange="appState.data.apdSelected=this.checked">
            <label for="chkApd">Gunakan Standar APD Lengkap (Kacamata, Sepatu Safety, Wearpack / Topeng)</label>
          </div>
          <button class="btn btn-primary" onclick="jumpSimStep(2)">Lanjut ke Langkah 2 ➔</button>
        </div>
      `;
      break;

    case 2:
      stepContent.innerHTML = `
        <div class="step-card">
          <h3>Langkah 2: Pemilihan Alat Ukur & Parameter Awal</h3>
          <p>Tentukan instrumen presisi dan parameter kerja berdasarkan Job Card:</p>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 20px;">
            <div>
              <label for="selAlatUkur">Pilih Alat Ukur Utama:</label>
              <select id="selAlatUkur">
                <option>Vernier Caliper (Ketelitian 0.02 mm)</option>
                <option>Outside Micrometer (Ketelitian 0.01 mm)</option>
              </select>
            </div>
            <div>
              <label for="selMaterial">Bahan/Media Utama:</label>
              <select id="selMaterial">
                <option>${appState.data.processType === 'cutting' ? 'Baja Karbon Rendah ST37' : 'Filamen PLA Premium 1.75mm'}</option>
              </select>
            </div>
          </div>
          <button class="btn btn-secondary" onclick="jumpSimStep(1)">⬅️ Kembali</button>
          <button class="btn btn-primary" onclick="jumpSimStep(3)">Lanjut ke Langkah 3 ➔</button>
        </div>
      `;
      break;

    case 3:
      stepContent.innerHTML = `
        <div class="step-card">
          <h3>Langkah 3: Pengukuran Stok & Zero-Check Alat Ukur</h3>
          <p>Lakukan kalibrasi nol pada alat ukur sebelum menentukan datum benda kerja:</p>
          <div class="digital-readout" style="margin-bottom:20px;">
            <div class="num">[ 0.00 mm ]</div>
            <p style="margin:6px 0 0; color:#4ade80; font-weight:600;">Status Alat Ukur: TERKALIBRASI NOL ✅</p>
          </div>
          <button class="btn btn-secondary" onclick="jumpSimStep(2)">⬅️ Kembali</button>
          <button class="btn btn-primary" onclick="jumpSimStep(4)">Masuk Eksekusi Mesin Live (Langkah 4) ➔</button>
        </div>
      `;
      break;

    case 5:
      let scoreK3 = appState.data.apdSelected ? 100 : 50;
      let scoreDimensi = 0;
      let statusNote = "";
      let detailTable = "";

      if (appState.data.mode === 'lathe') {
        const cut = appState.data.latheCutMax;
        if (cut >= 50 && cut <= 120) { scoreDimensi = 95; statusNote = "Sayatan Bubut Presisi & Rapi"; }
        else if (cut > 0) { scoreDimensi = 75; statusNote = "Sayatan Terlalu Dangkal / Kurang Datar"; }
        else { scoreDimensi = 40; statusNote = "Belum Ada Pengikisan Benda Kerja"; }

        detailTable = `
          <tr><td>Pemesinan Bubut</td><td>${appState.data.rpm} RPM</td><td>Sayatan ${cut} px</td><td><span style="color:var(--brand-green); font-weight:700;">${statusNote}</span></td></tr>
        `;
      } else if (appState.data.mode === 'print3d') {
        const height = appState.data.printHeight;
        const temp = appState.data.printTemp;

        if (height >= 15 && temp >= 190 && temp <= 235) {
          scoreDimensi = 98; statusNote = "Suhu Ideal & Layer Additive Terbentuk Sempurna";
        } else if (height > 0) {
          scoreDimensi = 70; statusNote = "Layer Terbentuk namun Suhu Ekstruder Kurang Sesuai";
        } else {
          scoreDimensi = 35; statusNote = "Belum Ada Filamen Tercetak";
        }

        detailTable = `
          <tr><td>3D Printing FDM (Non-Cutting)</td><td>${temp} °C</td><td>Tinggi Layer ${height.toFixed(1)} mm</td><td><span style="color:var(--brand-green); font-weight:700;">${statusNote}</span></td></tr>
        `;
      } else {
        const buildup = appState.data.weldBuildup;
        const amp = appState.data.weldLastAmp;

        if (buildup >= 10 && amp >= 90 && amp <= 135) {
          scoreDimensi = 92; statusNote = "Manik Las Penetrasinya Baik";
        } else if (buildup > 0) {
          scoreDimensi = 68; statusNote = "Terjadi Undercut / Lack of Fusion";
        } else {
          scoreDimensi = 40; statusNote = "Belum Ada Pengelasan";
        }

        detailTable = `
          <tr><td>Pengelasan SMAW</td><td>${amp} Ampere</td><td>Manik ${buildup.toFixed(1)} mm</td><td><span style="color:var(--brand-green); font-weight:700;">${statusNote}</span></td></tr>
        `;
      }

      const totalScore = Math.round((scoreK3 * 0.3) + (scoreDimensi * 0.7) * 10);

      stepContent.innerHTML = `
        <div class="step-card">
          <h3>Langkah 5: Inspeksi Mutu & Laporan Digital</h3>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 20px;">
            <div class="score-box" style="background: var(--brand-green-bg); border-color:#bbf7d0;">
              <strong style="color: var(--brand-green);">AKURASI HASIL</strong>
              <div class="val">${scoreDimensi}%</div>
            </div>
            <div class="score-box" style="background: var(--brand-green-bg); border-color:#bbf7d0;">
              <strong style="color: var(--brand-green);">KEPATUHAN K3LH</strong>
              <div class="val">${scoreK3}%</div>
            </div>
            <div class="score-box" style="background: var(--brand-amber-bg); border-color:#fde68a;">
              <strong style="color: var(--brand-amber);">SKOR TOTAL</strong>
              <div class="val">${totalScore} / 1000</div>
            </div>
          </div>

          <h4>Rincian Evaluasi Hasil Operasi Simulasi:</h4>
          <table class="data-table">
            <tr><th>Mode Operasi</th><th>Parameter Utama</th><th>Hasil Fisik</th><th>Status Inspeksi Mutu</th></tr>
            ${detailTable}
          </table>
          <br>
          <button class="btn btn-primary" onclick="alert('Laporan Digital Berhasil Disimpan!')">📥 Unduh Laporan PDF</button>
          <button class="btn btn-secondary" onclick="jumpSimStep(1)">🔄 Ulangi Simulasi</button>
        </div>
      `;
      break;
  }
}
