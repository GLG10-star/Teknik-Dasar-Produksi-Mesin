// ==========================================
// 1. STATE MANAGEMENT
// ==========================================
const appState = {
  currentView: 'home',
  theoryTab: 'studi-kasus',
  simStep: 1,
  data: {
    processType: 'cutting',
    apdSelected: true,
    zeroCheck: true,
    rpm: 800,
    feed: 0,
    weldingCurrent: 80,
    printTemp: 210,
    chipCount: 0,
    mode: 'lathe',
    latheCutMax: 0,
    weldBuildup: 0,
    printHeight: 0,
    weldLastAmp: 80,
    weldQualityLabel: 'Belum ada proses',
    printQualityLabel: 'Belum ada proses'
  }
};
