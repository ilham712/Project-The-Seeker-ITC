// ==========================================
// AMBIL ELEMEN DOM
// ==========================================
const form = document.getElementById('form-input');
const btnReset = document.getElementById('btn-reset');
const resultArea = document.getElementById('result-area');
const resultContent = document.getElementById('result-content');

// ==========================================
// LOGIKA HITUNG & TAMPILKAN HASIL
// ==========================================
form.addEventListener('submit', function(e) {
  e.preventDefault(); // untuk mencegah halaman reload saat user klik submit

  // Ambil nilai dari input
  const jarak = parseFloat(document.getElementById('jarak').value) || 0;
  const kendaraan = document.querySelector('input[name="kendaraan"]:checked').value;
  const durasiAC = parseFloat(document.getElementById('durasi_ac').value) || 0;
  const durasiLaptop = parseFloat(document.getElementById('durasi_laptop').value) || 0;

  // Validasi sederhana (jika user memasukkan angka negatif manual)
  if (jarak < 0 || durasiAC < 0 || durasiLaptop < 0) {
    alert('⚠️ Nilai tidak boleh negatif!');
    return;
  }

  // Core Calculation
  const koefisien = { motor: 0.1, mobil: 0.2 };
  const emisiKendaraan = jarak * koefisien[kendaraan];
  const emisiAC = durasiAC * 0.5;
  const emisiLaptop = durasiLaptop * 0.05;
  const total = emisiKendaraan + emisiAC + emisiLaptop;

  // Penentuan Kategori
  let kategori, emoji, warna;
  if (total <= 2) {
    kategori = 'Rendah'; emoji = '✅'; warna = '#28a745';
  } else if (total <= 5) {
    kategori = 'Sedang'; emoji = '⚠️'; warna = '#ffc107';
  } else {
    kategori = 'Tinggi'; emoji = '🔴'; warna = '#dc3545';
  }

  // Tampilkan hasil ke HTML
  resultContent.innerHTML = `
    <div style="text-align:center; margin-bottom:1rem;">
      <span style="font-size:2rem;">${emoji}</span>
      <h2 style="color:${warna}; margin:0.5rem 0;">${total.toFixed(2)} kg CO₂</h2>
      <p style="color:#666; margin:0;">per hari</p>
      <p style="font-weight:600; margin-top:0.5rem;">Kategori: <span style="color:${warna}">${kategori}</span></p>
    </div>
    <hr style="margin:1rem 0; border:none; border-top:1px solid #ddd;">
    <p style="font-weight:600; margin-bottom:0.5rem;">📊 Breakdown:</p>
    <ul style="list-style:none; padding-left:0;">
      <li>🚗 Kendaraan: <strong>${emisiKendaraan.toFixed(2)} kg CO₂</strong></li>
      <li>❄️ AC: <strong>${emisiAC.toFixed(2)} kg CO₂</strong></li>
      <li>💻 Laptop: <strong>${emisiLaptop.toFixed(2)} kg CO₂</strong></li>
    </ul>
  `;

  // Munculkan area hasil & scroll halus ke bawah
  resultArea.classList.remove('hidden');
  resultArea.scrollIntoView({ behavior: 'smooth' });
});

// ==========================================
// TOMBOL RESET
// ==========================================
btnReset.addEventListener('click', function() {
  form.reset(); // Kosongkan semua input
  resultArea.classList.add('hidden'); // Sembunyikan hasil
  resultContent.innerHTML = ''; // Bersihkan konten hasil
});

// Untuk mencegah scroll mengubah nilai input, tapi halaman tetap bisa discroll
document.querySelectorAll('input[type="number"]').forEach(input => {
  input.addEventListener('wheel', (e) => {
    e.preventDefault(); // Blokir aksi default browser (ubah nilai)
    window.scrollBy(0, e.deltaY); // Scroll halaman manual sesuai arah trackpad/mouse
  }, { passive: false }); // Wajib passive: false agar preventDefault() bekerja
});

// ==========================================
// A1: Real-time Background Feedback
// ==========================================
function updateBackgroundFeedback() {
  // Ambil nilai input (sama seperti di submit)
  const jarak = parseFloat(document.getElementById('jarak').value) || 0;
  const kendaraan = document.querySelector('input[name="kendaraan"]:checked')?.value || 'motor';
  const durasiAC = parseFloat(document.getElementById('durasi_ac').value) || 0;
  const durasiLaptop = parseFloat(document.getElementById('durasi_laptop').value) || 0;

  // Hitung emisi (rumus sama seperti di main mission)
  const koefisien = { motor: 0.1, mobil: 0.2 };
  const total = (jarak * koefisien[kendaraan]) + (durasiAC * 0.5) + (durasiLaptop * 0.05);

  // Reset semua class emisi dulu
  document.body.classList.remove('emisi-rendah', 'emisi-sedang', 'emisi-tinggi');

  // Update class body
  if (total <= 2) {
    document.body.classList.add('emisi-rendah');
  } else if (total <= 5) {
    document.body.classList.add('emisi-sedang');
  } else {
    document.body.classList.add('emisi-tinggi');
  }
}

// Pasang listener real-time ke semua input
['jarak', 'durasi_ac', 'durasi_laptop'].forEach(id => {
  document.getElementById(id).addEventListener('input', updateBackgroundFeedback);
});
document.querySelectorAll('input[name="kendaraan"]').forEach(radio => {
  radio.addEventListener('change', updateBackgroundFeedback);
});

// ==========================================
// A2: INTERACTIVE TIPS CHECKLIST
// ==========================================

// Ambil referensi elemen
const tipChecks = document.querySelectorAll('.tip-check');
const motivasiEl = document.getElementById('motivasi');

// Pesan motivasi berdasarkan jumlah tips yang dicentang user
const pesanMotivasi = [
  "", // untuk 0 tips
  "💪 Yuk, mulai dari satu aksi kecil dulu!",
  "🌱 Bagus! Langkah kecil lama kelamaan jadi besar untuk bumi.",
  "🌿 Hebat! Kamu sudah mulai peduli lingkungan.",
  "🌳 Mantap! Konsisten ya, bumi butuh lebih banyak orang seperti kamu!",
  "🌍 WOW! Kamu pejuang iklim sejati! Terima kasih yaa! 🎉"
];

// Fungsi update pesan motivasi
function updateMotivasi() {
  const checkeCount = document.querySelectorAll('.tip-check:checked').length;

  // Ambil pesan sesuai jumlah (maksimal index 5)
  const index = Math.min(checkedCount, pesanMotivasi.length - 1);
  motivasiEl.textContent = pesanMotivasi[index];
}

// 4. Pasang listener ke semua checkbox
tipChecks.forEach(checkbox => {
  checkbox.addEventListener('change', function() {
    // Update motivasi saat ada perubahan
    updateMotivasi();
    
    // Optional: animasi kecil saat centang (UX polish)
    const label = this.closest('label');
    if (this.checked) {
      label.style.transform = 'scale(1.02)';
      setTimeout(() => label.style.transform = '', 150);
    }
  });
});

// 5. Inisialisasi pesan saat halaman load (opsional)
updateMotivasi();

