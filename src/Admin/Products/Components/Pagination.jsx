import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";

function Pagination() {
  return (
    <div className="mx-4 my-4 text-right ">
      <button className="py-[4px] px-3 rounded bg-white text-black border-[1px] hover:bg-transparent transition-all duration-300 hover:border-transparent opacity-30 cursor-default">
        <FontAwesomeIcon icon={faAngleLeft} />
      </button>
      <button className="py-[4px] px-3 rounded bg-white text-black border-[1px] hover:bg-transparent transition-all duration-300 hover:border-transparent shadow-lg">1</button>
      <button className="py-[4px] px-3 rounded bg-white text-black border-[1px] hover:bg-transparent transition-all duration-300 hover:border-transparent shadow-lg">2</button>
      <button className="py-[4px] px-3 rounded bg-white text-black border-[1px] hover:bg-transparent transition-all duration-300 hover:border-transparent shadow-lg">
        <FontAwesomeIcon icon={faAngleRight} />
      </button>
    </div>
  );
}

export default Pagination;
