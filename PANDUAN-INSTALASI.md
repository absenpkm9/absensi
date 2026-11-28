# Panduan Instalasi — Absensi Puskesmas Mekar Karya
Kec. Waway Karya, Kab. Lampung Timur

Aplikasi ini terdiri dari dua bagian:

| Bagian | Berkas | Dipasang di | Fungsi |
|---|---|---|---|
| **Backend** | `Kode.gs` | Google Apps Script | Database (Google Sheets), penyimpanan foto (Google Drive), aturan absen |
| **Frontend** | `index.html`, `logo.png`, `bupati.jpg`, `wakil-bupati.jpg` | GitHub Pages | Tampilan yang dibuka pegawai di HP |

Pasang **backend dulu** (Bagian A), baru frontend (Bagian B). Urutannya penting karena frontend butuh alamat (URL) dari backend.

Yang Anda butuhkan: akun Google (sebaiknya akun khusus puskesmas), akun GitHub, dan komputer/laptop untuk pemasangan awal.

---

## BAGIAN A — Pasang Backend (Google Apps Script)

### A1. Buat proyek baru
1. Buka https://script.google.com lalu login dengan akun Google puskesmas.
2. Klik **Proyek baru** (New project).
3. Klik nama proyek di kiri atas ("Untitled project"), ubah menjadi `Absensi Puskesmas Mekar Karya`.

> Jangan pakai proyek lama milik puskesmas lain. Proyek baru berarti database dan folder foto baru, sehingga data tidak tercampur.

### A2. Tempel kode
1. Di editor, buka berkas `Code.gs` (daftar berkas di kiri).
2. Hapus semua isinya (Ctrl+A lalu Delete).
3. Buka berkas `Kode.gs` dari paket ini dengan Notepad, salin seluruh isinya (Ctrl+A, Ctrl+C), lalu tempel ke editor (Ctrl+V).
4. Klik ikon **Simpan** (💾) atau tekan Ctrl+S.

### A3. Jalankan setup awal (sekali saja)
1. Di bagian atas editor ada menu pilihan fungsi. Pilih **`setupAwal`**.
2. Klik **Jalankan** (Run).
3. Google akan meminta izin. Klik **Tinjau izin** → pilih akun Anda → bila muncul "Google belum memverifikasi aplikasi ini", klik **Lanjutan** → **Buka ... (tidak aman)** → **Izinkan**.
   Ini normal karena aplikasi ini dibuat sendiri oleh Anda. Izin diperlukan untuk Sheets (database), Drive (foto), dan Gmail (laporan bulanan).
4. Tunggu sampai muncul **Eksekusi selesai** di panel bawah.
5. Lihat panel **Log eksekusi** di bawah. **Catat dua hal:**
   - `LOGIN AWAL → username: superadmin | password: ...` (password sementara)
   - Alamat database dan folder Drive
6. Simpan password sementara itu di tempat aman. Anda akan diminta menggantinya saat login pertama.

Hasil setup: spreadsheet database, folder Drive untuk foto, dan jadwal kirim laporan otomatis akhir bulan sudah dibuat otomatis.

### A4. Terbitkan sebagai Web App
1. Klik **Terapkan** (Deploy) di kanan atas → **Penerapan baru** (New deployment).
2. Klik ikon roda gigi ⚙ di sebelah "Pilih jenis" → pilih **Aplikasi web** (Web app).
3. Isi:
   - **Deskripsi:** `v1`
   - **Jalankan sebagai (Execute as):** **Saya** (Me)
   - **Yang memiliki akses (Who has access):** **Siapa saja** (Anyone)
4. Klik **Terapkan** (Deploy).
5. **Salin URL Aplikasi Web** yang muncul. Bentuknya:
   `https://script.google.com/macros/s/xxxxxxxxxxxxxxxx/exec`
   Pastikan berakhiran **`/exec`**. Simpan, dipakai di Bagian B.

> Pengaturan "Siapa saja" aman: aplikasi tetap meminta login username dan password, dan hanya pegawai terdaftar yang bisa masuk.

---

## BAGIAN B — Pasang Frontend (GitHub Pages)

Folder kerja Anda adalah folder hasil ekstrak ZIP **`absensi-mekar-karya`**. Di dalamnya langsung terlihat `index.html`. **Folder inilah yang nanti dijalankan `git init`.** Jangan naik satu folder, jangan masuk lebih dalam.

### B1. Isi alamat backend
1. Klik kanan `index.html` → Buka dengan Notepad (atau editor teks lain).
2. Cari baris:
   ```js
   const GAS_URL = 'GANTI_DENGAN_URL_WEB_APP_MEKAR_KARYA';
   ```
3. Ganti tulisan di antara tanda petik dengan URL `/exec` dari langkah A4:
   ```js
   const GAS_URL = 'https://script.google.com/macros/s/xxxxxxxxxxxxxxxx/exec';
   ```
4. Simpan (Ctrl+S).

### B2. Pasang Git (sekali saja)
- **Windows:** unduh dari https://git-scm.com/download/win, pasang dengan pengaturan bawaan.
- **Mac:** buka Terminal, ketik `git --version`; bila belum ada, ikuti tawaran instalasi.

Cek terpasang atau belum: buka PowerShell dan ketik `git --version`.

Lalu atur identitas (sekali seumur komputer; nama bebas, email sebaiknya sama dengan akun GitHub):
```bash
git config --global user.name "Nama Anda"
git config --global user.email "email@akun-github-anda.com"
```

### B3. Buat akun dan repository GitHub
1. Daftar di https://github.com (lewati jika sudah punya). Username Anda akan menjadi bagian alamat situs: `username.github.io`.
2. Klik **+** (kanan atas) → **New repository**.
3. Nama repository: misalnya `absensi-mekar-karya`.
4. Pilih **Public** (wajib agar GitHub Pages gratis).
5. **Jangan** centang README, .gitignore, atau license.
6. Klik **Create repository**. Biarkan halamannya terbuka.

### B4. Buka PowerShell di folder yang benar
1. Buka folder `absensi-mekar-karya` di File Explorer.
2. Klik kotak alamat (address bar) di atas, ketik `powershell`, tekan Enter. PowerShell akan terbuka tepat di folder itu.
3. Ketik `dir` lalu Enter. **Pastikan terlihat:** `index.html`, `logo.png`, `bupati.jpg`, `wakil-bupati.jpg`. Jika yang terlihat justru folder lain, Anda berada di tempat yang salah. Jangan lanjut.

### B5. Kirim ke GitHub (satu perintah satu kali)
```bash
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/absensi-mekar-karya.git
git push -u origin main
```
Ganti `USERNAME` dengan username GitHub Anda. Perhatikan titik di akhir `git add .`.

Saat diminta **Username** dan **Password**:
- Username: username GitHub.
- Password: isi dengan **Personal Access Token**, bukan password akun (lihat B6).
- Saat mengetik atau paste token, layar tampak kosong. Itu normal. Tekan Enter.

Berhasil bila muncul `* [new branch] main -> main`.

### B6. Membuat Personal Access Token (jika diminta)
1. Buka https://github.com/settings/tokens
2. **Generate new token** → **Generate new token (classic)**.
3. Note: `git-push-token`. Expiration: 90 days. Centang scope **repo**.
4. **Generate token**, lalu **salin token** (diawali `ghp_`). Token hanya tampil sekali.
5. Ulangi `git push -u origin main`, paste token sebagai password.

Alternatif tanpa terminal: **GitHub Desktop** (https://desktop.github.com), pilih Add Local Repository → folder `absensi-mekar-karya` → Publish repository.

### B7. Aktifkan GitHub Pages
1. Di halaman repository: **Settings** → **Pages** (menu kiri).
2. **Source:** Deploy from a branch. **Branch:** `main`, folder `/ (root)`. Klik **Save**.
3. Setelah 1–2 menit, refresh. Alamat situs muncul: `https://USERNAME.github.io/absensi-mekar-karya/`
4. Pastikan **Enforce HTTPS** tercentang. HTTPS **wajib**, kalau tidak, kamera dan GPS diblokir browser.

---

## BAGIAN C — Pengaturan Pertama Kali

### C1. Login superadmin
Buka alamat situs, login dengan username `superadmin` dan password sementara dari langkah A3. Aplikasi akan memaksa Anda mengganti password. Gunakan minimal 8 karakter berisi huruf dan angka.

### C2. Isi lokasi puskesmas (wajib)
Sebelum titik lokasi diisi, pegawai **tidak bisa absen**.
1. Datang ke halaman Puskesmas Mekar Karya membawa HP, aktifkan GPS.
2. Login superadmin → menu **Pengaturan**.
3. Tekan **📍 Gunakan lokasi saya sebagai titik puskesmas**, izinkan akses lokasi.
4. Periksa angka Latitude dan Longitude sudah terisi.

### C3. Atur parameter lain
| Pengaturan | Saran |
|---|---|
| Nama instansi / Sub judul | Sudah terisi Puskesmas Mekar Karya, ubah jika perlu |
| Radius (meter) | 100–150. Jangan terlalu kecil agar pegawai di dalam gedung tidak tertolak |
| Jam masuk / jam pulang | Sesuai jam kerja (default 08:00 dan 14:00) |
| Wajib dalam radius | Ya |
| Maks. akurasi GPS | 100 meter |
| Email laporan | Isi email penerima rekap bulanan |
| Kirim otomatis akhir bulan | Ya |

Tekan **Simpan Pengaturan**.

### C4. Tambah pengguna
Menu **Pengguna** → isi nama lengkap, username, role, dan password awal (min. 8 karakter, huruf + angka) → **Simpan**.
- **Pegawai:** hanya absen dan lihat riwayat.
- **Admin:** plus dashboard, rekap, kelola pengguna.
- **Superadmin:** plus Pengaturan.

Pegawai yang baru dibuat atau di-reset passwordnya wajib mengganti password saat login pertama. Untuk menonaktifkan pegawai yang pindah, ubah **Status** menjadi Nonaktif (jangan hapus agar riwayatnya tetap ada).

---

## BAGIAN D — Cara Pegawai Absen
1. Buka alamat situs di HP (disarankan: simpan ke layar utama lewat menu browser **Tambahkan ke layar utama**).
2. Login, izinkan akses **kamera** dan **lokasi**.
3. Pilih jenis: Masuk, Pulang, Izin, Sakit, atau Dinas Luar (Izin/Sakit/DL wajib mengisi keterangan).
4. Tunggu GPS menampilkan minimal 4 sampel dengan akurasi baik, lalu ambil **foto selfie** di tempat terang.
5. Tekan **Kirim Absen**.

---

## BAGIAN E — Memperbarui Aplikasi
**Kode frontend berubah (index.html):** dari folder proyek jalankan
```bash
git add .
git commit -m "Pembaruan"
git push
```
Tunggu 1–2 menit, lalu Ctrl+Shift+R di browser.

**Kode backend berubah (Kode.gs):** tempel kode baru, simpan, lalu **Terapkan → Kelola penerapan → ✏ Edit → Versi: Versi baru → Terapkan**. URL tetap sama.

---

## BAGIAN F — Pemecahan Masalah

| Gejala | Penyebab dan solusi |
|---|---|
| "GAS_URL belum diisi di index.html" | Langkah B1 belum dilakukan atau belum di-push ulang |
| "Aplikasi belum di-setup" | Fungsi `setupAwal` belum dijalankan (A3) |
| "Lokasi puskesmas belum diatur" | Isi titik lokasi di Pengaturan (C2) |
| "Anda di luar radius puskesmas" | Titik lokasi salah atau radius terlalu kecil. Cek C2 dan C3 |
| "Akurasi GPS ... (maks ... m)" | Pindah ke area terbuka, tunggu GPS stabil, aktifkan mode lokasi akurasi tinggi |
| "Izin kamera diperlukan" | Izinkan kamera di pengaturan browser untuk situs ini, pastikan alamat berawalan `https://` |
| "Jam HP berbeda jauh dengan server" | Aktifkan tanggal dan jam otomatis di HP |
| "Terlalu banyak percobaan" | Salah password 5 kali, terkunci 15 menit |
| Lupa password superadmin | Di editor Apps Script jalankan `resetPasswordSuperadmin`, lihat password sementara di Log eksekusi |
| Halaman 404 di GitHub Pages | Folder yang di-`git init` salah. Buka repository di browser, `index.html` harus terlihat di daftar paling atas, bukan di dalam folder |
| Tampilan polos tanpa gambar | Berkas `logo.png`, `bupati.jpg`, `wakil-bupati.jpg` belum ikut ter-push. Jalankan `dir` untuk memeriksa, lalu `git add .` dan push ulang |
| Setelah mengubah Kode.gs, perubahan tidak terasa | Backend perlu diterbitkan ulang dengan **Versi baru** (Bagian E) |
| Mengedit sheet Users manual tapi tidak berubah | Cache 10 menit. Jalankan `hapusCache` di editor atau tunggu |
| `Password authentication is not supported` | Pakai Personal Access Token (B6) |
| `remote origin already exists` | Abaikan, lanjut `git push` |
| Peringatan `LF will be replaced by CRLF` | Abaikan, hanya peringatan |

---

## Catatan Keamanan
- Ganti password superadmin segera, dan jangan bagikan akun admin.
- Jangan menaruh URL atau password di tempat umum selain URL situs untuk pegawai.
- Database dan foto berada di Google Drive akun yang menerbitkan aplikasi. Jaga akun Google itu dengan verifikasi dua langkah.
- Jangan unggah `Kode.gs` ke repository GitHub (repository ini publik).
