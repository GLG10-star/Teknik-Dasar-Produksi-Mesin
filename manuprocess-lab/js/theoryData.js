// ==========================================
// 2. MODUL TEORI
// ==========================================
const theoryData = {
  'studi-kasus': `
    <h3>⚠️ Studi Kasus: Kegagalan Produksi Bracket Penyangga</h3>
    <p><strong>Masalah Industri:</strong> Sebuah bracket penyangga berbahan baja karbon rendah dikembalikan oleh unit perakitan karena lubangnya bergeser sebesar 2 mm, permukaannya kasar, dan sambungan las retak saat diuji beban.</p>
    <div class="callout-amber">
      <strong>Pertanyaan Analisis:</strong> Bagian mana dari rute proses yang keliru? Apakah karena penentuan datum yang tidak konsisten, kesalahan kalibrasi alat ukur, parameter mesin yang terlalu ekstrem, atau arus pengelasan yang tidak tepat?
    </div>
    <button class="btn btn-primary" onclick="switchMainView('sim')">🚀 Uji & Solusikan di Lab Maya</button>
  `,
  'panduan-k3': `
    <h3>🛡️ Panduan K3LH & Standar APD Industri (SMKN 1 UDANAWU)</h3>
    <p>Keselamatan kerja manufaktur bersifat mutlak sebelum menjalankan pemesinan atau pengelasan di lingkungan bengkel:</p>
    <ul>
      <li><strong>Pemesinan Potong (Bubut/Frais/Bor):</strong> Wajib menggunakan Kacamata Safety, Sepatu Safety, dan Wearpack. Dilarang menggunakan sarung tangan kain saat mengoperasikan spindel berputar!</li>
      <li><strong>Pengelasan (SMAW):</strong> Wajib menggunakan Helm/Topeng Las, Apron Kulit, Sarung Tangan Las (Leather Gloves), dan Masker Fume.</li>
      <li><strong>3D Printing FDM:</strong> Wajib ventilasi yang cukup untuk menghindari asap pembakaran filamen PLA/ABS dan jangan menyentuh *nozzle* panas (200°C+).</li>
    </ul>
  `,
  'cutting': `
    <h3>✂️ Teknologi Cutting vs Non-Cutting</h3>
    <table class="data-table">
      <tr><th>Kategori</th><th>Teknologi Utama</th><th>Aplikasi & Karakteristik</th></tr>
      <tr><td><strong>Cutting</strong></td><td>Bubut, Frais, Bor, Gerinda, CNC, Laser</td><td>Penyayatan tatal/geram untuk kepresisian dimensi dan toleransi tinggi.</td></tr>
      <tr><td><strong>Non-Cutting (Additive)</strong></td><td>Pengecoran (Casting), Moulding, Forging, 3D Print FDM</td><td>Pembentukan bertahap/penumpukan material tanpa menyayat atau membuang geram.</td></tr>
    </table>
  `,
  'alat-ukur': `
    <h3>📏 Alat Ukur Presisi & Prosedur Pemeriksaan Nol</h3>
    <p>Sebelum pengukuran, lakukan <strong>Zero-Check (Pemeriksaan Posisi Nol)</strong> untuk menjamin ketertelusuran hasil ukur.</p>
    <ul>
      <li><strong>Vernier Caliper (Jangka Sorong):</strong> Ketelitian 0,02 mm / 0,05 mm. Gunakan untuk dimensi luar, dalam, dan kedalaman.</li>
      <li><strong>Outside Micrometer:</strong> Ketelitian 0,01 mm. Digunakan untuk batas toleransi presisi tinggi.</li>
    </ul>
  `,
  'perkakas': `
    <h3>🔨 Perkakas Tangan & Perkakas Bertenaga</h3>
    <ul>
      <li><strong>Perkakas Tangan:</strong> Kikir (pengrataan), Gergaji tangan, Pahat tangan, Palu lunak/besi.</li>
      <li><strong>Perkakas Bertenaga:</strong> Bor tangan listrik, Gerinda tangan dengan *guard* keselamatan.</li>
    </ul>
  `,
  'pemesinan': `
    <h3>⚙️ Parameter Pemesinan & Pengelasan SMAW</h3>
    <p><strong>Rumus Kecepatan Putaran Spindel Bubut (n):</strong></p>
    <div class="code-block">n = (Vc × 1000) / (π × d)   [RPM]</div>
    <p style="margin-top:14px;"><strong>Pengelasan SMAW:</strong> Pemilihan arus menentukan penetrasi. Arus terlalu rendah memicu retak/lack of fusion, sedangkan arus terlalu tinggi mengakibatkan *undercut*. </p>
  `
};
