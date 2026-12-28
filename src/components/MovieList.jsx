import { useState } from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies }) {

  const [watchlist, setWatchlist] = useState(() => {
    return JSON.parse(localStorage.getItem("watchlist")) || [];
  });

  function toggleWatchlist(movie) {

    let updatedWatchlist;

    const alreadyAdded = watchlist.some(
      (item) => item.id === movie.id
    );

    if (alreadyAdded) {
      updatedWatchlist = watchlist.filter(
        (item) => item.id !== movie.id
      );
    } else {
      updatedWatchlist = [...watchlist, movie];
    }

    setWatchlist(updatedWatchlist);

    localStorage.setItem(
      "watchlist",
      JSON.stringify(updatedWatchlist)
    );
  }

  return (
    <div className="movie-list">

      {movies.map((movie) => {

        const isSaved = watchlist.some(
          (item) => item.id === movie.id
        );

        return (
          <MovieCard
            key={movie.id}
            movie={movie}
            isSaved={isSaved}
            toggleWatchlist={toggleWatchlist}
          />
        );

      })}

    </div>
  );
}

export default MovieList;
