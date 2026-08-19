# ManuProcess Lab — SMKN 1 UDANAWU

Versi multi-file dari aplikasi pembelajaran interaktif *Teknik Dasar Produksi
Mesin* (Fase E). Awalnya satu file HTML raksasa, sekarang dipecah supaya
lebih mudah dibaca dan dikembangkan di VS Code.

## Struktur folder

```
manuprocess-lab/
├── index.html            # Kerangka halaman + urutan pemuatan script
├── css/
│   └── style.css         # Semua styling (variabel warna, layout, komponen)
└── js/
    ├── state.js           # 1. appState — sumber kebenaran data aplikasi
    ├── theoryData.js       # 2. Konten HTML untuk setiap tab modul teori
    ├── audio.js            # 3. Web Audio API (suara motor, noise, klik)
    ├── canvasEngine.js     # 4. Render canvas & animasi bubut/las/print
    ├── navigation.js       # 5. Navigasi antar layar + render langkah simulasi
    ├── controls.js         # 6. Kontrol daya, mode operasi, slider parameter
    └── main.js             # 7. Bootstrap saat DOMContentLoaded
```

## Kenapa urutan `<script>` di index.html penting

File-file JS ini **bukan** ES module — semuanya berbagi scope global
(`appState`, `animRunning`, `drawEngine()`, dst), persis seperti kode aslinya
yang satu file. Karena itu urutan pemuatan di `index.html` harus tetap:

`state.js → theoryData.js → audio.js → canvasEngine.js → navigation.js → controls.js → main.js`

Kalau urutannya diacak, akan muncul error seperti
`appState is not defined` karena file yang memakai variabel dimuat sebelum
file yang mendefinisikannya.

## Cara menjalankan di VS Code

1. Buka folder `manuprocess-lab/` di VS Code.
2. Cara termudah: install ekstensi **Live Server**, klik kanan pada
   `index.html` → **Open with Live Server**.
3. Alternatif tanpa ekstensi: cukup dobel klik `index.html` untuk membukanya
   langsung di browser (semua script pakai path relatif biasa, jadi aman
   dibuka lewat `file://`).

## Kalau mau menambah modul teori baru

Cukup tambahkan entri baru di objek `theoryData` (`js/theoryData.js`) dan
tombol tab baru di `index.html` bagian `.theory-menu` — tidak perlu
menyentuh file lain.

## Kalau mau menambah mode simulasi baru (misal Frais/Milling)

1. Tambahkan opsi baru di `<select id="selectMode">` (index.html).
2. Tambahkan cabang logika di `changeOperationMode()` (`js/controls.js`).
3. Tambahkan cabang render di `drawEngine()` (`js/canvasEngine.js`).
4. Tambahkan cabang skor di `renderSimStep()` step 5 (`js/navigation.js`).
