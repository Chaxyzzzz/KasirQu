<div align="center">
  <img src="assets/images/logo-kasirqu-sidebar.png" alt="Logo KasirQu" width="72" height="72">
  <h1>KasirQu</h1>
  <p>Sistem manajemen kasir terpadu untuk kedai kopi dan restoran.</p>
  <p>
    <a href="https://chaxyzzzz.github.io/KasirQu/">Website Publik</a>
    &nbsp;&middot;&nbsp;
    <a href="https://chaxyzzzz.github.io/KasirQu/features.html">Fitur</a>
    &nbsp;&middot;&nbsp;
    <a href="https://chaxyzzzz.github.io/KasirQu/guide.html">Panduan</a>
    &nbsp;&middot;&nbsp;
    <a href="https://chaxyzzzz.github.io/KasirQu/pricing.html">Harga</a>
    &nbsp;&middot;&nbsp;
    <a href="https://chaxyzzzz.github.io/KasirQu/download.html">Download</a>
  </p>
</div>

---

## Tentang KasirQu

**KasirQu** adalah sistem manajemen operasional kasir (*Point of Sale*) yang dirancang khusus untuk kedai kopi, kafe, dan restoran dengan arsitektur *offline-first* berbasis penyimpanan lokal SQLite. Seluruh alur kerja harian disatukan dalam satu aplikasi yang terintegrasi, dengan antarmuka bersih berlatar putih (`#FFFFFF`) dan aksen hijau gelap KasirQu (`#404E3B`).

Kemampuan utama yang tercakup dalam ekosistem KasirQu:

- **Kasir / POS:** Pencarian menu cepat, dukungan layanan *Dine-in*, *Takeaway*, dan *Delivery*, varian serta *modifier*, potongan diskon, perhitungan pajak & biaya layanan, pembayaran terpisah (*split payment*), serta fitur tahan pesanan (*hold*).
- **Manajemen Meja & Dapur (KDS):** Pengaturan status serta denah meja dan antrean *Kitchen Display System* terpadu pada perangkat yang sama.
- **Katalog Menu & Pelanggan:** Pengelolaan daftar produk, kategori, SKU/kode opsional, galeri ilustrasi lokal, serta pencatatan data dan riwayat belanja pelanggan.
- **Riwayat Transaksi & Struk:** Penelusuran nota historis, pembatalan maupun *refund* terkawal, serta cetak struk thermal (`58 mm` / `80 mm`) dan PDF.
- **Keuangan, Laporan & Shift Kasir:** Buku besar pemasukan dan pengeluaran usaha, arus kas, laporan penjualan dengan ekspor CSV serta PDF A4, hingga rekonsiliasi pembukaan dan penutupan shift harian.
- **Pengaturan & Cadangan Data:** Konfigurasi profil usaha, preferensi operasional, serta fitur pencadangan (*backup*) dan pemulihan (*restore*) database lokal.

---

## Dokumentasi Visual

Tangkapan layar antarmuka aktual dari modul operasional KasirQu:

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/screens/dashboard-clean.png" alt="Tampilan Dashboard KasirQu" width="100%">
      <br>
      <sub><strong>Dashboard</strong> — Ringkasan omzet bersih, tren harian WIB, dan komposisi metode pembayaran.</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/screens/pos-clean.png" alt="Tampilan Kasir / POS KasirQu" width="100%">
      <br>
      <sub><strong>Kasir / POS</strong> — Pemilihan menu, filter kategori, keranjang pesanan, dan tipe layanan.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/screens/transactions-clean.png" alt="Tampilan Riwayat Transaksi KasirQu" width="100%">
      <br>
      <sub><strong>Riwayat Transaksi</strong> — Daftar transaksi terfilter dengan pelacakan status dan detail nota.</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/screens/products-clean.png" alt="Tampilan Manajemen Produk KasirQu" width="100%">
      <br>
      <sub><strong>Manajemen Produk</strong> — Pengaturan menu, kategori, SKU/kode, harga jual, dan ketersediaan.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/images/screens/finance-clean.png" alt="Tampilan Keuangan KasirQu" width="100%">
      <br>
      <sub><strong>Keuangan &amp; Pengeluaran</strong> — Pemantauan arus kas, pendapatan usaha, pengeluaran, dan saldo akun.</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/images/screens/reports-clean.png" alt="Tampilan Laporan Bisnis KasirQu" width="100%">
      <br>
      <sub><strong>Laporan Bisnis</strong> — Grafik performa penjualan harian dan ekspor laporan CSV maupun PDF A4.</sub>
    </td>
  </tr>
</table>

---

## Struktur Repository

Struktur berkas pada branch publik `gh-pages`:

```mermaid
flowchart LR
    Root["KasirQu Website (gh-pages)"] --> Pages["Halaman Publik"]
    Root --> Guides["Dokumentasi (guides/)"]
    Root --> Assets["Aset Website (assets/)"]
    Root --> Config["Konfigurasi Root"]

    Pages --> P1["index · features · guide · pricing · download · privacy · changelog"]

    Guides --> G1["Operasional: getting-started · login · dashboard · pos · tables · kitchen · transactions"]
    Guides --> G2["Bisnis & Sistem: products · customers · finance · reports · shifts · settings · backup-restore · troubleshooting"]

    Assets --> A1["css/ & js/: style · animations · responsive · config · navigation · purchase · main"]
    Assets --> A2["images/ & icons/: logo resmi, foto produk, 24 screenshot UI, favicon"]

    Config --> C1[".nojekyll · favicon.ico · robots.txt · sitemap.xml · README.md"]
```

---

## Teknologi

Website publik KasirQu dibangun secara statis tanpa ketergantungan framework eksternal:

- **HTML5**: Struktur semantik untuk halaman utama dan 15 artikel dokumentasi panduan.
- **CSS3**: Desain berbasis CSS Custom Properties (`style.css`), transisi halus dengan dukungan *reduced motion* (`animations.css`), serta penyesuaian responsif desktop hingga mobile (`responsive.css`).
- **Vanilla JavaScript**: Konfigurasi terpusat (`config.js`), navigasi dan menu seluler (`navigation.js`), sinkronisasi data pemesanan (`purchase.js`), serta pencarian panduan dan interaksi halaman (`main.js`).
- **GitHub Pages**: Layanan hosting statis langsung dari root branch `gh-pages` dengan konfigurasi `.nojekyll`.

---

## Panduan Akses

Tautan langsung menuju halaman resmi website publik KasirQu:

| Halaman | Deskripsi | Tautan |
|---|---|---|
| **Website KasirQu** | Halaman utama pengenalan produk dan ringkasan alur operasional | [chaxyzzzz.github.io/KasirQu](https://chaxyzzzz.github.io/KasirQu/) |
| **Halaman Fitur** | Rincian modul POS, KDS, meja, keuangan, laporan, dan shift | [features.html](https://chaxyzzzz.github.io/KasirQu/features.html) |
| **Panduan Penggunaan** | Direktori dokumentasi lengkap dan 15 artikel operasional | [guide.html](https://chaxyzzzz.github.io/KasirQu/guide.html) |
| **Halaman Harga** | Informasi paket resmi dan alur pemesanan aplikasi | [pricing.html](https://chaxyzzzz.github.io/KasirQu/pricing.html) |
| **Halaman Unduhan** | Informasi mekanisme pengiriman installer resmi setelah konfirmasi | [download.html](https://chaxyzzzz.github.io/KasirQu/download.html) |
| **Catatan Perubahan** | Riwayat rilis dan pembaruan informasi aplikasi | [changelog.html](https://chaxyzzzz.github.io/KasirQu/changelog.html) |
| **Kebijakan Privasi** | Penjelasan penyimpanan data lokal SQLite dan situs statis | [privacy.html](https://chaxyzzzz.github.io/KasirQu/privacy.html) |

---

## Informasi Proyek

| Atribut | Keterangan |
|---|---|
| **Nama proyek** | KasirQu Website |
| **Repository** | [Chaxyzzzz/KasirQu](https://github.com/Chaxyzzzz/KasirQu) |
| **Branch publik** | `gh-pages` |
| **Pengembang** | Xodetech |
