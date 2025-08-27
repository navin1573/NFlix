import { memo, useEffect, useState } from 'react';
import hero from './assets/10925193.jpg';
import MovieCard from './components/MovieCard';
import Spinner from './components/Spinner';
import Search from './components/Search';
import { useDebounce } from 'react-use';

const URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movie, setMovie] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [debouncedSearchTerm,setDebouncedSearchTerm] = useState('');
  useDebounce( () => setDebouncedSearchTerm(searchTerm),500,[searchTerm])

  const fetchMovies = async ( query='') => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const endpoint = query? `${URL}/search/movie?query=${encodeURIComponent(query)}`
      :`${URL}/discover/movie?sort_by=popularity.desc&with_original_language=ta`;
      const response = await fetch(endpoint, API_OPTIONS);
      if (!response.ok) {
        throw new Error('Failed to fetch Movies');
      }
      const data = await response.json();
      if (!data.results || !Array.isArray(data.results || data.results.length === 0 )) {
        setErrorMessage(data.Error || 'Failed to fetch Movies');
        setMovie([]);
        return;
      }
      setMovie(data.results );
    } catch (error) {
      console.log(error);
      setErrorMessage("Error fetching movies.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <div className="min-h-screen w-full bg-black relative">

      {/* Black Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: "#000000",
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px),
            radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px, 20px 20px, 20px 20px",
          backgroundPosition: "0 0, 0 0, 0 0",
        }}
      />

      {/* Content wrapper above background */}
      <div className="relative z-10 pattern p-20 border-white">

        {/* Top hatch divider */}
        <div className="bg-hatch h-10 border-y [border-color:hsla(0,0%,100%,0.336)]"></div>

        {/* Header with background image */}
        <header
          className="relative text-white text-4xl flex justify-center items-center p-16 min-h-[400px] bg-cover bg-center"
          style={{ backgroundImage: `url(${hero})` }}
        >
          <h1 className="relative inline-block text-5xl rounded-md px-2 py-1 text-center">
            Find <span>Movies</span> You'll Enjoy Without Hassle
          </h1>
        </header>

        {/* Bottom hatch divider */}
        <div className="bg-hatch h-10 border-y [border-color:hsla(0,0%,100%,0.336)]"></div>

        {/* Search bar */}
        <div className="flex justify-center items-center my-6">
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        {/* Movies section */}
        <section className="all-movies p-g">
          <h2 className="text-2xl text-white mb-4">All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
            <p className='text-red-600'>{errorMessage}</p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {movie.map((movie) => (
                <MovieCard key={movie.id} movie={movie} IMAGE_URL={IMAGE_URL} />
              ))}
            </ul>
          )}

        </section>
      </div>
    </div>
  );
};

export default memo(App);
