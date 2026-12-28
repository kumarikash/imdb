import { useState, useEffect } from "react";
import { getPopularMovies, searchMovies } from "../utils/api";
import SearchBar from "../components/searchbar";
import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination"; 

function PopularMovies() {

  const [movies, setMovies] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchMovies() {

      try {
        setLoading(true);
        setError("");

        let data;

        if (search) {
          data = await searchMovies(search, page);
        } else {
          data = await getPopularMovies(page);
        }

        setMovies(data.results);
        setTotalPages(data.total_pages);

      } catch {
        setError("Movies load nahi ho paayi.");
      }

      setLoading(false);
    }

    fetchMovies();

  }, [page, search]);


  function handleSearch() {
    setPage(1);
    setSearch(searchInput.trim());
  }


  return (
    <>
      <div className="section-header">

        <h2>
          {search ? "Search Results" : "Popular Movies"}
        </h2>

        <SearchBar
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          handleSearch={handleSearch}
        />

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

export default PopularMovies;
