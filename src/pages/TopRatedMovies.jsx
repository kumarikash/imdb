import { useState, useEffect } from "react";
import { getTopRatedMovies } from "../utils/api";
import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination";

function TopRatedMovies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovies() {

      try {
        setLoading(true);
        setError("");

        const data = await getTopRatedMovies(page);

        setMovies(data.results);
        setTotalPages(data.total_pages);

      } catch {
        setError("Movies load nahi ho paayi.");
      }

      setLoading(false);
    }

    fetchMovies();

  }, [page]);

 return (
    <>
      <div className="section-header">
        <h2>Top Rated Movies</h2>
      </div>

      {loading ? (
        <p>Loading movies...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          {movies.length > 0 ? (
            <MovieList movies={movies} />
          ) : (
            <p>No movies found.</p>
          )}

          {movies.length > 0 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              setPage={setPage}
            />
          )}
        </>
      )}

    </>
  );
}

export default TopRatedMovies;
