# Portofolio Agil V10

1. Ekstrak ZIP ke folder baru, buka folder yang memuat package.json di VS Code.
2. Gunakan Node.js 22.12+ pada jalur 22 atau Node.js 24+. Buka Terminal lalu jalankan `npm ci` satu kali.
3. Jalankan `npm run dev` dan buka alamat Local. Untuk tes dari HP di Wi-Fi tepercaya yang sama, gunakan `npm run dev -- --host` lalu buka alamat Network dari terminal di HP.
4. Jalankan `npm run build` untuk membuat folder dist. Gunakan `npm run preview` untuk melihat hasil build.

## Edit isi

- Ubah profil, skill, kontak, dan proyek di src/data/portfolio.ts. Periksa daftar Business & Finance sebelum publikasi. LinkedIn masih membuka pencarian nama. Isi contact.email jika ingin menampilkan Copy email. Draf CV satu halaman tersedia di public/cv.pdf. Periksa sebelum publikasi atau ganti dengan PDF final bernama cv.pdf. Unduhan tersedia di About, Contact, dan Ctrl+K.
- Ubah teks bergantian lewat roles di src/sections/Hero.tsx. Foto lama dipertahankan dari V4. Untuk foto transparan baru gunakan petunjuk di src/components/Portrait.tsx.
- Musik instrumental 32 detik di public/music/background.mp3 mulai setelah memilih Play music di Ctrl+K (atau tombol K di HP) dan terus berulang. Pilih Pause music di menu yang sama untuk menghentikannya. Ganti dengan berkas milikmu dengan nama yang sama bila perlu.
- CSS Home, dialog, dan slider ada di src/styles/mobile.css. Data jabatan di src/sections/Organizations.tsx.

## Isi sertifikat

Simpan foto JPG atau WebP di public/certificates/. Tambahkan entri pada array certificates di src/data/portfolio.ts. Contoh format berikut perlu disesuaikan dengan data asli.

```ts
{ title: 'Judul asli', issuer: 'Nama penerbit', year: 2026,
  image: '/certificates/foto.webp', url: '/certificates/foto.webp' },
```

Untuk PDF, gunakan image berupa pratinjau gambar dan url menuju PDF. Keempat ilustrasi demo otomatis hilang ketika data asli pertama dimasukkan. Geser ke samping, gunakan tombol panah atau fokuskan galeri lalu tekan tombol panah kiri dan kanan. Ketuk gambar untuk memperbesar.

## Navigasi

Ctrl+K atau Cmd+K untuk mencari bagian dan proyek. Tekan Escape untuk menutup dialog. Setiap Project Details menampilkan satu proyek di tengah. Menu di HP berada di kanan atas.

## Perubahan V10

Tombol matahari atau bulan di kanan atas mengganti tema dan menyimpan pilihan di browser. K membuka menu perintah untuk mengontrol musik. Navbar menandai bagian yang aktif saat halaman digulir. Dua proyek pertama tampil saat halaman dibuka. Show More membuka sisanya. Edit tampilan versi ini di src/styles/refine.css. Gerakan dekorasi mengikuti pengaturan reduced motion perangkat.

Nama animasi dan teks besar Home mengikuti profile.name dan profile.headline di src/data/portfolio.ts. Footer mengikuti profile.brand. Efek percikan, animasi teks, dan kontrol kanan atas ada di src/styles/refine.css. Pilih Pause background animation dari menu K untuk menghentikan dekorasi latar. Pengaturan reduced motion pada perangkat juga didukung.

## Animasi V10

- Intro 2 detik tampil sekali per sesi tab. Buka tab baru untuk melihatnya lagi. Ketuk atau gulir untuk melewatinya. Ubah teks di greetings dalam src/components/Intro.tsx.
- Arahkan mouse ke judul Home, tombol, kartu proyek, gambar sertifikat, dan tulisan AGIL di footer. Efek pointer hanya aktif untuk perangkat dengan mouse.
- Pilih Pause background animation di menu K untuk mematikan efek dekoratif latar. Pengaturan reduced motion pada perangkat menonaktifkan intro dan gerakan tambahan.
- Durasi dan gaya animasi ada di src/styles/motion.css. Intro ada di src/components/Intro.tsx dan interaksi mouse di src/hooks/usePointerEffects.ts.
