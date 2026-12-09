# Tafsir Nusantara

Website statis untuk UAS Mata Kuliah Digitalisasi Al-Qur'an. Dibangun dengan HTML, CSS, dan JavaScript murni, serta dapat dipublikasikan melalui GitHub Pages.

## Fitur versi ini
- Data 114 surah dan 6.236 ayat dari berkas CSV yang disertakan pengguna.
- Teks Arab, transliterasi, terjemahan, catatan kaki, nomor halaman, dan informasi juz.
- Navigasi surah, tombol surah sebelumnya/berikutnya, dan pencarian nama surah.
- Pencarian ayat dengan format `surah:ayat`, misalnya `2:255`.
- Tab Mushaf, Terjemahan, dan Tafsir.
- Tab sumber tafsir: Al-Azhar, Al-Mishbah, dan Kementerian Agama RI.
- Layout responsif untuk desktop dan ponsel.

## Struktur berkas
- `index.html` — kerangka halaman.
- `style.css` — tampilan dan responsivitas.
- `script.js` — navigasi, pencarian, dan rendering.
- `data/quran.json` — data 114 surah dan 6.236 ayat.
- `favicon.svg` — ikon website.
- `404.html` — halaman fallback GitHub Pages.

## Cara publikasi di GitHub Pages
1. Ekstrak ZIP ini.
2. Buka repository GitHub yang akan digunakan.
3. Unggah seluruh isi folder ini ke direktori utama repository (root), bukan ZIP-nya.
4. Jika diminta, pilih untuk mengganti file lama dengan file baru.
5. Buka **Settings → Pages**.
6. Pada **Build and deployment**, pilih **Deploy from a branch**.
7. Pilih branch `main` dan folder `/(root)`, lalu tekan **Save**.
8. Tunggu proses deployment selesai. Alamat website mengikuti format `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Menjalankan di komputer
Karena browser membatasi `fetch()` dari file lokal, jalankan melalui server lokal. Jika Python tersedia, buka terminal di folder proyek dan jalankan:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

Alternatifnya, gunakan ekstensi Live Server pada Visual Studio Code.

## Status data tafsir
Tab tiga sumber tafsir sudah disediakan, tetapi teks tafsir per ayat belum dimasukkan. Website sengaja menampilkan catatan bahwa materi perlu diverifikasi berdasarkan kitab, jilid, halaman, dan edisi yang digunakan. Jangan menganggap placeholder sebagai isi tafsir.

## Catatan sumber data
Data teks Arab, transliterasi, terjemahan, catatan kaki, halaman, dan juz dimuat dari CSV yang terdapat pada arsip ZIP yang diberikan pengguna. Arsip tersebut tidak menyertakan keterangan bibliografi lengkap atau pernyataan lisensi untuk CSV. Karena itu, identitas edisi, penerbit, dan izin penggunaan perlu diperiksa terhadap sumber asal sebelum publikasi final atau distribusi luas.

Tautan sumber digital yang tercantum dalam proyek awal:
- Tafsir Al-Azhar: https://archive.org/details/tafsir-al-azhar-10
- Tafsir Al-Mishbah: https://archive.org/details/tafsir-al-mishbah-prof-dr.-m.-quraish-shihab-
- Tafsir Kemenag: https://archive.org/details/kemenag-al-quran-dan-tafsirnya
