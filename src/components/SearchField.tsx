import React, { memo } from "react";


interface SearchFieldProps {
    searchValue: string;
    onSearchChange: (value: string) => void;
    onSearchSubmit: () => void;
}


const SearchField: React.FC<SearchFieldProps> = ({searchValue, onSearchChange, onSearchSubmit}) => {
    return (
        <div className="max-w-md mx-auto flex justify-around">
        <input
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            type="text"
            placeholder="Search for Movies..."
            className="w-full p-2 border border-gray-300 rounded-md"
        />
        <button onClick={onSearchSubmit} className="ml-2 px-4 py-2 cursor-pointer bg-red-400 text-white rounded-md hover:bg-amber-500">
            Search
        </button>
      </div>
    );

};

export default memo(SearchField);
