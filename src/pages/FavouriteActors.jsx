import { useState } from "react";
import PersonCard from "../components/PersonCard";

function FavouriteActors() {

  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favouriteActors")) || [];
  });

  function toggleFavourite(actor) {

    const updatedFavourites = favourites.filter(
      (item) => item.id !== actor.id
    );

    setFavourites(updatedFavourites);

    localStorage.setItem(
      "favouriteActors",
      JSON.stringify(updatedFavourites)
    );
  }

  return (
    <div className="actors-page">
     <div className="section-header">
        <h2>Favourite Actors</h2>
      </div>

      {favourites.length === 0 ? (
       <p className="empty-message">
          You haven't added any favourite actors yet.
        </p>

      ) : (

        <div className="actor-list">
          {favourites.map((actor) => (
           <PersonCard
              key={actor.id}
              person={actor}
              isFavourite={true}
              toggleFavourite={toggleFavourite}
            />

          ))}

        </div>

      )}

    </div>
  );
}

export default FavouriteActors;