# Gallery Memories Humanika

Website gallery dokumentasi kegiatan **Humanika** (IT Camp, seminar, workshop, dan lomba teknologi). Aplikasi ini menampilkan kumpulan memori kegiatan organisasi dalam bentuk galeri yang dapat dicari, dilengkapi halaman detail dan panel admin untuk mengelola data kegiatan.

## Fitur

- **Halaman Publik**
  - Beranda (`index.html`) — hero dan pengenalan galeri
  - Galeri Kegiatan (`gallery.html`) — daftar kegiatan dengan pencarian berdasarkan judul, kategori, atau tanggal
  - Detail Kegiatan (`detail.html?id=...`) — informasi lengkap kegiatan (judul, kategori, tanggal, lokasi, penyelenggara, deskripsi, gambar)
- **Panel Admin** (`admin/`)
  - Login (`login.html`) — autentikasi admin berbasis session
  - Dashboard (`dashboard.html`) — statistik dan kegiatan terbaru
  - Kelola Kegiatan (`memories.html`) — tabel daftar kegiatan dengan aksi edit & hapus
  - Tambah Kegiatan (`add-memory.html`) — form input dengan unggah gambar
  - Edit Kegiatan (`edit-memory.html?id=...`) — form ubah data kegiatan
- **API Backend** (`backend/api/`)
  - `login.php` & `logout.php` — autentikasi admin
  - `memories/index.php`, `create.php`, `detail.php`, `update.php`, `delete.php` — CRUD kegiatan
- **Komponen Reusable** (`components/`) — navbar, footer, sidebar admin, dan memory card yang dimuat otomatis via `js/components.js`

## Teknologi

| Bagian | Teknologi |
| ------ | --------- |
| Frontend | HTML, CSS, JavaScript (Vanilla) |
| Backend | PHP 7.4+ dengan PDO |
| Database | MySQL / MariaDB |
| Web Server | Apache (XAMPP / Laragon) |

## Struktur Proyek

```
gallery-memories/
├── index.html                 # Beranda
├── gallery.html               # Galeri kegiatan
├── detail.html                # Detail kegiatan
├── database.sql               # Skema database + user + data awal
├── admin/                     # Halaman panel admin
│   ├── login.html
│   ├── dashboard.html
│   ├── memories.html
│   ├── add-memory.html
│   └── edit-memory.html
├── assets/images/             # Gambar pendukung (logo, dll.)
├── backend/
│   ├── config/database.php    # Konfigurasi koneksi database
│   ├── api/                   # Endpoint API
│   │   ├── login.php
│   │   ├── logout.php
│   │   └── memories/          # CRUD kegiatan
│   └── uploads/               # Folder gambar hasil unggahan
├── components/                # Navbar, footer, sidebar, memory card
├── css/                       # style.css & admin.css
└── js/                        # Script frontend (main, gallery, detail, admin)
```

## Persyaratan

Sebelum instalasi, pastikan sudah terpasang:

- [XAMPP](https://www.apachefriends.org/) (versi dengan PHP 7.4+ dan MySQL) atau Laragon / WAMP
- Browser modern (Chrome, Firefox, Edge)

## Cara Instalasi

### 1. Letakkan Proyek di Web Server

Salin folder proyek `gallery-memories` ke dalam document root web server:

- **XAMPP:** `C:\xampp\htdocs\gallery-memories`
- **Laragon:** `C:\laragon\www\gallery-memories`

### 2. Start Apache & MySQL

Buka **XAMPP Control Panel**, lalu klik **Start** pada modul **Apache** dan **MySQL**.

### 3. Buat Database

1. Buka [phpMyAdmin](http://localhost/phpmyadmin) di browser.
2. Klik menu **Import**.
3. Pilih file `database.sql` yang ada di dalam folder proyek.
4. Klik **Go** / **Import**.

Script tersebut akan secara otomatis:

- Membuat database `gallery_memories`
- Membuat user `gallery_memories` (tanpa password) beserta hak aksesnya
- Membuat tabel `admin` dan `memories`
- Memasukkan akun admin bawaan

> **Catatan:** Jika membuat database secara manual, pastikan nama database, user, dan password sesuai dengan konfigurasi di `backend/config/database.php`.

### 4. Jalankan Aplikasi

Buka di browser:

- **Halaman Publik:** http://localhost/gallery-memories/
- **Halaman Galeri:** http://localhost/gallery-memories/gallery.html
- **Panel Admin:** http://localhost/gallery-memories/admin/login.html

## Akun Admin Bawaan

| Username | Password |
| -------- | -------- |
| `admin`  | `admin123` |

> **Penting:** Segera ganti password admin setelah login pertama kali untuk keamanan.

## Troubleshooting

| Masalah | Solusi |
| ------- | ------ |
| "Koneksi database gagal" | Pastikan MySQL sudah berjalan dan database `gallery_memories` sudah di-import. |
| "Tidak diakses, silakan login terlebih dahulu" | Login terlebih dahulu melalui `/admin/login.html`. |
| Gambar tidak muncul | Pastikan folder `backend/uploads/` ada dan dapat ditulis oleh PHP (permission 755/777). |
| Port 80 sudah terpakai | Ganti port Apache di XAMPP (misal 8080) lalu akses `http://localhost:8080/gallery-memories`. |
