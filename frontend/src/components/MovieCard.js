function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <h2 className="movie-title">{movie.title}</h2>
      <p className="movie-meta">{movie.year} &bull; {movie.genre}</p>
      <p className="movie-rating">
        <span className="star">★</span> {movie.rating}
      </p>
    </div>
  );
}

export default MovieCard;
