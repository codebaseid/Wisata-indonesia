# Ruang Jelajah — Wisata Indonesia

Aplikasi wisata statis berbasis HTML, CSS, dan Vanilla JavaScript. Keranjang rencana, bujet simulasi, sesi demo, serta riwayat booking disimpan lokal di browser; tidak ada pembayaran atau backend sungguhan.

## Jalankan lokal

Buka `index.html` di browser. Koneksi internet diperlukan untuk font, foto, dan animasi CDN; ilustrasi utama dan fallback gambar tetap tersedia secara lokal di CSS/JavaScript.

## Deploy ke GitHub Pages

1. Buat repository GitHub dan unggah `index.html`, `style.css`, `script.js`, serta `README.md` ke branch yang akan dipublikasikan.
2. Buka **Settings → Pages** pada repository.
3. Di bagian **Build and deployment**, pilih **Deploy from a branch**, pilih branch (umumnya `main`) dan folder **/(root)**, lalu tekan **Save**.
4. Tunggu proses deployment selesai. Situs akan tersedia pada URL GitHub Pages yang ditampilkan di halaman Pages.

Tidak diperlukan bundler, Node.js, proses build, atau backend.
