import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import Showing from "./Showing";

const SearchBar = ({
  products,
  currentPage,
  totalProducts,
  searchQuery,
  setSearchQuey,
}) => {
  return (
    <div className="flex items-center w-full mx-2 py-2 text-slate-900">
      <p className="mr-1 text-[10px] hidden sm:block sm:text-sm font-semibold">
        Search:
      </p>
      <label
        htmlFor="search-input"
        className="relative flex items-center w-[80px] sm:w-[100px] md:w-[200px]"
      >
        <input
          id="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuey(e.target.value)}
          type="search"
          aria-label="Search"
          className="border-[1px] h-6 rounded bg-transparent w-full outline-none pl-2 pr-6"
        />
        <FontAwesomeIcon
          icon={faSearch}
          className="absolute right-2 text-sm cursor-pointer"
        />
      </label>
      <div
        className="text-[10px] md:text-sm opacity-90 ml-3 whitespace-nowrap"
        aria-live="polite"
      >
        <Showing
          currentPage={currentPage}
          currentData={products}
          totalData={totalProducts}
        />
      </div>
    </div>
  );
};

export default SearchBar;
