// ==========================================
// 4. ANIMATION CANVAS & ENGINE
// ==========================================
let animRunning = false;
let rotationAngle = 0;
const sparks = [];

function resetEngineVisual() {
  playClickSound();
  appState.data.latheCutMax = 0;
  appState.data.weldBuildup = 0;
  appState.data.printHeight = 0;
  appState.data.chipCount = 0;
  appState.data.weldQualityLabel = 'Belum ada proses';
  appState.data.printQualityLabel = 'Belum ada proses';
  sparks.length = 0;
  const chipsEl = document.getElementById('hudChips');
  if (chipsEl) chipsEl.innerText = '0';
}

function drawMetalGradient(ctx, x, y, w, h, light, dark) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, light);
  g.addColorStop(0.5, dark);
  g.addColorStop(1, light);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function drawEngine() {
  const canvas = document.getElementById('machiningCanvas');
  if(!canvas) { requestAnimationFrame(drawEngine); return; }
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  // === PERUBAHAN UTAMA ===
  // Hapus background solid (fillRect) dan ganti dengan clearRect.
  // Ini membuat area kanvas transparan tiap frame sehingga 
  // visual gambar mesin dari file CSS di belakangnya bisa terlihat.
  ctx.clearRect(0, 0, W, H);

  // Grid HUD (dibuat tipis dan agak transparan agar menyatu dengan visual mesin)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 40) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
  }

  // Base lantai untuk tumpuan animasi (dibuat agak transparan dengan rgba)
  drawMetalGradient(ctx, 0, H - 26, W, 26, 'rgba(85, 98, 116, 0.7)', 'rgba(42, 52, 68, 0.7)');

  const isLathe = appState.data.mode === 'lathe';
  const isPrint = appState.data.mode === 'print3d';
  let isProcessing = false;

  if (isLathe) {
    drawMetalGradient(ctx, 10, 90, 100, 170, '#8291a3', '#3f4b5c');
    ctx.strokeStyle = '#22303f'; ctx.lineWidth = 2; ctx.strokeRect(10, 90, 100, 170);

    ctx.fillStyle = '#b6c2d1';
    ctx.beginPath(); ctx.arc(105, 175, 42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7c8ba0';
    ctx.beginPath(); ctx.arc(105, 175, 42, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = '#3f4b5c'; ctx.stroke();

    const jawOffset = animRunning ? Math.sin(rotationAngle) * 6 : 0;
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(95, 140 + jawOffset, 18, 26);
    ctx.fillRect(95, 210 - jawOffset, 18, 26);

    const cutMax = appState.data.latheCutMax;
    const cutStartX = 410 - cutMax;

    drawMetalGradient(ctx, 110, 150, Math.max(0, cutStartX - 110), 50, '#e2e8f0', '#94a3b8');
    ctx.strokeStyle = 'rgba(71,85,105,0.55)'; ctx.lineWidth = 2;
    for (let i = 116; i < cutStartX; i += 18) {
      ctx.beginPath(); ctx.moveTo(i, 150); ctx.lineTo(i, 200); ctx.stroke();
    }

    if (cutMax > 0) {
      drawMetalGradient(ctx, cutStartX, 158, 410 - cutStartX, 34, '#f8fafc', '#c3ccd6');
      ctx.strokeStyle = 'rgba(148,163,184,0.5)'; ctx.lineWidth = 1;
      for (let i = cutStartX; i < 410; i += 6) {
        ctx.beginPath(); ctx.moveTo(i, 158); ctx.lineTo(i, 192); ctx.stroke();
      }
    }
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5;
    ctx.strokeRect(110, 150, 300, 50);

    const toolPosX = 410 - appState.data.feed;
    ctx.fillStyle = '#64748b';
    ctx.fillRect(toolPosX + 10, 235, 40, 30);
    drawMetalGradient(ctx, toolPosX, 195, 90, 40, '#f0b354', '#c2760a');
    ctx.strokeStyle = '#7a4a08'; ctx.lineWidth = 1.5; ctx.strokeRect(toolPosX, 195, 90, 40);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(toolPosX, 195);
    ctx.lineTo(toolPosX - 16, 178);
    ctx.lineTo(toolPosX, 178);
    ctx.fill();

    isProcessing = animRunning && (toolPosX - 16 <= 410) && (toolPosX - 16 >= 110);
    if (isProcessing) {
      appState.data.latheCutMax = Math.max(appState.data.latheCutMax, appState.data.feed);
      for (let i = 0; i < 3; i++) {
        sparks.push({
          x: toolPosX - 16, y: 178,
          vx: (Math.random() - 0.5) * 4 - 2, vy: -Math.random() * 5 - 1,
          color: '#fbbf24', life: 1.0
        });
      }
      appState.data.chipCount++;
      const chipsEl = document.getElementById('hudChips');
      if (chipsEl) chipsEl.innerText = appState.data.chipCount;
    }

    const dReduced = (cutMax / 150 * 4).toFixed(2);
    setQualityBadge(cutMax === 0
      ? '⏸ Belum ada penyayatan'
      : `✅ Diameter tersayat ≈ ${dReduced} mm sepanjang lintasan`, '#5eead4');

  } else if (appState.data.mode === 'weld') {
    // === MODE PENGELASAN SMAW ===
    drawMetalGradient(ctx, 60, 230, 480, 20, '#4b5768', '#26303d');

    const elecX = 90 + appState.data.feed * 2.6; // 90 .. 480
    ctx.fillStyle = '#7c8ba0';
    ctx.fillRect(elecX - 6, 40, 12, 85);
    ctx.fillStyle = '#334155';
    ctx.fillRect(elecX - 9, 40, 18, 14);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(elecX - 2, 125, 4, 65);

    isProcessing = animRunning && (elecX >= 250 && elecX <= 320);

    const amp = appState.data.weldingCurrent;
    let quality = 'good', qColor = '#5eead4', qLabel = '✅ Manik las rapi & merata';
    if (amp < 90) { quality = 'weak'; qColor = '#fbbf24'; qLabel = '⚠️ Arus rendah — risiko lack of fusion'; }
    else if (amp > 135) { quality = 'excess'; qColor = '#f87171'; qLabel = '⚠️ Arus tinggi — risiko undercut & spatter'; }

    if (isProcessing) {
      appState.data.weldBuildup = Math.min(26, appState.data.weldBuildup + 0.35);
      appState.data.weldLastAmp = amp;
      appState.data.weldQualityLabel = qLabel;

      const glow = ctx.createRadialGradient(elecX, 195, 2, elecX, 195, 26);
      glow.addColorStop(0, 'rgba(255,255,255,0.95)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(elecX, 195, 26, 0, Math.PI * 2); ctx.fill();

      const sparkCount = quality === 'excess' ? 8 : 4;
      for (let i = 0; i < sparkCount; i++) {
        sparks.push({
          x: elecX, y: 195,
          vx: (Math.random() - 0.5) * (quality === 'excess' ? 12 : 7),
          vy: -Math.random() * 7,
          color: quality === 'excess' ? '#fca5a5' : '#7dd3fc', life: 1.0
        });
      }
      appState.data.chipCount += sparkCount;
      const chipsEl = document.getElementById('hudChips');
      if (chipsEl) chipsEl.innerText = appState.data.chipCount;
    }

    const buildup = appState.data.weldBuildup;
    if (buildup > 0) {
      const bw = quality === 'excess' ? 38 : (quality === 'weak' ? 22 : 30);
      const beadGrad = ctx.createLinearGradient(280, 230 - buildup, 280, 230);
      if (quality === 'excess') { beadGrad.addColorStop(0, '#fecaca'); beadGrad.addColorStop(1, '#dc2626'); }
      else if (quality === 'weak') { beadGrad.addColorStop(0, '#e2e8f0'); beadGrad.addColorStop(1, '#94a3b8'); }
      else { beadGrad.addColorStop(0, '#fed7aa'); beadGrad.addColorStop(1, '#d97706'); }

      ctx.fillStyle = beadGrad;
      ctx.beginPath();
      ctx.fillRect(280 - bw/2, 230 - buildup, bw, buildup);

      ctx.beginPath();
      ctx.ellipse(280, 230 - buildup, bw / 2, Math.min(buildup / 2, 6), 0, Math.PI, 0, true);
      ctx.fill();
    }

    drawMetalGradient(ctx, 80, 195, 185, 35, '#a9b4c2', '#5c6a7c');
    drawMetalGradient(ctx, 295, 195, 185, 35, '#a9b4c2', '#5c6a7c');
    ctx.strokeStyle = '#33404f'; ctx.lineWidth = 1.5;
    ctx.strokeRect(80, 195, 185, 35); ctx.strokeRect(295, 195, 185, 35);

    setQualityBadge(appState.data.weldQualityLabel, qColor);

  } else {
    // === MODE 3D PRINTING FDM (NON-CUTTING) ===
    drawMetalGradient(ctx, 60, 234, 480, 14, '#3a4452', '#1b232e');
    ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1;
    for (let gx = 66; gx < 534; gx += 20) {
      ctx.beginPath(); ctx.moveTo(gx, 234); ctx.lineTo(gx, 248); ctx.stroke();
    }

    const nozzleX = 90 + appState.data.feed * 2.6; // 90 .. 480
    const temp = appState.data.printTemp;

    let quality = 'good', qColor = '#5eead4', qLabel = '✅ Suhu ideal — layer additive menyatu sempurna';
    if (temp < 190) { quality = 'weak'; qColor = '#7dd3fc'; qLabel = '⚠️ Suhu terlalu rendah — layer tidak menempel (warping)'; }
    else if (temp > 235) { quality = 'excess'; qColor = '#f87171'; qLabel = '⚠️ Suhu terlalu tinggi — meleleh berlebih (stringing/sagging)'; }

    const heaterColor = quality === 'weak' ? '#38bdf8' : (quality === 'excess' ? '#f87171' : '#fb923c');

    ctx.fillStyle = '#7c8ba0';
    ctx.fillRect(nozzleX - 7, 40, 14, 68);
    ctx.fillStyle = '#334155';
    ctx.fillRect(nozzleX - 11, 40, 22, 14);
    ctx.fillStyle = heaterColor;
    ctx.fillRect(nozzleX - 6, 104, 12, 18);
    ctx.beginPath();
    ctx.moveTo(nozzleX - 6, 122);
    ctx.lineTo(nozzleX + 6, 122);
    ctx.lineTo(nozzleX, 136);
    ctx.fill();

    isProcessing = animRunning && (nozzleX >= 250 && nozzleX <= 320);

    if (isProcessing) {
      appState.data.printHeight = Math.min(26, appState.data.printHeight + 0.3);
      appState.data.printQualityLabel = qLabel;
      appState.data.chipCount++;
      const chipsEl = document.getElementById('hudChips');
      if (chipsEl) chipsEl.innerText = appState.data.chipCount;

      ctx.strokeStyle = heaterColor; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(nozzleX, 136);
      ctx.lineTo(nozzleX, 234 - appState.data.printHeight);
      ctx.stroke();

      const dropCount = quality === 'excess' ? 3 : 1;
      for (let i = 0; i < dropCount; i++) {
        sparks.push({
          x: nozzleX + (Math.random() - 0.5) * 6, y: 136,
          vx: (Math.random() - 0.5) * 1.2, vy: Math.random() * 2 + 1,
          color: heaterColor, life: 1.0
        });
      }
    }

    const height = appState.data.printHeight;
    if (height > 0) {
      const bw = quality === 'excess' ? 36 : (quality === 'weak' ? 20 : 28);
      const fillColor = quality === 'excess' ? '#fca5a5' : (quality === 'weak' ? '#bae6fd' : '#fdba74');
      ctx.fillStyle = fillColor;
      ctx.fillRect(280 - bw / 2, 234 - height, bw, height);

      ctx.strokeStyle = 'rgba(15,23,42,0.35)'; ctx.lineWidth = 1;
      for (let ly = 234 - height; ly < 234; ly += 4) {
        ctx.beginPath(); ctx.moveTo(280 - bw / 2, ly); ctx.lineTo(280 + bw / 2, ly); ctx.stroke();
      }
    }

    setQualityBadge(appState.data.printQualityLabel, qColor);
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 3, 3);
    ctx.globalAlpha = 1;
    p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.life -= 0.05;
    if (p.life <= 0) sparks.splice(i, 1);
  }

  const currentVal = isLathe ? appState.data.rpm : (isPrint ? appState.data.printTemp : appState.data.weldingCurrent);
  
  // Memastikan updateAudio didefinisikan di audio.js
  if (typeof updateAudio === "function") {
      updateAudio(animRunning, isProcessing, currentVal);
  }

  if (animRunning && isLathe) {
    rotationAngle += (appState.data.rpm / 2000) * 0.5;
  }

  const hudStatus = document.getElementById('hudStatus');
  const hudRpm = document.getElementById('hudRpm');
  if(hudStatus) {
    hudStatus.innerText = animRunning ? (isProcessing ? "PROSES AKTIF..." : "RUNNING") : "STOPPED";
    hudStatus.style.color = animRunning ? (isProcessing ? "#f87171" : "#4ade80") : "#fbbf24";
  }
  if(hudRpm) {
    hudRpm.innerText = animRunning ? currentVal : 0;
  }

  requestAnimationFrame(drawEngine);
}

function setQualityBadge(text, color) {
  const el = document.getElementById('hudQuality');
  if (!el) return;
  el.innerText = text;
  el.style.color = color;
  el.style.borderColor = color;
}