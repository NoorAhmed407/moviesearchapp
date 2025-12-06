import React, { memo, useCallback } from "react";
import type { MovieItem } from "../utils/types";
import { useFavorites } from "../context/FavoritesContext";


interface MovieProps {
    movie: MovieItem
}

const MovieCard: React.FC<MovieProps> = ({movie}) => {
    const {imdbID, Title, Poster, Plot} = movie;
    const {addToFavorites, isFavorite, removeFromFavorites} = useFavorites();


    const handleFavoriteClick = useCallback(() => {
        if(isFavorite(imdbID)){
            removeFromFavorites(imdbID);
        } else {
            addToFavorites(movie);
        }
    }, [imdbID, isFavorite, removeFromFavorites, addToFavorites, movie]);
    
    return (
        <li className="p-4 border rounded shadow-sm hover:shadow-md transition-shadow">
            {/* heart icon */}
            <svg onClick={handleFavoriteClick} xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 m-3 text-red-500 float-right cursor-pointer" fill={isFavorite(movie?.imdbID) ? 'red' : "none"} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <div className="flex justify-between">
                <div>
                    <h3 className="text-lg font-bold">{Title}</h3>
                    <p className="text-gray-600 max-w-4xl ">{Plot}</p>
                </div>
                <img src={`${Poster}`} alt={Title} className="mt-2 w-32 h-32 object-cover rounded" />
            </div>
          </li>
    );

}

export default memo(MovieCard);