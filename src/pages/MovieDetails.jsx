import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../utils/api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTrailer, setShowTrailer] = useState(false);
  const [watchlist, setWatchlist] = useState(() => {
    return JSON.parse(localStorage.getItem("watchlist")) || [];
  });

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        setError("");
        setShowTrailer(false);
        const movieData = await getMovieDetails(id);
        setMovie(movieData);
      } catch {
        setError("Movie details load nahi ho paayi.");
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [id]);

  function toggleWatchlist() {
    const alreadyAdded = watchlist.some((item) => item.id === movie.id);
    const updatedWatchlist = alreadyAdded
      ? watchlist.filter((item) => item.id !== movie.id)
      : [...watchlist, movie];

    setWatchlist(updatedWatchlist);
    localStorage.setItem("watchlist", JSON.stringify(updatedWatchlist));
  }

  if (loading) return <p>Loading movie details...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return <p>Movie not found.</p>;

  const trailer =
    movie.videos?.results?.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official
    ) ||
    movie.videos?.results?.find(
      (video) => video.site === "YouTube" && video.type === "Trailer"
    );
  const director = movie.credits?.crew?.find(
    (person) => person.job === "Director"
  );
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const reviews = movie.reviews?.results || [];
  const recommendations = movie.recommendations?.results?.slice(0, 10) || [];
  const isSaved = watchlist.some((item) => item.id === movie.id);
  const imageBase = "https://image.tmdb.org/t/p/w500";
  const backdropBase = "https://image.tmdb.org/t/p/original";

  return (
    <div className="movie-details">
      <div
        className="movie-hero"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.95)), url(${backdropBase}${movie.backdrop_path})`
            : "none",
        }}
      >
        <div className="hero-content">
          <div className="hero-poster">
            <img
              src={
                movie.poster_path
                  ? `${imageBase}${movie.poster_path}`
                  : "https://placehold.co/400x600?text=No+Image"
              }
              alt={movie.title}
            />
          </div>

          <div className="hero-info">
            <h1>
              {movie.title}
              <span>
                ({movie.release_date ? movie.release_date.slice(0, 4) : "N/A"})
              </span>
            </h1>
            <p className="hero-meta">
              {movie.release_date || "Release date unavailable"} •{" "}
              {movie.runtime ? `${movie.runtime} min` : "Runtime unavailable"} •{" "}
              {movie.genres?.map((genre) => genre.name).join(", ")}
            </p>
            <div className="hero-rating">
              <span>★</span>
              {movie.vote_average?.toFixed(1) || "N/A"}
              <small>({movie.vote_count} votes)</small>
            </div>
            <h3>Overview</h3>
            <p className="hero-overview">
              {movie.overview || "No overview available."}
            </p>
            <div className="hero-buttons">
              <button
                type="button"
                className="details-watchlist-btn"
                onClick={toggleWatchlist}
              >
                {isSaved ? "✓ In Watchlist" : "+ Add to Watchlist"}
              </button>
              {trailer && (
                <button
                  type="button"
                  className="trailer-btn"
                  onClick={() => setShowTrailer(true)}
                >
                  ▶ Watch Trailer
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="details-section story-section">
        <p className="section-label">THE STORY</p>
        <h2>Overview</h2>
        <p className="story-overview">
          {movie.overview || "No overview available."}
        </p>
        {trailer ? (
          <div
            className="trailer-thumbnail"
            onClick={() => setShowTrailer(true)}
          >
            <img
              src={`https://img.youtube.com/vi/${trailer.key}/hqdefault.jpg`}
              alt="Movie Trailer"
            />
            <button type="button">▶</button>
            <div className="trailer-caption">
              <h3>Final Trailer</h3>
              <p>PLAY OFFICIAL TRAILER</p>
            </div>
          </div>
        ) : (
          <p>Trailer not available.</p>
        )}
      </section>

      <section className="details-section">
        <h2>Movie Information</h2>
        <div className="movie-info-grid">
          <div className="info-card">
            <h4>Original Language</h4>
            <p>{movie.original_language?.toUpperCase() || "N/A"}</p>
          </div>
          <div className="info-card">
            <h4>Budget</h4>
            <p>
              {movie.budget ? `$${movie.budget.toLocaleString()}` : "Not available"}
            </p>
          </div>
          <div className="info-card">
            <h4>Box Office</h4>
            <p>
              {movie.revenue ? `$${movie.revenue.toLocaleString()}` : "Not available"}
            </p>
          </div>
          <div className="info-card">
            <h4>Status</h4>
            <p>{movie.status || "N/A"}</p>
          </div>
          <div className="info-card">
            <h4>Director</h4>
            <p>{director?.name || "Not available"}</p>
          </div>
          <div className="info-card">
            <h4>Release Date</h4>
            <p>{movie.release_date || "N/A"}</p>
          </div>
        </div>
      </section>

     <section className="details-section">
  <h2>Top Cast</h2>

  {cast.length > 0 ? (

    <div className="cast-list">

      {cast.map((actor) => (

        <div className="cast-card" key={actor.id}>

          <img
            src={
              actor.profile_path
                ? `${imageBase}${actor.profile_path}`
                : "https://placehold.co/200x250?text=No+Image"
            }
            alt={actor.name}
          />

          <div className="cast-info">

            <h4>{actor.name}</h4>

            <p>
              {actor.character || "Unknown Character"}
            </p>

          </div>

        </div>

      ))}

    </div>

  ) : (

    <p>Cast information not available.</p>

  )}

</section>

      <section className="details-section">
        <h2>User Reviews</h2>
        {reviews.length > 0 ? (
          <div className="reviews-list">
            {reviews.slice(0, 5).map((review) => (
              <div className="review-card" key={review.id}>
                <h3>{review.author}</h3>
                <p className="review-date">
                  {new Date(review.created_at).toLocaleDateString()}
                </p>
                {review.author_details?.rating != null && (
                  <p className="review-rating">
                    ★ {review.author_details.rating}/10
                  </p>
                )}
                <p className="review-content">{review.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No user reviews available.</p>
        )}
      </section>

      <section className="details-section">
        <h2>You Might Also Like</h2>
        {recommendations.length > 0 ? (
          <div className="recommendation-list">
            {recommendations.map((item) => (
              <div className="recommendation-card" key={item.id}>
                <Link to={`/movies/${item.id}`}>
                  <img
                    src={
                      item.poster_path
                        ? `${imageBase}${item.poster_path}`
                        : "https://placehold.co/400x600?text=No+Image"
                    }
                    alt={item.title}
                  />
                </Link>
                <h4>{item.title}</h4>
                <p>★ {item.vote_average?.toFixed(1) || "N/A"}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No recommendations available.</p>
        )}
      </section>

      {showTrailer && trailer && (
        <div
          className="trailer-modal"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="trailer-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="trailer-modal-header">
              <h3>Watch trailer</h3>
              <button
                type="button"
                onClick={() => setShowTrailer(false)}
              >
                ×
              </button>
            </div>
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={`${movie.title} Trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieDetails;
