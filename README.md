# Wisata Indonesia — Pesona Nusantara

Showcase wisata Indonesia berbasis HTML, CSS, dan Vanilla JavaScript. Tidak memerlukan backend, Node.js, proses build, atau akun pengguna. Logo `indonesia.png` dan seluruh file aplikasi berada di root proyek agar path relatif tetap berfungsi di GitHub Pages.

## Jalankan secara lokal

Buka `index.html` langsung di browser, atau gunakan ekstensi server statis di editor. Foto memerlukan koneksi internet; ilustrasi SVG Nusantara tampil otomatis jika gambar gagal dimuat.

## Deploy ke GitHub Pages

1. Buat repository GitHub dan unggah `index.html`, `style.css`, `script.js`, `indonesia.png`, serta `README.md` ke branch yang akan dipakai.
2. Buka **Settings → Pages** pada repository.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch publikasi (misalnya `main`) dan folder `/(root)`, lalu tekan **Save**.
5. Tunggu proses publikasi selesai. Situs tersedia di URL GitHub Pages yang ditampilkan pada halaman Pages.

Semua file aplikasi menggunakan path relatif (`./style.css`, `./script.js`, dan `./indonesia.png`) sehingga dapat dipublikasikan langsung dari root repository.
