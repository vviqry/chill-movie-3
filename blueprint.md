# 🗺️ Blueprint Arsitektur Chill Movie

> **Buku Panduan / Peta Arsitektur** untuk memahami keseluruhan alur
> project Chill Movie (chill-app 2). Ditulis dengan bahasa santai, pakai analogi,
> supaya gampang dicerna buat pemula. 🍿

---

## 1. 🏗️ Pondasi Utama (Entry Point)

Bayangkan kamu menyalakan mesin mobil. Ada urutan yang harus dilalui:

```
index.html  →  main.jsx  →  App.jsx  →  (Seluruh halaman web)
```

### 🔑 Penjalasan singkat:

| File | Peran | Analogi |
|------|-------|---------|
| **index.html** | File HTML pertama yang dibuka browser. Di dalamnya cuma ada satu `<div id="root">` kosong dan satu `<script>` yang memanggil `main.jsx`. | Seperti **cangkang telur** — wadahnya ada, tapi isinya belum. |
| **main.jsx** | File JS pertama yang dijalankan. Tugasnya "menyalakan mesin React" dan menempel komponen `<App />` ke `<div id="root">`. Juga membungkus App dengan `BrowserRouter` (supaya bisa pindah halaman) dan `StrictMode` (mode aman React). | Seperti **kunci kontak mobil** — yang menyalakan semua sistem. |
| **App.jsx** | **Otak pusat** seluruh aplikasi. Punya dua tugas utama: (1) Mengatur **routing** (URL mana menampilkan halaman apa), dan (2) Mengelola **state watchlist** (daftar film favorit user) secara global supaya bisa diakses di mana-mana. | Seperti **manajer gedung** — dia tahu ruangan mana di lantai berapa, dan dia pegang kunci semua ruangan. |

### 📊 Diagram Alur Awal:

```
Browser buka web
      │
      ▼
┌──────────────┐
│  index.html  │  ← File HTML satu-satunya
│  <div root>  │
└──────┬───────┘
       │ memanggil via <script>
       ▼
┌──────────────┐
│  main.jsx    │  ← Nyalakan mesin React
│  + Router    │  ← Pasang sistem navigasi
│  + StrictMode│  ← Mode keamanan
└──────┬───────┘
       │ render <App />
       ▼
┌──────────────┐
│   App.jsx    │  ← Otak pusat: routing + state watchlist
│  ┌────────┐  │
│  │ Routes │  │  ← Peta jalan: URL → Halaman
│  └────────┘  │
└──────────────┘
```

---

## 2. 🛣️ Peta Navigasi (Routing)

Routing itu seperti **peta jalan raya**. Setiap URL punya "tujuan" masing-masing.

Semua pengaturan rute ada di dalam **`App.jsx`**, menggunakan library `react-router-dom`.

### 🗺️ Tabel Rute:

| URL (Alamat) | Halaman yang Tampil | File yang Di-render | Keterangan |
|---|---|---|---|
| `/` | 🏠 Beranda | `Home.jsx` | Halaman utama, tampilkan film-film |
| `/login` | 🔐 Login | `Login.jsx` | Form masuk akun |
| `/register` | 📝 Daftar | `Register.jsx` | Form buat akun baru |
| `/daftar-saya` | ⭐ Daftar Saya | `DaftarSaya.jsx` | Film favorit user |
| `/test` | 🚧 Playground | `Playground.jsx` | Area test komponen (khusus developer) |

### 🔀 Cara User Berpindah Halaman:

- **Navbar** (navigasi atas) → Klik logo "CHILL" = ke Beranda (`/`), klik "Daftar Saya" = ke halaman watchlist (`/daftar-saya`), klik "Keluar" = ke Login (`/login`).
- Semua navigasi menggunakan `<Link>` dari react-router-dom (pindah halaman **tanpa reload** — halaman langsung berganti secara instan).

---

## 3. 🏢 Daftar Halaman (Pages)

Folder `src/pages/` berisi semua halaman yang dilihat user. Setiap halaman adalah satu "layar penuh" yang terdiri dari beberapa komponen.

### 📋 Daftar Halaman:

| Halaman | File | Apa yang Dilihat User |
|---|---|---|
| 🏠 **Home** | `pages/Home/Home.jsx` | Halaman utama: banner besar di atas (Hero), lalu 4 baris carousel film (Melanjutkan Tonton, Top Rating, Film Trending, Rilis Baru). Data film diambil dari server via `api.js`. |
| 🔐 **Login** | `pages/Login/Login.jsx` | Halaman masuk: background gambar, card transparan di tengah, form username + password, tombol Masuk & Masuk Google. |
| 📝 **Register** | `pages/Register/Register.jsx` | Halaman daftar: mirip Login, tapi ada tambahan field "Konfirmasi Kata Sandi". |
| ⭐ **Daftar Saya** | `pages/DaftarSaya/DaftarSaya.jsx` | Halaman koleksi film favorit: grid poster film yang sudah ditambahkan user. Bisa hover untuk lihat detail (HoverCard). Jika kosong, tampil pesan. |
| 🚧 **Playground** | `pages/Playground.jsx` | Area testing: menampilkan komponen Button dan Navbar secara terpisah. Khusus untuk developer. |

---

## 4. 🧱 Potongan Lego (Components)

Komponen adalah **potongan-potongan kecil yang bisa dipasang berulang** di berbagai halaman. Seperti balok LEGO — sekali dibuat, bisa dipasang di mana saja.

Folder `src/components/` berisi semua komponen reusable:

### 📦 Daftar Komponen:

| Komponen | File | Fungsi | Dipasang di Halaman |
|---|---|---|---|
| 🧭 **Navbar** | `components/Navbar/Navbar.jsx` | Navigasi atas: logo, menu (Series, Film, Daftar Saya), avatar + dropdown (Profil, Premium, Keluar). | Home, DaftarSaya, Playground |
| 🎬 **Hero** | `components/Hero/Hero.jsx` | Banner/poster besar di atas halaman beranda. Gambar "Duty After School" + judul + deskripsi + tombol Mulai/Selengkapnya + badge 18+. | Home |
| 🎞️ **MovieRow** | `components/MovieRow/MovieRow.jsx` | Carousel horizontal film. Dipakai berulang kali untuk setiap kategori (Melanjutkan Tonton, Top Rating, dll). Ada tombol panah kiri/kanan untuk scroll. Mendukung poster horizontal (tidur) dan vertikal (tegak). | Home |
| 🃏 **HoverCard** | `components/HoverCard/HoverCard.jsx` | Kartu popup yang muncul saat hover di poster vertikal. Menampilkan gambar horizontal + tombol Play/Watchlist/Info + rating + durasi + genre. Gaya Netflix. | Home (via MovieRow), DaftarSaya |
| 🔻 **Footer** | `components/Footer/Footer.jsx` | Bagian bawah halaman: logo, copyright, link genre (accordion), link bantuan. | Home, DaftarSaya |
| 🖼️ **AuthLayout** | `components/Layout/AuthLayout.jsx` | Template/bungkus halaman auth. Background gambar + card transparan + logo + judul. Tinggal "isi" form-nya. | Login, Register |
| 🔘 **Button** | `components/Button/Button.jsx` | Tombol reusable. Variant: "primary" (biru) atau "google" (ikon Google). | Login, Register, Playground |
| 🏷️ **ChillLogo** | `components/ChillLogo/ChillLogo.jsx` | Logo "CHILL" (ikon + teks). Ukuran: small/medium. | Navbar, Footer, AuthLayout |
| 🟢 **EpisodeBadge** | `components/Badges/EpisodeBadge.jsx` | Badge hijau "Episode Baru" di pojok poster film. | MovieRow, DaftarSaya |
| 🔴 **Top10Badge** | `components/Badges/Top10Badge.jsx` | Badge merah "Top 10" di pojok poster film. | MovieRow, DaftarSaya |

### 🔗 Peta Hubungan Komponen (Siapa pakai siapa?):

```
Navbar ──── menggunakan ──── ChillLogo
Footer ──── menggunakan ──── ChillLogo
AuthLayout ── menggunakan ──── ChillLogo

MovieRow ──── menggunakan ──── EpisodeBadge
MovieRow ──── menggunakan ──── Top10Badge
MovieRow ──── menggunakan ──── HoverCard

DaftarSaya ── menggunakan ──── EpisodeBadge
DaftarSaya ── menggunakan ──── Top10Badge
DaftarSaya ── menggunakan ──── HoverCard
```

---

## 5. 🏭 Pabrik Data (Services / API Layer)

### 📡 Bagaimana data film sampai ke layar user?

Ada **2 sumber data** di project ini:

#### Sumber 1: Server API (Online) — `src/services/api.js`

File `api.js` adalah **"kurir data"**. Dia mengirim permintaan (request) ke server melalui internet dan menerima balasan berupa data film.

- **Alamat server** disimpan di file `.env` (variabel `VITE_API_BASE_URL`).
- Menggunakan library **axios** untuk komunikasi HTTP.
- Menyediakan **4 fungsi** (CRUD):

| Fungsi | Apa yang Dilakukan | Dipanggil oleh |
|---|---|---|
| `getMovies()` | Ambil/baca semua data film dari server | `Home.jsx` |
| `createMovie()` | Tambah film baru ke server | (Belum dipakai) |
| `updateMovie()` | Edit data film di server | (Belum dipakai) |
| `deleteMovie()` | Hapus film dari server | (Belum dipakai) |

#### Sumber 2: Data Lokal (Offline/Dummy) — `src/data/movies.js`

File `movies.js` berisi **data film yang sudah ditulis langsung di kode** (hardcoded). Berisi film-film per kategori lengkap dengan judul, gambar, rating. Sebagai cadangan/referensi.

**Kategori film yang tersedia:**
- 🎬 Melanjutkan Tonton (7 film horizontal)
- ⭐ Top Rating (8 film vertikal)
- 🔥 Film Trending (8 film vertikal — dengan badge Top 10)
- 🆕 Rilis Baru (8 film vertikal)
- 📺 Series Populer (10 film vertikal)
- ➡️ Horizontal Movies (37 film — generated otomatis)
- ⬇️ Vertical Movies (33 film — generated otomatis)

### 🔄 Alur Data (dari Server ke Layar):

```
📡 Server (API)
      │
      │  HTTP GET request
      │
      ▼
┌─────────────┐
│   api.js    │  ← Kirim request, terima data
│ getMovies() │
└──────┬──────┘
       │  return data[]
       ▼
┌─────────────┐
│  Home.jsx   │  ← Terima data, simpan di state
│  useState   │
│  useEffect  │
└──────┬──────┘
       │  filter per kategori → kirim sebagai props
       ▼
┌─────────────┐
│  MovieRow   │  ← Terima array film, tampilkan sebagai carousel
│  (x4 kali)  │
└──────┬──────┘
       │  hover poster vertikal?
       ▼
┌─────────────┐
│  HoverCard  │  ← Tampilkan detail film dalam popup card
└─────────────┘
```

---

## 6. 🎬 Alur Cerita Penuh (User Journey)

Mari kita ikuti perjalanan lengkap seorang user dari pertama kali membuka web sampai melihat film!

### 🚀 Scene 1: Menyalakan Mesin

```
1. User buka browser, ketik alamat web Chill Movie.
2. Browser membaca index.html — di sana ada <div id="root"> (wadah kosong).
3. index.html memanggil main.jsx.
4. main.jsx menyalakan React, lalu memasukkan <App /> ke dalam "root".
5. App.jsx aktif — dia langsung cek URL di address bar.
```

### 🏠 Scene 2: Masuk ke Beranda

```
6. URL-nya "/" → App.jsx bilang: "Oke, tampilkan Home.jsx!"
7. Home.jsx mulai bekerja:
   a. Pertama, dia pasang Navbar di atas (logo + menu).
   b. Lalu, dia panggil getMovies() dari api.js.
      → api.js kirim request ke server → tunggu jawaban → terima data film.
   c. Data film disimpan di state (pakai useState).
   d. Selagi data diambil, user lihat teks "Loading movies..."
```

### 🎥 Scene 3: Film Muncul di Layar

```
8. Data film sudah sampai!
   a. Hero muncul — banner besar "Duty After School" dengan tombol Mulai.
   b. Di bawahnya, Home memanggil MovieRow 4 kali:
      - "Melanjutkan Tonton" → film horizontal (poster tidur)
      - "Top Rating"         → film vertikal (poster tegak)
      - "Film Trending"      → film vertikal + badge Top 10
      - "Rilis Baru"         → film vertikal + badge Episode Baru
   c. Setiap MovieRow menampilkan carousel yang bisa di-scroll kiri/kanan.
   d. Footer muncul di paling bawah.
```

### 🃏 Scene 4: User Hover di Poster Film

```
9. User mengarahkan mouse ke poster film vertikal.
10. MovieRow mendeteksi hover → muncul HoverCard!
    - Gambar poster berganti dari vertikal (V_) ke horizontal (H_).
    - Ada tombol Play, tombol + (tambah ke watchlist), tombol Info.
    - Ada badge usia (13+), durasi (2j 33m), dan genre (Drama • Komedi).
```

### ⭐ Scene 5: User Menambahkan Film ke Watchlist

```
11. User klik tombol "+" di HoverCard.
12. HoverCard panggil fungsi addToWatchlist (yang datangnya dari App.jsx).
13. App.jsx menambahkan film ke array watchlist (useState).
14. Tombol "+" berubah menjadi "×" (tanda sudah ditambahkan).
```

### 📋 Scene 6: User Buka "Daftar Saya"

```
15. User klik "Daftar Saya" di Navbar.
16. URL berubah ke "/daftar-saya" → App.jsx render DaftarSaya.jsx.
17. DaftarSaya menerima data watchlist dari App.jsx (lewat props).
18. Film-film favorit tampil dalam format grid.
19. User bisa hover untuk lihat HoverCard → klik "×" untuk hapus dari daftar.
```

### 🔐 Scene 7: User Login/Register

```
20. User klik "Keluar" di dropdown Navbar → pindah ke "/login".
21. Login.jsx tampil: dibungkus AuthLayout (background + card transparan).
22. Di dalam card: logo Chill + judul "Masuk" + form (username, password).
23. Atau user klik "Daftar" → pindah ke "/register" (tampilan mirip, beda form).
```

---

## 🗂️ Lampiran: Struktur Folder Lengkap

```
chill-app 2/
├── index.html              ← Titik awal browser
├── .env                    ← Alamat server API
├── package.json            ← Daftar library yang dipakai
│
└── src/
    ├── main.jsx            ← Nyalakan mesin React
    ├── App.jsx             ← Otak pusat (routing + state)
    ├── index.css           ← CSS global
    ├── App.css             ← CSS khusus App
    │
    ├── pages/              ← 📄 Halaman-halaman
    │   ├── Home/
    │   │   ├── Home.jsx         ← Beranda (film-film)
    │   │   └── Home.css
    │   ├── Login/
    │   │   ├── Login.jsx        ← Halaman masuk
    │   │   └── Login.css
    │   ├── Register/
    │   │   └── Register.jsx     ← Halaman daftar
    │   ├── DaftarSaya/
    │   │   ├── DaftarSaya.jsx   ← Watchlist user
    │   │   └── DaftarSaya.css
    │   └── Playground.jsx       ← Area test developer
    │
    ├── components/         ← 🧱 Komponen reusable
    │   ├── Navbar/              ← Navigasi atas
    │   ├── Hero/                ← Banner besar
    │   ├── MovieRow/            ← Carousel film
    │   ├── HoverCard/           ← Popup detail film
    │   ├── Footer/              ← Bagian bawah
    │   ├── Layout/              ← Template auth
    │   ├── Button/              ← Tombol reusable
    │   ├── ChillLogo/           ← Logo CHILL
    │   └── Badges/              ← Badge (Episode Baru, Top 10)
    │       ├── index.js         ← Barrel export
    │       ├── EpisodeBadge.jsx
    │       └── Top10Badge.jsx
    │
    ├── services/           ← 🏭 Komunikasi server
    │   └── api.js               ← CRUD functions (axios)
    │
    └── data/               ← 📦 Data lokal/dummy
        └── movies.js            ← Katalog film hardcoded
```

---

> 💡 **Tips untuk Pemula:**
> - Untuk memahami alur, **mulai dari `App.jsx`** — di situ kamu bisa lihat semua halaman dan rute.
> - Setiap file sudah ada **komentar header** di baris paling atas yang menjelaskan tujuan, hubungan, dan logika file tersebut.
> - Jika bingung, baca komentar header terlebih dahulu sebelum membaca kodenya.
> - Pahami konsep **props** (data yang dikirim dari parent ke child) — ini adalah "benang merah" yang menghubungkan semua komponen.

---

*Dibuat otomatis oleh Antigravity AI • Februari 2026*
