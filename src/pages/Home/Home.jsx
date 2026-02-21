
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import MovieRow from "../../components/MovieRow/MovieRow";
import Footer from "../../components/Footer/Footer";
import MovieSkeleton from "../../components/MovieSkeleton/MovieSkeleton";
import { useMovies } from "../../hooks/useMovies";

const Home = () => {
  
  const { loading, error, getMoviesByCategory } = useMovies();

  if (loading) {
    return (
      <div className="home-container">
        <Navbar />
        <div style={{ marginTop: '80px' }}>
          <MovieSkeleton />                    
          <MovieSkeleton isVertical={true} />   
          <MovieSkeleton isVertical={true} />   
          <MovieSkeleton isVertical={true} />   
        </div>
      </div>
    );
  }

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
        />

        <MovieRow
          title="Top Rating Film dan Series Hari ini"
          movies={getMoviesByCategory('topRating')}
          isVertical={true}
        />

        <MovieRow
          title="Film Trending"
          movies={getMoviesByCategory('filmTrending')}
          isVertical={true}
        />

        <MovieRow
          title="Rilis Baru"
          movies={getMoviesByCategory('rilisBaru')}
          isVertical={true}
        />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
