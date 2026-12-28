import { Link } from "react-router-dom";
function PersonCard({ person, isFavourite, toggleFavourite }) {
 return (
    <div className="actor-card">

      <Link to={`/actors/${person.id}`}>
        <img
          src={
            person.profile_path
              ? `https://image.tmdb.org/t/p/w500${person.profile_path}`
              : "https://placehold.co/400x500?text=No+Image"
          }
          alt={person.name}
        />
      </Link>

      <div className="actor-info">
        <div className="actor-name-row">

          <h3>{person.name}</h3>

          <button
            type="button"
            className={isFavourite ? "actor-heart active" : "actor-heart"}
            onClick={() => toggleFavourite(person)}
          >
            {isFavourite ? "♥" : "♡"}
          </button>

        </div>
      </div>

    </div>
  );
}

export default PersonCard;
