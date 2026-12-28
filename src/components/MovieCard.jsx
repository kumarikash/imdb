import { Link } from "react-router-dom";
function MovieCard({ movie, isSaved, toggleWatchlist }) {

  return (
    <div className="movie-item">

      <div className="movie-image">
        <Link to={`/movies/${movie.id}`}>
          <img
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "https://placehold.co/400x600?text=No+Image"
            }
            alt={movie.title}
          />
        </Link>
      
        <div className="rating-badge">
          <span>★</span>
          {movie.vote_average?.toFixed(1) || "N/A"}
        </div>
      </div>

      <div className="movie-info">
        <Link
          to={`/movies/${movie.id}`}
          className="movie-title-link"
        >
          <h3>{movie.title}</h3>
        </Link>

        <div className="movie-bottom">
          <p className="release-date">
            {movie.release_date
              ? movie.release_date.slice(0, 4)
              : "Not available"}
          </p>

          <button
            type="button"
            className={isSaved ? "watchlist-btn saved" : "watchlist-btn"}
            onClick={() => toggleWatchlist(movie)}
          >
            {isSaved ? "✓ Saved" : "+ Watchlist"}
          </button>
        </div>
      </div>

    </div>
  );
}

export default MovieCard;
