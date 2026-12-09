# AQPress
[English](README.en.md)

Website open source untuk mengompres Video, MP3, WAV, Gambar, JPEG, PNG, PDF, Dokumen (DOCX/XLSX/PPTX), dan GIF. Semua diproses di browser, tanpa server.

## Menjalankan
Butuh Node.js 20 atau lebih baru.

    npm install
    npm run dev       # mode pengembangan
    npm run build     # hasil siap publish di folder dist/

Unggah isi `dist/` ke Netlify, Vercel, Cloudflare Pages, atau hosting statis lain.

## Struktur
    index.html          halaman
    src/main.js         logika antarmuka
    src/tools.js        daftar alat
    src/i18n.js         teks Indonesia & Inggris
    src/style.css       tampilan
    src/compressors/    mesin kompresi per jenis file

## Privasi
File hanya ada di memori browser dan dihapus setelah diunduh atau saat halaman ditutup. File hasil unduhan di perangkat tidak ikut terhapus.

## Batasan
- File video besar bisa lambat atau gagal karena batas memori browser.
- Mesin video/audio diunduh dari CDN jsDelivr, jadi butuh internet.
- PDF diubah menjadi gambar: teks tidak bisa dipilih, tautan hilang.
- Dokumen yang tanpa gambar JPEG biasanya hanya mengecil sedikit.
- WAV diperkecil dengan menurunkan sample rate.

## Menjadi aplikasi
Folder `dist/` bisa dibungkus dengan Tauri (desktop) atau Capacitor (Android/iOS).

## Lisensi
## Lisensi

AGPL-3.0-or-later (lihat file [LICENSE](LICENSE)). Hak cipta (C) 2026 AlFajarSS. Menggunakan FFmpeg.wasm: https://github.com/ffmpegwasm/ffmpeg.wasm
