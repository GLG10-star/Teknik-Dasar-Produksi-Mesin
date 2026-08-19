// ==========================================
// 3. WEB AUDIO API & ENGINE AUDIO CONTROL
// ==========================================
let audioCtx = null;
let motorOsc = null;
let motorGain = null;
let cuttingNoise = null;
let noiseGain = null;
let isAudioMuted = false;

function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();

    motorOsc = audioCtx.createOscillator();
    motorGain = audioCtx.createGain();
    motorOsc.type = 'sawtooth';
    motorOsc.frequency.setValueAtTime(40, audioCtx.currentTime);
    motorGain.gain.setValueAtTime(0, audioCtx.currentTime);
    motorOsc.connect(motorGain);
    motorGain.connect(audioCtx.destination);
    motorOsc.start();

    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    cuttingNoise = audioCtx.createBufferSource();
    cuttingNoise.buffer = noiseBuffer;
    cuttingNoise.loop = true;

    noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0, audioCtx.currentTime);

    cuttingNoise.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    cuttingNoise.start();
  } else if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function stopEngineAudio() {
  if (animRunning) {
    animRunning = false;
    const btn = document.getElementById('btnTogglePower');
    if (btn) {
      btn.innerText = "⚡ Nyalakan Mesin";
      btn.className = "btn btn-primary";
    }
  }
  if (motorGain && noiseGain && audioCtx) {
    motorGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
    noiseGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
  }
}

function playClickSound() {
  if (isAudioMuted || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  } catch(e){}
}

function playWarningSound() {
  if (isAudioMuted || !audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    // Menggunakan gelombang sine untuk suara peringatan (beep)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) {
    console.error(e);
  }
}

function updateAudio(isRunning, isProcessing, val) {
  if (!audioCtx || isAudioMuted) return;

  if (isRunning) {
    let freq = 40;
    if (appState.data.mode === 'lathe') freq = 30 + (val / 2000) * 80;
    else if (appState.data.mode === 'weld') freq = 100 + (val / 160) * 50;
    else if (appState.data.mode === 'print3d') freq = 60 + (val / 260) * 40;

    motorOsc.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.1);
    motorGain.gain.setTargetAtTime(0.12, audioCtx.currentTime, 0.1);
  } else {
    motorGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.1);
  }

  if (isRunning && isProcessing) {
    noiseGain.gain.setTargetAtTime(0.18, audioCtx.currentTime, 0.05);
  } else {
    noiseGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
  }
}

function toggleMute() {
  playClickSound();
  isAudioMuted = !isAudioMuted;
  const btn = document.getElementById('btnMute');
  if (btn) btn.innerText = isAudioMuted ? "🔇 Suara: BISU" : "🔊 Suara: AKTIF";
  if(isAudioMuted && motorGain && audioCtx) {
    motorGain.gain.setValueAtTime(0, audioCtx.currentTime);
    noiseGain.gain.setValueAtTime(0, audioCtx.currentTime);
  }
}