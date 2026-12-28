import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getActorDetails, getActorCredits } from "../utils/api";

function ActorDetails() {
   const { id } = useParams();
    const [actor, setActor] = useState(null);
    const [credits, setCredits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

  useEffect(() => {

    async function fetchActorDetails() {
      try {
        setLoading(true);
        setError("");

        const actorData = await getActorDetails(id);
        const creditsData = await getActorCredits(id);

        setActor(actorData);
        setCredits(creditsData.cast || []);

      } catch {
        setError("Actor details load nahi ho paayi.");
      } finally {
        setLoading(false);
      }

    }

    fetchActorDetails();

  }, [id]);

  if (loading) return <p>Loading actor details...</p>;

  if (error) return <p>{error}</p>;

  if (!actor) return <p>Actor not found.</p>;

  const imageBase = "https://image.tmdb.org/t/p/w500";

  return (

    <div className="actor-details">  

      <section className="actor-profile">

        <div className="actor-profile-image">

          <img
            src={
              actor.profile_path
                ? `${imageBase}${actor.profile_path}`
                : "https://placehold.co/400x500?text=No+Image"
            } 
            alt={actor.name}
          />

        </div>

        <div className="actor-profile-info">

          <h1>{actor.name}</h1>

          <p>
            <strong>Known For:</strong>{" "}
            {actor.known_for_department || "Not available"}
          </p>

          <p>
            <strong>Birthday:</strong>{" "}
            {actor.birthday || "Not available"}
          </p>

          <p>
            <strong>Place of Birth:</strong>{" "}
            {actor.place_of_birth || "Not available"}
          </p>

          <h2>Biography</h2>

          <p>
            {actor.biography || "Biography not available."}
          </p>

        </div>

      </section>

   <section className="actor-movies">

        <h2>Movies & TV Shows</h2>

        <div className="actor-movie-list">

          {credits.length > 0 ? (

            credits
              .filter((item) => item.poster_path)
              .sort((a, b) => b.popularity - a.popularity)
              .slice(0, 20)
              .map((item) => (

                <div className="actor-movie-card" key={`${item.id}-${item.credit_id}`}>

                  <Link to={`/movies/${item.id}`}>

                    <img
                      src={`${imageBase}${item.poster_path}`}
                      alt={item.title || item.name}
                    />

                  </Link>

                  <h3>{item.title || item.name}</h3>

                  <p>
                    {item.character
                      ? `As ${item.character}`
                      : "Role not available"}
                  </p>

                  <p>
                    {item.release_date?.slice(0, 4) ||
                      item.first_air_date?.slice(0, 4) ||
                      "Year unavailable"}
                  </p>

                </div>

              ))

          ) : (

            <p>No movies or TV shows available.</p>

          )}

        </div>

      </section>

    </div>

  );

}
export default ActorDetails;