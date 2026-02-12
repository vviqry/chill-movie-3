# Recap: Membangun Chill Movie App dari Nol 🚀

Dokumentasi ini merangkum seluruh proses pembuatan aplikasi **Chill Movie App** menggunakan React + Vite, mulai dari setup awal hingga siap deploy.

---

## 1. Setup Project React (Terminal) 💻

Kita menggunakan **Vite** karena lebih cepat dan modern dibandingkan CRA (Create React App).

### Langkah-langkah:
1.  **Buka Terminal** (Command Prompt / PowerShell / VS Code Terminal).
2.  **Jalankan perintah create project**:
    ```bash
    npm create vite@latest chill-app -- --template react
    ```
    *Note: `chill-app` adalah nama folder project.*
3.  **Masuk ke folder project**:
    ```bash
    cd chill-app
    ```
4.  **Install dependencies** (node_modules):
    ```bash
    npm install
    ```
5.  **Install Library Tambahan** (yang kita pakai di project ini):
    ```bash
    npm install react-router-dom
    ```
6.  **Jalankan Server Development**:
    ```bash
    npm run dev
    ```
    Buka `http://localhost:5173` di browser.

---

## 2. Pemetaan Struktur Project uwu 📂

Agar project rapi dan mudah dimaintain, kita membagi file ke dalam beberapa folder khusus di dalam `src/`:

```
src/
├── assets/          # Gambar, icon, file statis (contoh: logo, dummy images)
├── components/      # Komponen UI yang bisa dipakai ulang (Reusable)
│   ├── Button/      # Folder per komponen
│   │   ├── Button.jsx        # Logic/View komponen
│   │   └── Button.module.css # Styling khusus komponen ini
│   ├── Navbar/
│   ├── Hero/
│   └── ...
├── data/            # Data dummy (JSON / Array of Objects)
│   └── movies.js    # Data film
├── pages/           # Halaman utama website
│   ├── Home/
│   ├── Login/
│   ├── Register/
│   └── DaftarSaya/
├── App.jsx          # Komponen Utama (Parent) & Routing
└── main.jsx         # Entry point React ke HTML
```

---

## 3. Menghubungkan Komponen dalam Pages 🔗

React bekerja dengan konsep **Parent-Child**. Halaman (`Page`) adalah Parent yang menyusun komponen-komponen kecil (`Child`).

**Contoh: Halaman `Home.jsx`**
```jsx
// 1. Import komponen yang dibutuhkan
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import MovieRow from "../../components/MovieRow/MovieRow";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    // 2. Susun komponen seperti HTML biasa
    <div className="home-container">
      <Navbar />
      <Hero />
      
      {/* 3. Passing Props (mengirim data/setting ke component) */}
      <MovieRow title="Film Trending" />
      <MovieRow title="Rilis Baru" />
      
      <Footer />
    </div>
  );
};

export default Home;
```

---

## 4. Menggunakan `useState` (State Management) 🧠

`useState` adalah "memori" komponen. Jika data berubah, tampilan akan otomatis update.

**Contoh: Mengelola Daftar Saya (Watchlist) di `App.jsx`**

```jsx
import { useState } from "react";

function App() {
  // 1. Definisi State: [namaVariabel, fungsiPengubah] = useState(nilaiAwal)
  const [watchlist, setWatchlist] = useState([]);

  // 2. Fungsi untuk menambah data
  const addToWatchlist = (movie) => {
    // Cek apakah film sudah ada? Kalau belum, tambahkan.
    if (!watchlist.find(m => m.id === movie.id)) {
      setWatchlist([...watchlist, movie]); // Spread operator untuk update array
    }
  };

  return (
    // 3. Passing State & Fungsi ke component lain via props
    <Home watchlist={watchlist} addToWatchlist={addToWatchlist} />
  );
}
```

---

## 5. Mengambil & Menampilkan Data (Mapping) 🔄

Data disimpan di `src/data/movies.js` sebagai **Array of Objects**.

**Bentuk Data:**
```javascript
export const movies = [
  { id: 1, title: "Duty After School", image: "/images/duty.jpg" },
  { id: 2, title: "Big Hero 6", image: "/images/bighero.jpg" },
];
```

**Cara Menampilkan di Component (`MovieRow.jsx`):**
```jsx
import { movies } from "../../data/movies"; // Import datanya

const MovieRow = () => {
  return (
    <div className="row">
      {/* Function .map() untuk looping data jadi elemen HTML */}
      {movies.map((movie) => (
        <div key={movie.id} className="card">
          <img src={movie.image} alt={movie.title} />
          <h3>{movie.title}</h3>
        </div>
      ))}
    </div>
  );
};
```

---

## 6. CSS Modules (Styling) 🎨

Kita menggunakan `.module.css` agar nama class tidak bentrok antar komponen.

**Button.module.css**
```css
.btn {
  background-color: blue;
  padding: 10px;
}
```

**Button.jsx**
```jsx
// Import styles sebagai object
import styles from "./Button.module.css";

const Button = () => {
  // Panggil class pakai: styles.namaClass
  return <button className={styles.btn}>Klik Saya</button>;
};
```

---

## 7. Routing (Navigasi Halaman) 🗺️

Agar website bisa pindah halaman tanpa reload (SPA - Single Page Application).

**Setup di `App.jsx`:**
```jsx
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/daftar-saya" element={<DaftarSaya />} />
    </Routes>
  );
}
```

**Cara Link/Pindah Halaman:**
Jangan pakai `<a href="...">` (itu bikin reload), tapi pakai `<Link>`:
```jsx
import { Link } from "react-router-dom";

<Link to="/login">Masuk</Link>
```

---

## 8. Build & Deploy 🚀

Saat coding selesai, kita harus mengubah kode React menjadi file statis (HTML/CSS/JS) agar bisa di-hosting.

1.  **Build Project**:
    ```bash
    npm run build
    ```
    Ini akan membuat folder `dist/` berisi file hasil kompilasi.

2.  **Setup Netlify (Optional)**:
    Untuk mengatasi masalah refresh (404 Not Found), buat file `public/_redirects`:
    ```
    /* /index.html 200
    ```

3.  **Upload ke Hosting**:
    Folder `dist/` itulah yang di-upload ke Netlify/Vercel/GitHub Pages.

---

**Selamat! Kamu sudah memahami alur lengkap pembuatan aplikasi React.** 🎉
