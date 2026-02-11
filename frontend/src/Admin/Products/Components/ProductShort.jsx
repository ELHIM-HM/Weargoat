import React from "react";
import { Link } from "react-router-dom";

function ProductShort({ onStatusClick, categorysTotal, collectionsTotal , totalProducts }) {
  return (
    <div className="mx-4 md:flex md:justify-around gap-2 flex-wrap items-center md:p-8 text-center">
      <button
        className="bg-white w-full md:max-w-max rounded py-4 px-1 md:px-10 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block my-4"
        onClick={() => onStatusClick("Categories")}
      >
        <p className="text-xl font-bold">Total Categories</p>
        <p className="my-1 text-xl font-semibold">{categorysTotal}</p>
      </button>
      <button
        className="bg-white w-full md:max-w-max rounded py-4 px-1 md:px-10 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s]  block my-4"
        onClick={() => onStatusClick("Collections")}
      >
        <p className="text-xl font-bold">Total Collections</p>
        <p className="my-1 text-xl font-semibold">{collectionsTotal}</p>
      </button>
      <Link
        to=""
        className="bg-white w-full md:max-w-max rounded py-4 px-1 md:px-10 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s]  block my-4"
      >
        <p className="text-xl font-bold">Total Products</p>
        <p className="my-1 text-xl font-semibold">{totalProducts}</p>
      </Link>
    </div>
  );
}

export default ProductShort;
