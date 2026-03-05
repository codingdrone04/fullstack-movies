import { useState, useEffect } from 'react';
import MovieList from './components/MovieList';
import MovieFilters from './components/MovieFilters';
import AddMovieForm from './components/AddMovieForm';
import './App.css';

const API_URL = 'http://localhost:3001/api/movies';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTitle, setSearchTitle] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setMovies(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Impossible de charger les films.');
        setLoading(false);
      });
  }, []);

  const handleAddMovie = (newMovie) => {
    setMovies(prev => [...prev, newMovie]);
  };

  const genres = [...new Set(movies.map(m => m.genre))].sort();

  const filtered = movies
    .filter(m => m.title.toLowerCase().includes(searchTitle.toLowerCase()))
    .filter(m => filterGenre === '' || m.genre === filterGenre)
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'year') return b.year - a.year;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  return (
    <div className="app">
      <header className="app-header">
        <h1>Fullstack Movies</h1>
      </header>

      <main className="app-main">
        <MovieFilters
          searchTitle={searchTitle}
          setSearchTitle={setSearchTitle}
          filterGenre={filterGenre}
          setFilterGenre={setFilterGenre}
          sortBy={sortBy}
          setSortBy={setSortBy}
          genres={genres}
        />

        {loading && <p className="status">Chargement...</p>}
        {error && <p className="status error">{error}</p>}
        {!loading && !error && <MovieList movies={filtered} />}

        <AddMovieForm apiUrl={API_URL} onAdd={handleAddMovie} />
      </main>
    </div>
  );
}

export default App;
