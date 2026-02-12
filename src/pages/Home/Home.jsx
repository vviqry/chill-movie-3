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
