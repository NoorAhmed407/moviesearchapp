export interface MovieItem {
    imdbID: string;
    Title: string;
    Plot: string;
    Poster: string;
    Error?: string;
}

export interface Favorites {
    [key: string]: MovieItem;
}


export interface ErrorResponse {
    Response: "False";
    Error: string;
}