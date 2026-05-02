# Eco-Track — Ilham Cahyo Saputro

## Tentang Project
Eco-Track adalah sebuah aplikasi web sederhana yang berfungsi sebagai Personal Carbon Footprint Tracker. Project ini bertujuan untuk membantu pengguna menghitung estimasi emisi karbon harian dari aktivitas transportasi dan penggunaan energi, serta memberikan feedback visual agar mereka lebih sadar dampak lingkungan. Jadi, harapannya seseorang yang telah menggunakan website ini bisa menjadi pribadi yang lebih peduli terhadap lingkungan.

## Masalah Iklim yang Ingin Disoroti
Emisi karbon dari aktivitas sehari-hari sering kali tidak terlihat dan diabaikan oleh banyak orang, terutama mahasiswa. Melalui Eco-Track, saya ingin menyoroti bagaimana kebiasaan kecil seperti penggunaan kendaraan pribadi, AC, dan laptop berkontribusi pada jejak karbon harian. Tanpa disadari, rutinitas harian kita sebagai mahasiswa adalah penyumbang emisi karbon yang signifikan, mulai dari kenyamanan penggunaan kendaraan pribadi ke kampus, penggunaan AC yang terus menerus di kamar kos, hingga laptop yang selalu menyala untuk tugas dan streaming. Dengan memberi tahu angka emisi secara real-time dan menyediakan action plan checklist, pengguna diharapkan lebih sadar dan mulai mengadopsi gaya hidup yang lebih ramah lingkungan.

## Jalur Spesialisasi yang Dipilih
- [x] A1. Real-time UI Feedback
- [x] A2. Interactive Tips (Action Plan)
- [ ] A3. Dynamic Result Display
- [x] B1. Static File Serving
- [ ] B2. The Carbon API
- [ ] B3. Smart Validation

## Cara Menjalankan Project
1. Clone atau extract folder project
2. Buka terminal di root folder, jalankan `npm install`
3. Jalankan server dengan `node app.js`
4. Buka browser ke `http://localhost:3000`

## Tantangan yang Dihadapi
Pertama, as always ketika ngoding ada momen ketika saya typo. Saat pertama kali lihat di webnya kok gaada perubahan sama sekali padahal saya udah ngoding beberapa baris. Setelah dicek, ternyata ada satu nama variabel yang tidak sama dengan pemanggilan variabel di baris code setelah nama variable. Kedua, pada bagian input saya menemui satu kendala yaitu nilai pada input yang bisa berubah ketika user scroll halaman web menggunakan trackpad. Saya mengatasi kendala tersebut dengan memblokir aksi default browser dengan preventDefault() dan mengalihkan scroll ke halaman menggunakan window.scrollBy().