import React, { useCallback } from "react";
import { API_URL } from "../utils/constants";
import { type ErrorResponse, type MovieItem } from "../utils/types";
import { toast } from "react-toastify";

const useSearchMovies = () => {
    const [searchQuery, setSearchQuery] = React.useState("");
    const [results, setResults] = React.useState<MovieItem[] | ErrorResponse | null>(null);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSearchSubmit = useCallback( async () => {
        setLoading(true);
        setError(null);
        setResults(null);
        try{
            if(!searchQuery){
                setLoading(false);
                return toast.error("Please enter a search query");
            }
            const response = await fetch(API_URL + `t=${searchQuery}`);
            setLoading(false);
            if(!response.ok){
                throw new Error("Api Failed");
            }
            const data: MovieItem = await response.json();
            data?.Error ? setError(data.Error) :  setResults([data]);
        } 
        catch(error){
            setLoading(false);
            setError("An unknown error occurred");
            console.error("Error fetching search results:", error);
        }
        
     },[searchQuery, setLoading, setError, setResults]);

    return {
        results,
        setResults,
        searchQuery,
        setSearchQuery,
        loading,
        error,
        handleSearchSubmit
    };
}

export default useSearchMovies;