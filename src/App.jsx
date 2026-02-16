/*
 * 📄 FILE: App.jsx
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    File ini adalah "otak pusat" atau "manajer utama" dari seluruh aplikasi.
 *    Tugasnya ada dua:
 *    a) Mengatur ROUTING → menentukan halaman apa yang tampil berdasarkan URL.
 *    b) Mengelola STATE WATCHLIST → menyimpan daftar film favorit user secara global
 *       (supaya data watchlist bisa diakses dari halaman Home maupun DaftarSaya).
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - main.jsx → File ini di-render oleh main.jsx sebagai komponen utama.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - Home.jsx → Halaman utama (beranda) yang menampilkan film-film.
 *    - Login.jsx → Halaman login.
 *    - Register.jsx → Halaman daftar akun baru.
 *    - DaftarSaya.jsx → Halaman daftar film favorit user.
 *    - Playground.jsx → Halaman test komponen (untuk developer).
 *
 * 4. Logika Utama:
 *    Simpan data watchlist di useState → buat fungsi add/remove/cek watchlist →
 *    kirim fungsi-fungsi itu sebagai props ke halaman Home dan DaftarSaya →
 *    atur routing (URL "/" = Home, "/login" = Login, dst).
 */
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import Home from "./pages/Home/Home.jsx";
import DaftarSaya from "./pages/DaftarSaya/DaftarSaya.jsx";
import Playground from "./pages/Playground.jsx";

function App() {
  const [watchlist, setWatchlist] = useState([]);

  const addToWatchlist = (movie) => {
    if (!watchlist.find(m => m.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter(m => m.id !== id));
  };

  const isInWatchlist = (id) => watchlist.some(m => m.id === id);

  const watchlistProps = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist
  };

  return (
    <Routes>
      <Route path="/" element={<Home {...watchlistProps} />} />
      <Route path="/daftar-saya" element={<DaftarSaya {...watchlistProps} />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/test" element={<Playground />} />
    </Routes>
  );
}

export default App;

