import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./Home";
import MovieDetails from "./MovieDetails";
import Favorites from "./Favorites";
import ActorDetails from "./ActorDetails";
import NotFound from "./NotFound";
import "./App.css";

export default function App() {
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("myFavMovies")) || []
  );

  const toggleFavorite = (movie) => {
    const isFavorite = favorites.find((fav) => fav.id === movie.id);
    let newFavorites;

    if (isFavorite) {
      newFavorites = favorites.filter((fav) => fav.id !== movie.id);
    } else {
      newFavorites = [...favorites, movie];
    }

    setFavorites(newFavorites);
    localStorage.setItem("myFavMovies", JSON.stringify(newFavorites));
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home toggleFavorite={toggleFavorite} favorites={favorites} />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites favorites={favorites} toggleFavorite={toggleFavorite} />
          }
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/actor/:id" element={<ActorDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
