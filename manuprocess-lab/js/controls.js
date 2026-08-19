// ==========================================
// 6. KONTROL DAYA, MODE OPERASI & SLIDER PARAMETER
// ==========================================
// === INISIALISASI STATE BEBAS BUG ===
window.appState = window.appState || { data: {} };
if (!window.appState.data) window.appState.data = {};

// Label yang berubah sesuai mode operasi bengkel
const MODE_LABELS = {
  lathe:   { hud: 'PEMBUBUTAN',       param: 'RPM:',        metric: 'GERAM:',        feed: 'Posisi Pahat (dari ujung kanan)' },
  weld:    { hud: 'PENGELASAN SMAW',  param: 'ARUS (A):',   metric: 'PERCIKAN:',     feed: 'Posisi Elektroda (kiri → kanan)' },
  print3d: { hud: '3D PRINTING FDM',  param: 'SUHU (°C):',  metric: 'TETESAN:',      feed: 'Posisi Nozzle (kiri → kanan)' }
};

// === FUNGSI DAYA UTAMA MESIN / INVERTER ===
function togglePower() {
  playClickSound();

  if (animRunning) {
    // Matikan mesin (fungsi ini sudah menangani animRunning=false,
    // reset tombol, dan fade-out audio — lihat js/audio.js)
    stopEngineAudio();
    return;
  }

  // Nyalakan mesin. initAudio() WAJIB dipanggil di dalam event klik
  // (user gesture) karena kebijakan autoplay browser modern.
  initAudio();
  animRunning = true;

  const btn = document.getElementById('btnTogglePower');
  if (btn) {
    btn.innerText = '⏹️ Matikan Mesin';
    btn.className = 'btn btn-danger';
  }
}

// === FUNGSI GANTI MODE OPERASI BENGKEL (Bubut / Las / 3D Print) ===
function changeOperationMode(mode) {
  playClickSound();

  // Hentikan mesin & bersihkan visual sebelumnya supaya tidak ada
  // sisa hasil proses mode lama yang "nyangkut" di mode baru.
  stopEngineAudio();
  resetEngineVisual();

  appState.data.mode = mode;
  const labels = MODE_LABELS[mode] || MODE_LABELS.lathe;

  const hudMode = document.getElementById('hudMode');
  const paramLabel = document.getElementById('hudParamLabel');
  const metricLabel = document.getElementById('hudMetricLabel');
  const lblFeed = document.getElementById('lblFeed');

  const grpRpm = document.getElementById('ctrlGroupRpm');
  const grpAmp = document.getElementById('ctrlGroupAmp');
  const grpTemp = document.getElementById('ctrlGroupTemp');

  if (hudMode) hudMode.innerText = labels.hud;
  if (paramLabel) paramLabel.innerText = labels.param;
  if (metricLabel) metricLabel.innerText = labels.metric;
  if (lblFeed) {
    lblFeed.innerHTML = `${labels.feed}: <span id="valFeed">${appState.data.feed}</span> mm`;
  }

  // Tampilkan hanya slider parameter yang relevan dengan mode terpilih
  if (grpRpm) grpRpm.style.display = (mode === 'lathe') ? '' : 'none';
  if (grpAmp) grpAmp.style.display = (mode === 'weld') ? '' : 'none';
  if (grpTemp) grpTemp.style.display = (mode === 'print3d') ? '' : 'none';

  updateControls();
}

// === FUNGSI SINKRON SEMUA SLIDER PARAMETER (RPM/Arus/Suhu/Feed) ===
function updateControls() {
  const mode = appState.data.mode;

  const sliderRpm = document.getElementById('sliderRpm');
  const sliderAmp = document.getElementById('sliderAmp');
  const sliderTemp = document.getElementById('sliderTemp');
  const sliderFeed = document.getElementById('sliderFeed');

  const valRpm = document.getElementById('valRpm');
  const valAmp = document.getElementById('valAmp');
  const valTemp = document.getElementById('valTemp');
  const valFeed = document.getElementById('valFeed');

  if (mode === 'lathe' && sliderRpm) {
    appState.data.rpm = parseInt(sliderRpm.value, 10);
    if (valRpm) valRpm.innerText = appState.data.rpm;
  } else if (mode === 'weld' && sliderAmp) {
    appState.data.weldingCurrent = parseInt(sliderAmp.value, 10);
    if (valAmp) valAmp.innerText = appState.data.weldingCurrent;
  } else if (mode === 'print3d' && sliderTemp) {
    appState.data.printTemp = parseInt(sliderTemp.value, 10);
    if (valTemp) valTemp.innerText = appState.data.printTemp;
  }

  if (sliderFeed) {
    appState.data.feed = parseInt(sliderFeed.value, 10);
    if (valFeed) valFeed.innerText = appState.data.feed;
  }
}
