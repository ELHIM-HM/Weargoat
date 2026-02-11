import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";

function Pagination({
  paginationHandlerChange,
  view,
  viewTotalPages,
  viewData,
}) {
  const pagestoShow = 3;
  const currentPage = viewData[view].page;
  let startPage = Math.max(1, currentPage - Math.floor(pagestoShow / 2));
  let endPage = Math.min(
    viewTotalPages,
    currentPage + Math.floor(pagestoShow / 2)
  );

  if (viewTotalPages > pagestoShow && endPage - startPage + 1 < pagestoShow) {
    startPage = Math.max(1, endPage - pagestoShow + 1);
  }

  const goToPage = (page) => {
    paginationHandlerChange(view, page);
  };

  const handleArrowclick = (direction) => {
    if (direction === "left" && currentPage > 1) {
      goToPage(currentPage - 1);
    } else if (direction === "right" && currentPage < viewTotalPages) {
      goToPage(currentPage + 1);
    }
  };

  return (
    <div className="mx-4 my-4 text-right ">
      <button
        className={`py-[4px] px-3 rounded bg-white text-black border-[1px] hover:bg-transparent transition-all duration-300 hover:border-transparent  cursor-default ${
          currentPage === 1
            ? "opacity-30 cursor-default"
            : "opacity-100 cursor-pointer"
        }`}
        onClick={() => handleArrowclick("left")}
        disabled={currentPage === 1}
      >
        <FontAwesomeIcon icon={faAngleLeft} />
      </button>
      {Array.from(
        { length: endPage - startPage + 1 },
        (_, index) => startPage + index
      ).map((pageNumber) => (
        <button
          key={pageNumber}
          className={`py-[4px] px-3 rounded  border-[1px] hover:bg-transparent transition-all duration-300 hover:border-transparent ${
            currentPage === pageNumber
              ? "bg-gray-600 text-white"
              : "bg-white text-black"
          }`}
          onClick={() => goToPage(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}

      <button
        className={`py-[4px] px-3 rounded bg-white text-black border-[1px] hover:bg-transparent transition-all  duration-300 hover:border-transparent ${
          currentPage === viewTotalPages
            ? "opacity-30 cursor-default"
            : "opacity-100 cursor-pointer"
        }`}
        onClick={() => handleArrowclick("right")}
        disabled={currentPage === viewTotalPages}
      >
        <FontAwesomeIcon icon={faAngleRight} />
      </button>
    </div>
  );
}

export default Pagination;
