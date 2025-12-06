import React, { useMemo } from "react";
import MovieList from "../components/MovieList";
import { useFavorites } from "../context/FavoritesContext";


const Favorites: React.FC = () => {
    const {favorites} = useFavorites();
    const favoritesArray = useMemo(() => Object.values(favorites), [favorites]);
    
  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Your Favorite Listings</h2>
      {/* Favorite listings content goes here */}
      <MovieList results={favoritesArray} />

    </div>
  )
}

export default Favorites;