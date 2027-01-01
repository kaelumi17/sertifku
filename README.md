# Sertifku - Aplikasi Berbasis Web untuk membantu Menambahkan, Menampilkan, dan Mencari Seluruh Sertifikat Pribadi dengan Cepat

Aplikasi yang dirancang khusus untuk membantu menampilkan seluruh sertifikat yang sudah pernah diperoleh secara langsung kepada pengunjung. Didesain menyerupai galeri, dengan pengoptimalan dan penyesuaian tampilan dengan sederhana mungkin, namun tetap terlihat bersih dan professional. Aplikasi sudah dilengkapi dengan menu navigasi menuju halaman portofolio pribadi dan daftar proyek, dengan maksud untuk membantu pengguna mengenal dan menjelajah profil secara lebih dalam.

---

## Fitur yang tersedia
- Filter kategori sertifikat (mendukung tampilan **Semua**, **Unggulan**, serta kategori otomatis berdasarkan data sertifikat seperti AI Engineer, Full-Stack, UI/UX Design, dan Wordpress)
- Kolom pencarian cepat berdasarkan judul sertifikat maupun nama penerbit (*issuer*)
- Penghitung jumlah sertifikat yang otomatis menyesuaikan hasil filter dan pencarian
- Pratinjau dialog ukuran besar saat card sertifikat diklik, lengkap dengan tombol untuk membuka gambar dalam ukuran penuh
- Paginasi otomatis (`20` sertifikat per halaman) dengan perpindahan gulir layar kembali ke atas
- Tampilan responsif untuk berbagai ukuran layar (desktop, tablet, hingga mobile dengan hamburger menu)

## Cara Instalasi

Pastikan perangkat sudah terpasang **Node.js** (disarankan versi 18 atau lebih baru) dan **npm**.

1. **Clone repositori ini**
   ```bash
   git clone https://github.com/kaelumi17/sertifku.git
   ```

2. **Masuk ke folder proyek**
   ```bash
   cd sertifku
   ```

3. **Pasang seluruh dependensi**
   ```bash
   npm install
   ```

4. **Jalankan aplikasi secara lokal**
   ```bash
   npm run dev
   ```
   Setelah dijalankan, buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`) melalui browser.

5. **Build untuk produksi (opsional)**
   ```bash
   npm run build
   npm run preview
   ```

## Cara Penggunaan

### 1. Menjelajahi Sertifikat
- **Filter kategori:** Klik menu dropdown di kiri atas galeri untuk memilih **Semua**, **Unggulan**, atau kategori tertentu.
- **Cari sertifikat:** Ketik kata kunci judul sertifikat atau nama penerbit (misalnya `Dicoding` atau `React`) pada kolom pencarian.
- **Lihat detail & ukuran penuh:** Klik salah satu card sertifikat untuk membuka jendela pratinjau ukuran besar. Klik tombol **Buka ukuran penuh** jika ingin melihat gambar aslinya di tab baru.
- **Berpindah halaman:** Gunakan tombol paginasi di bagian bawah galeri untuk melihat halaman sertifikat berikutnya.

### 2. Menambahkan Sertifikat Baru
1. Simpan file gambar sertifikat (disarankan format `.webp` agar ringan) ke dalam folder `public/sertifikat/<nama-kategori>/`.
2. Buka file `src/data/certificates.js`, lalu tambahkan objek data baru di bagian akhir daftar:
   ```js
   {
     id: 41,
     image: '/sertifikat/ai-engineer/nama-file-sertifikat.webp',
     title: 'Judul Sertifikat Baru',
     category: 'AI Engineer',
     date: 'Jan 2027',
     issuer: 'Nama Penerbit',
     featured: true, // opsional: tambahkan jika ingin tampil di filter "Unggulan"
   }
   ```
3. Simpan perubahan. Sertifikat dan kategori baru akan langsung tampil otomatis di halaman.

## Cara berkontribusi

Kontribusi dalam bentuk saran fitur, perbaikan tampilan, maupun perbaikan bug sangat terbuka. Berikut langkah-langkahnya:

1. **Fork** repositori ini ke akun GitHub kamu.
2. Buat branch baru untuk perubahan yang ingin dikerjakan:
   ```bash
   git checkout -b fitur/nama-fitur-kamu
   ```
3. Lakukan perubahan pada kode dan pastikan aplikasi berjalan baik dengan menjalankan `npm run build`.
4. Simpan perubahan dengan pesan commit yang jelas:
   ```bash
   git commit -m "Menambahkan fitur ..."
   ```
5. Unggah (*push*) branch tersebut ke repositori fork kamu:
   ```bash
   git push origin fitur/nama-fitur-kamu
   ```
6. Buka **Pull Request** ke repositori utama dan jelaskan singkat perubahan yang kamu buat.

## Lisensi

Proyek ini dirilis di bawah lisensi **MIT**. Kamu bebas menggunakan, memodifikasi, dan membagikan kode proyek ini untuk kebutuhan pribadi maupun pembelajaran dengan tetap menyertakan atribusi pembuat aslinya.
