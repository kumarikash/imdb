import { NavLink } from "react-router-dom";
function Navbar() {
 return (
       <nav className="navbar">
       <h1 className="logo">IMDb Clone</h1>
        <div className="nav-links">

          <NavLink to="/">
            Popular Movies
          </NavLink>

          <NavLink to="/top-rated">
            Top Rated Movies
          </NavLink>

          <NavLink to="/popular-actors">
            Popular Actors
          </NavLink>

          <NavLink to="/favourite-actors">
            Favourite Actors
          </NavLink>

          <NavLink to="/watchlist">
            Watchlist
          </NavLink>

        </div>

      </nav>

    );

  }
 export default Navbar;
