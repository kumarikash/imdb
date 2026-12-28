import { useState } from "react";
import MovieCard from "../components/MovieCard";

function Watchlist() {

  const [watchlist, setWatchlist] = useState(() => {
    return JSON.parse(localStorage.getItem("watchlist")) || [];
  });

  function removeMovie(id) {

    const updatedWatchlist = watchlist.filter(
      (movie) => movie.id !== id
    );

    setWatchlist(updatedWatchlist);

    localStorage.setItem(
      "watchlist",
      JSON.stringify(updatedWatchlist)
    );

  }

  return (

    <div>

      <div className="section-header">
        <h2>My Watchlist</h2>
      </div>

      {watchlist.length > 0 ? (

        <div className="movie-list">

          {watchlist.map((movie) => (

            <MovieCard
              key={movie.id}
              movie={movie}
              isSaved={true}
              toggleWatchlist={() => removeMovie(movie.id)}
            />

          ))}

        </div>

      ) : (

        <p>Your Watchlist is empty.</p>

      )}

    </div>

  );

}

export default Watchlist;
