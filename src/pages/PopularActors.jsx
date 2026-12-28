import { useState, useEffect } from "react";
import { getPopularActors } from "../utils/api";
import PersonCard from "../components/PersonCard";

function PopularActors() {

  const [actors, setActors] = useState([]);
  const [page, setPage] = useState(1);

  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favouriteActors")) || [];
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchActors() {
      try {
        setLoading(true);
        setError("");

        const data = await getPopularActors(page);

        setActors(data.results);

      } catch {
        setError("Actors load nahi ho paaye.");
      } finally {
        setLoading(false);
      }
    }

    fetchActors();

  }, [page]);

  function toggleFavourite(actor) {

    const alreadyAdded = favourites.some(
      (item) => item.id === actor.id
    );

    let updatedFavourites;

    if (alreadyAdded) {
      updatedFavourites = favourites.filter(
        (item) => item.id !== actor.id
      );
    } else {
      updatedFavourites = [...favourites, actor];
    }

    setFavourites(updatedFavourites);

    localStorage.setItem(
      "favouriteActors",
      JSON.stringify(updatedFavourites)
    );
  }

  if (loading) return <p>Loading actors...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="actors-page">

      <div className="section-header">
        <h2>Popular Actors</h2>
      </div>

      <div className="actor-list">

        {actors.map((actor) => {

          const isFavourite = favourites.some(
            (item) => item.id === actor.id
          );

          return (
            <PersonCard
              key={actor.id}
              person={actor}
              isFavourite={isFavourite}
              toggleFavourite={toggleFavourite}
            />
          );

        })}

      </div>

      <div className="pagination">

        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <button
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default PopularActors;
