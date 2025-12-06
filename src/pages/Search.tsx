import React from 'react';
import SearchField from '../components/SearchField';
import MovieList from '../components/MovieList';
import useSearchMovies from '../hooks/useSearchMovies';
import { TailSpin } from 'react-loader-spinner'



const Search: React.FC = () => {
  const { results, searchQuery, error, loading, setSearchQuery, handleSearchSubmit } = useSearchMovies();

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Search Listings</h2>
      <SearchField searchValue={searchQuery} onSearchChange={setSearchQuery} onSearchSubmit={handleSearchSubmit} />
      <h2 className="text-xl font-semibold mb-4">Here are the results of your search</h2>
      {error && <h1 className="text-red-500">{error}</h1>}
      {loading && ( <div className='mx-auto w-fit'>
          <TailSpin
            height="30"
            width="30"
            color="red"
            ariaLabel="tail-spin-loading"
            visible={loading}
          /> </div>)}
        <MovieList results={results} />
    </div>
  )
}

export default Search;