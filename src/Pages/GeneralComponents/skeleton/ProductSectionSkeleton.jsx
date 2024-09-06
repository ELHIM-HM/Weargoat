import React from "react";

const ProductSectionSkeleton = () => {
  return (
    <section className="container mx-auto px-4 py-8 max-w-sm xs:max-w-sm sm:max-w-lg md:max-w-2xl   lg:max-w-[56rem] xl:max-w-[80%] animate-pulse">
      <div className="flex flex-col gap-4 w-full  lg:grid lg:grid-cols-7">
        {/* Image Skeleton */}
        <div className="lg:col-span-4 w-full  bg-gray-200 rounded"></div>

        {/* Content Skeleton */}
        <div className="lg:col-span-3 lg:px-4 xl:pl-12">
          {/* Title Skeleton */}
          <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>

          {/* Stock Status Skeleton */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-20 h-5 bg-gray-200 rounded"></div>
            <div className="w-10 h-5 bg-gray-200 rounded"></div>
          </div>

          {/* Price Skeleton */}
          <div className="w-1/3 h-6 bg-gray-200 rounded mb-4"></div>

          {/* Description Skeleton */}
          <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
          <div className="w-5/6 h-4 bg-gray-200 rounded mb-2"></div>
          <div className="w-4/5 h-4 bg-gray-200 rounded mb-2"></div>

          {/* Color Options Skeleton */}
          <div className="flex gap-2 mb-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>

          {/* Size Options Skeleton */}
          <div className="flex gap-2 mb-4">
            <div className="w-10 h-8 bg-gray-200 rounded"></div>
            <div className="w-10 h-8 bg-gray-200 rounded"></div>
            <div className="w-10 h-8 bg-gray-200 rounded"></div>
          </div>

          {/* Buttons Skeleton */}
          <div className="w-1/2 h-10 bg-gray-200 rounded"></div>
        </div>
      </div>
    </section>
  );
};

export default ProductSectionSkeleton;
