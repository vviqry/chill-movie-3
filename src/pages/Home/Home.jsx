/*
 * 📄 FILE: Home.jsx (Halaman Beranda)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Ini adalah halaman utama yang dilihat user setelah login.
 *    Menampilkan banner Hero di atas, lalu deretan film per kategori
 *    (Melanjutkan Tonton, Top Rating, Film Trending, Rilis Baru).
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - App.jsx → Me-render halaman ini saat URL-nya "/" (root).
 *    - Menerima props watchlist (addToWatchlist, removeFromWatchlist, isInWatchlist)
 *      dari App.jsx untuk fitur "Daftar Saya".
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - Navbar → Navigasi di atas halaman.
 *    - Hero → Banner besar di atas (poster film unggulan).
 *    - MovieRow → Baris-baris carousel film per kategori.
 *    - Footer → Bagian bawah halaman (link genre, bantuan, copyright).
 *    - api.js (getMovies) → Mengambil data film dari server.
 *
 * 4. Logika Utama:
 *    Saat halaman dibuka → panggil getMovies() dari api.js →
 *    simpan hasil di state "movies" → filter film berdasarkan kategori →
 *    kirim data ke masing-masing komponen MovieRow → tampilkan di layar.
 *    Jika loading, tampilkan teks loading. Jika error, tampilkan pesan error.
 */
import { useState, useEffect } from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import MovieRow from "../../components/MovieRow/MovieRow";
import Footer from "../../components/Footer/Footer";
import { getMovies } from "../../services/api";

const Home = ({ addToWatchlist, removeFromWatchlist, isInWatchlist }) => {
  // --- STATE: Data film dari API ---
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- EFFECT: Fetch data saat component mount ---
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        setError("Gagal memuat data film. Silakan coba lagi.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []); // [] = hanya run sekali saat mount

  // --- HELPER: Filter film berdasarkan kategori ---
  const getMoviesByCategory = (category) => {
    return movies.filter(movie => movie.category === category);
  };

  // --- LOADING STATE ---
  if (loading) {
    return (
      <div className="home-container">
        <Navbar />
        <div style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}>
          Loading movies...
        </div>
      </div>
    );
  }

  // --- ERROR STATE ---
  if (error) {
    return (
      <div className="home-container">
        <Navbar />
        <div style={{ color: 'red', textAlign: 'center', marginTop: '100px' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <Navbar />
      <Hero />

      <main className="home-main">
        <MovieRow
          title="Melanjutkan Tonton Film"
          movies={getMoviesByCategory('melanjutkanTonton')}
          onAddToWatchlist={addToWatchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <MovieRow
          title="Top Rating Film dan Series Hari ini"
          movies={getMoviesByCategory('topRating')}
          isVertical={true}
          onAddToWatchlist={addToWatchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <MovieRow
          title="Film Trending"
          movies={getMoviesByCategory('filmTrending')}
          isVertical={true}
          onAddToWatchlist={addToWatchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <MovieRow
          title="Rilis Baru"
          movies={getMoviesByCategory('rilisBaru')}
          isVertical={true}
          onAddToWatchlist={addToWatchlist}
          onRemoveFromWatchlist={removeFromWatchlist}
          isInWatchlist={isInWatchlist}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
