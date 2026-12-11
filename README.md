# Portal Resmi Desa Sirnajaya

Website ini menyajikan informasi profil, pemerintahan, data wilayah, potensi wisata, dan layanan informasi Desa Sirnajaya. Situs dibangun menggunakan Next.js App Router, React, dan TypeScript. Konten halaman bersumber dari berkas HTML di folder `test`, sedangkan gambar lokal tersedia di `public`.

## Fitur

- **Beranda** — pengantar portal dan ringkasan informasi desa.
- **Profil Desa** — sejarah, visi dan misi, kondisi geografis, batas wilayah, serta gambaran kehidupan masyarakat.
- **Data Desa** — informasi wilayah dan kependudukan desa.
- **Pemerintahan Desa** — informasi struktur dan penyelenggaraan pemerintahan desa.
- **Potensi Wisata** — pengenalan potensi unggulan desa.
- **Ekowisata** — daftar tujuan wisata alam seperti Puncak Pasir Ki Maung, Kiara Korsi, Curug Ciung, dan lokasi lainnya.
- **UMKM Desa** — informasi usaha mikro, kecil, dan menengah lokal.
- **Kontak** — informasi untuk menghubungi atau menemukan kantor desa.
- **Navigasi antarhalaman** — halaman dapat dibuka melalui menu portal dan URL masing-masing.
- **Halaman statis yang dirender Next.js** — rute halaman dibuat secara statis saat build, dengan judul halaman mengikuti sumber kontennya.

## Daftar halaman

| Halaman | URL |
| --- | --- |
| Beranda | `/` |
| Data Desa | `/data_desa_desa_sirnajaya` |
| Ekowisata | `/ekowisata_desa_sirnajaya` |
| Kontak | `/kontak_desa_sirnajaya` |
| Pemerintahan | `/pemerintahan_desa_sirnajaya` |
| Potensi Wisata | `/potensi_wisata_desa_sirnajaya` |
| Profil Desa | `/profil_desa_desa_sirnajaya` |
| UMKM | `/umkm_desa_sirnajaya` |

## Menjalankan secara lokal

Pastikan Node.js dan npm tersedia, lalu jalankan:

```sh
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Build produksi

```sh
npm run build
npm start
```

## Struktur sumber konten

- `app/` — route Next.js dan pemetaan halaman.
- `test/` — berkas HTML sumber konten untuk halaman portal.
- `public/` — aset statis seperti gambar dan logo.

Situs ini berisi halaman informasi statis; belum ada autentikasi, formulir interaktif yang mengirim data, atau penyimpanan data dinamis.
