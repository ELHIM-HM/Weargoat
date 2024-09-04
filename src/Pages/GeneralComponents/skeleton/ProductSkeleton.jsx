import React from "react";

const ProductSkeleton = () => {
  return (
    <div className="relative group overflow-hidden shadow-2xl md:shadow-sm md:pb-6 pb-6 md:pb-0 md:hover:px-2 transition-all duration-[0.9s]">
      <div className="relative animate-pulse">
        <div className="bg-gray-300 w-full aspect-square"></div>
        <div className="absolute top-2 left-2 bg-gray-300 w-12 h-4"></div>
        <div className="absolute top-2 right-3 bg-gray-300 w-10 h-10 rounded-full"></div>
      </div>
      <div className="mt-2 text-center">
        <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto"></div>
        <div className="flex justify-center mt-2">
          <div className="h-6 w-6 bg-gray-300 rounded-full mx-1"></div>
          <div className="h-6 w-6 bg-gray-300 rounded-full mx-1"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
