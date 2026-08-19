// Data Teori Pembelajaran 5 Langkah
const theoryData = {
  1: {
    title: "Langkah 1: Kenali Proses & K3",
    desc: "Membedakan proses cutting (penyayatan/pemotongan) dan non-cutting. Analisis potensi bahaya kerja di bengkel mekanik.",
    details: [
      "Gunakan Alat Pelindung Diri (APD) lengkap: Kacamata safety, kemeja kerja safety, dan sepatu safety.",
      "Identifikasi bahaya serpihan tatal (chip) panas serta sengatan listrik pada mesin las.",
      "Pastikan area kerja bersih dari ceceran oli."
    ]
  },
  2: {
    title: "Langkah 2: Pilih Alat & Parameter",
    desc: "Menentukan jenis perkakas potong, kecepatan putar spindel (RPM), dan parameter pemakanan yang sesuai material.",
    details: [
      "Pemilihan pahat HSS atau Carbide berdasarkan kekerasan benda kerja.",
      "Perhitungan kecepatan potong (Cutting Speed) untuk menghindari keausan dini pada alat.",
      "Menyiapkan alat ukur presisi seperti jangka sorong (vernier caliper)."
    ]
  },
  3: {
    title: "Langkah 3: Ukur & Siapkan Benda Kerja",
    desc: "Menentukan titik datum, pengukuran dimensi awal, pemberian allowance (kelonggaran finishing), dan sistem penjepitan.",
    details: [
      "Penjepitan benda kerja pada ragum harus kuat dan rata menggunakan dial indicator.",
      "Menandai garis goresan (marking) acuan awal pemesinan.",
      "Memeriksa kesikuan sudut benda kerja."
    ]
  },
  4: {
    title: "Langkah 4: Proses Pemesinan & Pengelasan",
    desc: "Eksekusi pemotongan, pembubutan/frais, serta penyambungan komponen menggunakan las listrik/SMAW.",
    details: [
      "Lakukan proses roughing (pemakanan kasar) sebelum finishing.",
      "Atur kuat arus (amperase) las yang tepat agar tidak terjadi retak pada sambungan bracket.",
      "Amati hasil tatal dan percikan api secara berkala."
    ]
  },
  5: {
    title: "Langkah 5: Inspeksi & Laporan",
    desc: "Pengukuran akhir produk jadi, pencatatan toleransi dimensi, serta evaluasi mutu hasil las.",
    details: [
      "Bandingkan ukuran produk akhir dengan gambar kerja teknik.",
      "Periksa cacat visual pada las menggunakan metode penetrant test sederhana.",
      "Susun laporan praktikum secara sistematis."
    ]
  }
};

let currentTheoryStep = 1;
let currentSimStep = 1;

// Fungsi Ganti Layar SPA Utama
function switchScreen(screenId, btnElement) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  if(btnElement) btnElement.classList.add('active');

  if(screenId === 'theoryScreen') showTheory(1, document.querySelector('.theory-menu button'));
  if(screenId === 'simScreen') loadSimStep(1);
}

// Fungsi Tampil Teori
function showTheory(stepId, btnEl) {
  currentTheoryStep = stepId;
  document.querySelectorAll('.theory-menu button').forEach(b => b.classList.remove('active'));
  if(btnEl) btnEl.classList.add('active');

  const data = theoryData[stepId];
  let html = `<h3>${data.title}</h3><p><strong>Deskripsi:</strong> ${data.desc}</p><ul>`;
  data.details.forEach(item => html += `<li>${item}</li>`);
  html += `</ul><div class="callout-amber">Catatan: Pastikan memahami prosedur keselamatan sebelum melanjutkan ke Lab Simulasi.</div>`;
  
  document.getElementById('theoryContentBox').innerHTML = html;
}

// Fungsi Navigasi Lab Simulasi 5 Langkah
function goToStep(step) {
  currentSimStep = step;
  loadSimStep(step);
}

function nextStep() {
  if(currentSimStep < 5) {
    currentSimStep++;
    loadSimStep(currentSimStep);
  } else {
    alert("Selamat! Anda telah menyelesaikan seluruh rangkaian simulasi ManuProcess Lab.");
    switchScreen('homeScreen', document.querySelectorAll('.mode-btn')[0]);
  }
}

function loadSimStep(step) {
  // Update Node Progres Aktif
  document.querySelectorAll('.step-node').forEach((node, idx) => {
    node.classList.remove('active', 'completed');
    if(idx + 1 < step) node.classList.add('completed');
    if(idx + 1 === step) node.classList.add('active');
  });

  const detailBox = document.getElementById('stepDetailBox');
  const panelBox = document.getElementById('panelControls');

  if(step === 1) {
    detailBox.innerHTML = `
      <h3>Langkah 1: Verifikasi Prosedur & K3</h3>
      <p>Pilih alat pelindung diri (APD) yang wajib dikenakan sebelum mengoperasikan mesin perkakas di lab mekatronika.</p>
      <div class="code-block">STATUS K3: AMAN / MENUNGGU VERIFIKASI</div>
    `;
    panelBox.innerHTML = `
      <div class="ctrl-group">
        <label><input type="checkbox" checked> Kacamata Safety</label>
        <label><input type="checkbox" checked> Sepatu Kerja Safety</label>
        <label><input type="checkbox"> Sarung Tangan Kain (Berbahaya di mesin putar!)</label>
      </div>
    `;
  } else if(step === 2) {
    detailBox.innerHTML = `
      <h3>Langkah 2: Pengaturan Parameter Mesin</h3>
      <p>Atur kecepatan spindel (RPM) dan laju pemakanan (feed rate) untuk mencegah pahat patah.</p>
    `;
    panelBox.innerHTML = `
      <div class="ctrl-group">
        <label>Kecepatan Spindel (RPM): <span id="rpmVal">1200</span></label>
        <input type="range" min="300" max="3000" value="1200" oninput="document.getElementById('rpmVal').innerText=this.value">
      </div>
      <div class="ctrl-group">
        <label>Pilih Jenis Pahat:</label>
        <select><option>Pahat Carbide Standar</option><option>Pahat HSS</option></select>
      </div>
    `;
  } else if(step === 3) {
    detailBox.innerHTML = `
      <h3>Langkah 3: Pengukuran & Penjepitan Benda</h3>
      <p>Periksa dimensi awal material aluminium bracket menggunakan alat ukur presisi.</p>
    `;
    panelBox.innerHTML = `
      <div class="digital-readout">
        <span class="lbl">Dimensi Terukur:</span>
        <div class="num">50.04 mm</div>
      </div>
      <button class="btn btn-secondary" onclick="alert('Benda berhasil dijepit dengan toleransi rata!')">Verifikasi Penjepitan Ragum</button>
    `;
  } else if(step === 4) {
    detailBox.innerHTML = `
      <h3>Langkah 4: Eksekusi Pemesinan & Pengelasan</h3>
      <p>Lakukan proses frais kontur bracket dan penyambungan las titik akhir.</p>
    `;
    panelBox.innerHTML = `
      <button class="btn btn-warning" onclick="alert('Proses pemesinan dijalankan. Tatal tersapu cairan coolant.')">Mulai Simulasi Pemakanan</button>
      <button class="btn btn-primary" style="margin-top:8px;" onclick="alert('Pengelasan SMAW selesai dilakukan pada sambungan siku.')">Eksekusi Pengelasan Las</button>
    `;
  } else if(step === 5) {
    detailBox.innerHTML = `
      <h3>Langkah 5: Inspeksi Mutu & Laporan</h3>
      <p>Evaluasi hasil akhir produk bracket apakah sudah sesuai standar industri atau mengalami kegagalan.</p>
    `;
    panelBox.innerHTML = `
      <div class="score-box">
        <span class="lbl">Skor Akurasi Produk:</span>
        <div class="val" style="color:var(--brand-green);">94.5% (Lolos Mutu)</div>
      </div>
    `;
  }
}