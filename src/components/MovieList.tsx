import React, { memo } from "react";
import MovieCard from "./MovieCard";
import type { ErrorResponse, MovieItem } from "../utils/types";


interface MovieListProps {
    results: MovieItem[] | ErrorResponse | null;
}

const MovieList: React.FC<MovieListProps> = ({results}) => {
  return (
    <div className="p-4">
      <ul className="space-y-2">
        {Array.isArray(results) && results?.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
      </ul>
    </div>
  );
}

export default memo(MovieList);