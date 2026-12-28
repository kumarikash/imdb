import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PopularMovies from "./pages/PopularMovies";
import TopRatedMovies from "./pages/TopRatedMovies";
import Watchlist from "./pages/Watchlist";
import MovieDetails from "./pages/MovieDetails";
import PopularActors from "./pages/PopularActors";
import FavouriteActors from "./pages/FavouriteActors";
import ActorDetails from "./pages/ActorDetails";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <div className="app">

        <Navbar />

        <main className="container">

          <Routes>

            <Route path="/" element={<PopularMovies />} />

            <Route path="/top-rated" element={<TopRatedMovies />} />

            <Route path="/watchlist" element={<Watchlist />} />

            <Route path="/movies/:id" element={<MovieDetails />} />

            <Route path="/popular-actors" element={<PopularActors />} />  

            <Route path="/favourite-actors" element={<FavouriteActors />} />  

            <Route path="/actors/:id" element={<ActorDetails />} />
            
          </Routes>

        </main>

      </div>

    </BrowserRouter>

  );

}

export default App;
