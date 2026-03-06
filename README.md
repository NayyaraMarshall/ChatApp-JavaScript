# ChatApp

Aplikasi chat sederhana yang dibangun dengan HTML, CSS, dan JavaScript (TypeScript). Semua data disimpan secara lokal menggunakan localStorage - tanpa backend.

## Fitur

### 1. Login Sederhana
- Masukkan username untuk login (tanpa password)
- Username digunakan untuk mengidentifikasi user saat ini di aplikasi
- Jika username belum ada, akan dibuat secara otomatis

### 2. Chat One-on-One
- Lihat semua user yang terdaftar di sidebar
- Klik user mana pun untuk memulai chat pribadi
- Kirim dan terima pesan secara real-time
- Pesan menampilkan nama pengirim dan waktu kirim
- Semua pesan disimpan di localStorage

### 3. Chat Grup
- Buat grup baru dengan nama kustom
- Tambah anggota ke grup saat pembuatan
- Tambah anggota ke grup yang sudah ada (kelola anggota)
- Hapus anggota dari grup
- Kirim dan terima pesan di dalam grup
- Semua data grup dan pesan disimpan di localStorage

### 4. Informasi Komunikasi
- Tampilkan user yang sedang login di header
- Tampilkan siapa yang sedang di-chat (username atau nama grup)
- Indikasi jelas chat yang aktif di sidebar

## Teknologi & Library

- **HTML5** - Struktur
- **CSS3** - Styling (tema hijau seperti WhatsApp)
- **JavaScript (ES6+)** - Logika aplikasi
- **TypeScript** - JavaScript dengan type safety (file sumber)
- **localStorage** - Penyimpanan data

## Struktur Folder

```
ChatApp/
├── index.html      # File HTML utama dengan JavaScript
├── style.css      # Styling CSS dengan tema WhatsApp
├── app.ts         # Kode sumber TypeScript
├── tsconfig.json   # Konfigurasi TypeScript
├── README.md      # File ini
└── SPEC.md        # Spesifikasi detail
```

## Cara Menjalankan

### Opsi 1: Browser Langsung (Disarankan)
1. Buka `index.html` langsung di browser modern (Chrome, Firefox, Edge, Safari)
2. Tidak perlu proses build atau server

### Opsi 2: Menggunakan Local Server
Jika lebih suka menggunakan local server:
1. Jalankan HTTP server sederhana di folder project
   - Python: `python -m http.server 8000`
   - Node.js: `npx http-server`
2. Buka `http://localhost:8000` di browser

### Opsi 3: Kompilasi TypeScript
Jika ingin bekerja dengan TypeScript sumber:
1. Install TypeScript: `npm install -g typescript`
2. Kompilasi: `tsc` (menghasilkan `dist/app.js`)
3. Modifikasi `index.html` untuk mengarah ke `dist/app.js`

## Panduan Penggunaan

### Login
1. Masukkan username di layar login
2. Tombol "Login" atau tekan Enter

### Chat One-on-One
1. Di sidebar, klik user mana pun di bawah "Users"
2. Ketik pesan di kolom input
3. Klik "Send" atau tekan Enter untuk mengirim

### Chat Grup
1. Klik tombol "Create Group" di sidebar
2. Masukkan nama grup
3. Pilih anggota dengan mencentang checkbox
4. Klik "Create"
5. Untuk mengelola anggota nanti, klik grup, lalu klik "Manage Members"

### Logout
1. Klik tombol "Logout" di sidebar
2. Akan diarahkan ke layar login

## Penyimpanan Data

Semua data disimpan di localStorage browser dengan key:
- `chatapp_users` - Array objek user
- `chatapp_messages` - Array objek pesan
- `chatapp_groups` - Array objek grup
- `chatapp_currentUser` - Username user yang login

## Catatan

- Aplikasi ini menggunakan localStorage, jadi data bertahan lintas sesi browser
- Untuk menghapus semua data, bersihkan localStorage browser atau gunakan fungsi logout
- Setiap instance browser memiliki data localStorage sendiri
- The UI follows a minimalist WhatsApp-inspired green and white theme

