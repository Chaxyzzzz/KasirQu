# KasirQu

Sistem manajemen kasir terpadu untuk kedai kopi dan restoran.

Website publik: [https://chaxyzzzz.github.io/KasirQu/](https://chaxyzzzz.github.io/KasirQu/)

---

## Overview

**KasirQu** adalah sistem operasional kasir (*Point of Sale*) untuk kedai kopi, kafe, kedai minuman, dan restoran. Aplikasi ini dirancang agar ringan, bersih, dan mudah dioperasikan dalam aktivitas kasir sehari-hari tanpa bergantung pada koneksi internet (*offline-first*).

Fokus utama KasirQu adalah menyatukan pencatatan transaksi kasir, pengelolaan menu dan pelanggan, pengaturan meja, antrean dapur, pembukuan keuangan, pelaporan penjualan, hingga rekonsiliasi shift harian dalam satu sistem yang konsisten dengan tampilan putih (`#FFFFFF`) dan aksen hijau gelap KasirQu (`#404E3B`).

## Dashboard Preview

<img src="assets/images/screens/dashboard-clean.png" alt="KasirQu Dashboard" width="100%">

*KasirQu Dashboard*

## Core Features

- **Dashboard:** Ringkasan omzet penjualan bersih, total transaksi, rata-rata transaksi, grafik tren harian (WIB), komposisi metode pembayaran, produk terlaris, dan daftar transaksi terbaru.
- **Kasir / POS:** Pencarian menu cepat (nama, SKU/kode opsional, atau barcode string opsional), kategori, varian serta *modifier*, layanan *Dine-in*, *Takeaway*, dan *Delivery*, diskon, perhitungan pajak & biaya layanan, penahanan pesanan (*hold*), dan *split payment*.
- **Riwayat Transaksi:** Penelusuran transaksi berdasarkan periode dan pencarian cepat, detail nota historis, pencetakan struk thermal (`58 mm` / `80 mm`) maupun PDF, serta pencatatan pembatalan dan *refund*.
- **Manajemen Produk:** Pengelolaan katalog menu, kategori, grup *modifier*, harga jual, arsip produk, serta dukungan galeri ilustrasi lokal.
- **Manajemen Pelanggan:** Penyimpanan profil pelanggan dan akumulasi riwayat transaksi yang terhubung langsung dengan layar kasir.
- **Manajemen Meja:** Pengaturan status serta tata ruang denah meja 2D dan 3D (dapat diaktifkan atau dinonaktifkan sesuai kebutuhan operasional).
- **Kitchen Display System:** Antrean pesanan dapur terpadu pada perangkat yang sama untuk memantau status persiapan hingga selesai disajikan.
- **Keuangan:** Pencatatan pemasukan usaha (POS dan non-POS), pengeluaran, daftar saldo akun kas/bank, grafik arus kas, dan riwayat mutasi buku besar.
- **Laporan Bisnis:** Pelaporan penjualan, produk, metode bayar, keuangan, dan pelanggan lengkap dengan opsi ekspor CSV serta PDF A4.
- **Shift dan Kas Harian:** Pengelolaan buka shift, pencatatan kas masuk/keluar selama shift, serta penutupan dan rekonsiliasi kas harian.
- **Pengaturan:** Konfigurasi profil toko, preferensi operasional, pajak & layanan, metode pembayaran, format struk, serta pengaturan akun tunggal.
- **Backup dan Pemulihan Data:** Pembuatan cadangan database lokal dan pemulihan tervalidasi melalui modul Pengaturan.

## Technology

- **Website Publik (`gh-pages`):** HTML5, CSS3 (Custom Properties tanpa framework CSS eksternal), dan Vanilla JavaScript yang disajikan secara statis melalui GitHub Pages.
- **Aplikasi KasirQu:** PHP (PHP 8.3+), SQLite melalui ekstensi PDO SQLite (`pdo_sqlite`), serta antarmuka HTML5, CSS3, dan Vanilla JavaScript.
- **Konfigurasi Desktop Packaging:** Berkas konfigurasi awal Electron dan Electron Builder disiapkan di proyek inti; runtime desktop dan paket installer `.exe` belum dibundel atau dirilis secara publik pada tahap ini.

## Project Structure

Struktur berkas website publik yang tersedia pada branch `gh-pages`:

```text
KasirQu/
├── .nojekyll
├── assets/
│   ├── css/
│   ├── icons/
│   ├── images/
│   └── js/
├── guides/
├── changelog.html
├── download.html
├── favicon.ico
├── features.html
├── guide.html
├── index.html
├── pricing.html
├── privacy.html
├── robots.txt
├── sitemap.xml
└── README.md
```

## Application Workflow

Alur operasional di dalam aplikasi KasirQu berlangsung fleksibel sesuai kebutuhan usaha, dengan pola umum sebagai berikut:

1. Pengguna masuk ke aplikasi menggunakan akun kasir utama lokal.
2. Menyiapkan menu produk, kategori, pelanggan, serta preferensi operasional (termasuk mengaktifkan Manajemen Meja atau Kitchen Display System bila diperlukan).
3. Membuka shift kasir harian, lalu mencatat pesanan melalui **Kasir / POS**.
4. Mengelola antrean dapur pada **Kitchen Display System** bila diaktifkan.
5. Menyelesaikan pembayaran dan menerbitkan struk thermal atau PDF.
6. Meninjau nota dan status transaksi di **Riwayat Transaksi**.
7. Memantau arus kas dan kinerja penjualan melalui **Keuangan** serta **Laporan Bisnis**.
8. Menutup rekonsiliasi shift kasir dan melakukan pencadangan database lokal secara berkala.

## Platform Support

- **Website Publik KasirQu:** Aktif dan dapat diakses melalui browser desktop maupun mobile di [https://chaxyzzzz.github.io/KasirQu/](https://chaxyzzzz.github.io/KasirQu/).
- **Aplikasi KasirQu (Lingkungan Web Lokal):** Berjalan secara lokal pada sistem berbasis Windows dengan runtime PHP dan SQLite.
- **Installer Desktop Windows:** Belum dirilis secara publik pada repositori ini; informasi rilis dan pengiriman resmi tersedia pada halaman Harga dan Download.
- **Platform Lain (Android, iOS, HarmonyOS):** Tidak tersedia dukungan aplikasi native. Antarmuka web dirancang responsif pada layar tablet maupun browser mobile, tetapi belum ada rilis aplikasi mobile maupun desktop multi-platform.

## Privacy & Data Handling

- **Data Operasional & Transaksi:** Seluruh catatan penjualan, menu, pelanggan, meja, antrean dapur, keuangan, shift kasir, dan pengaturan disimpan secara lokal pada database SQLite di perangkat pengguna. Aplikasi kasir tidak mengirim data operasional ke server eksternal.
- **Backup & Pemulihan:** Pencadangan dan pemulihan database dijalankan secara lokal di perangkat pengguna.
- **Website Publik Statis:** Halaman pada branch `gh-pages` bersifat statis tanpa pelacak iklan pihak ketiga. Untuk pembelian dan pengiriman installer, pemesanan diproses langsung melalui kanal resmi tanpa menggabungkan catatan pembelian ke database kasir lokal.
- **Kebijakan Lengkap:** Informasi privasi lengkap tersedia pada halaman [Privacy Policy](https://chaxyzzzz.github.io/KasirQu/privacy.html).

## Credits

- **Creator:** Zakky Mubaraq
- **Developer:** Xodetech
- **Project:** KasirQu

## Documentation

- **Website:** [https://chaxyzzzz.github.io/KasirQu/](https://chaxyzzzz.github.io/KasirQu/)
- **Features:** [https://chaxyzzzz.github.io/KasirQu/features.html](https://chaxyzzzz.github.io/KasirQu/features.html)
- **User Guide:** [https://chaxyzzzz.github.io/KasirQu/guide.html](https://chaxyzzzz.github.io/KasirQu/guide.html)
- **Pricing:** [https://chaxyzzzz.github.io/KasirQu/pricing.html](https://chaxyzzzz.github.io/KasirQu/pricing.html)
- **Download:** [https://chaxyzzzz.github.io/KasirQu/download.html](https://chaxyzzzz.github.io/KasirQu/download.html)
- **Privacy Policy:** [https://chaxyzzzz.github.io/KasirQu/privacy.html](https://chaxyzzzz.github.io/KasirQu/privacy.html)
