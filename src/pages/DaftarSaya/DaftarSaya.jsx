/*
 * 📄 FILE: DaftarSaya.jsx (Halaman Daftar Film Favorit)
 * ──────────────────────────────────────────────────
 * 1. Tujuan File:
 *    Menampilkan halaman "Daftar Saya" — koleksi film yang sudah
 *    ditambahkan user ke watchlist. Film ditampilkan dalam format grid.
 *    Jika belum ada film, tampilkan pesan kosong.
 *
 * 2. Interaksi Masuk (Siapa yang memanggil file ini?):
 *    - App.jsx → Me-render halaman ini saat URL-nya "/daftar-saya".
 *    - Menerima props: watchlist (array film), addToWatchlist,
 *      removeFromWatchlist, isInWatchlist dari App.jsx.
 *
 * 3. Interaksi Keluar (File ini memanggil apa saja?):
 *    - Navbar → Navigasi di atas.
 *    - Footer → Bagian bawah halaman.
 *    - EpisodeBadge & Top10Badge → Lencana/badge kecil di poster film.
 *    - HoverCard → Kartu popup yang muncul saat hover di poster film.
 *
 * 4. Logika Utama:
 *    Terima data watchlist dari props → jika kosong, tampilkan pesan →
 *    jika ada, tampilkan grid poster film → saat mouse hover di poster,
 *    tampilkan HoverCard dengan info detail dan tombol hapus dari daftar.
 */
import './DaftarSaya.css';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { EpisodeBadge, Top10Badge } from '../../components/Badges';
import HoverCard from '../../components/HoverCard/HoverCard';
import { useState } from 'react';

const DaftarSaya = ({ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }) => {
  const [hoveredMovieId, setHoveredMovieId] = useState(null);

  const handleMouseEnter = (movieId) => {
    setHoveredMovieId(movieId);
  };

  const handleMouseLeave = () => {
    setHoveredMovieId(null);
  };

  return (
    <div className="daftar-saya-page">
      <Navbar />
      
      <main className="daftar-saya-main">
        <h1 className="daftar-saya-title">Daftar Saya</h1>
        
        {watchlist.length === 0 ? (
          <div className="daftar-saya-empty">
            <p>Belum ada film di daftar kamu.</p>
            <p>Tambahkan film dengan klik tombol + pada film yang kamu suka!</p>
          </div>
        ) : (
          <div className="daftar-saya-grid">
            {watchlist.map((movie) => (
              <div 
                key={movie.id} 
                className="daftar-saya-card"
                onMouseEnter={() => handleMouseEnter(movie.id)}
                onMouseLeave={handleMouseLeave}
              >
                <img 
                  src={movie.image} 
                  alt={movie.title} 
                  className="daftar-saya-image"
                  loading="lazy"
                />
                
                {movie.isNewEpisode && (
                  <div className="daftar-saya-episode-badge">
                    <EpisodeBadge />
                  </div>
                )}
                
                {movie.isTop10 && (
                  <div className="daftar-saya-top10-badge">
                    <Top10Badge />
                  </div>
                )}

                {hoveredMovieId === movie.id && (
                  <HoverCard 
                    movie={movie}
                    onMouseLeave={handleMouseLeave}
                    onAddToWatchlist={addToWatchlist}
                    onRemoveFromWatchlist={removeFromWatchlist}
                    isInWatchlist={isInWatchlist}
                    isWatchlistRow={true}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default DaftarSaya;
