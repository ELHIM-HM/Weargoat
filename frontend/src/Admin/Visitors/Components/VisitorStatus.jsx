import React from "react";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

function VisitorStatus({ count, isLoading }) {
  if (isLoading) return <Spinner />;

  return (
    <div className="items-center px-0 p md:py-8 text-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mx-6">
      <button className="bg-white w-full md:max-w-max rounded py-2 px-8 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block">
        <p className="text-sm md:text-[16px] font-medium">Total Visitors</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {count?.totalVisitors}
        </p>
      </button>
      <button className="bg-white w-full md:max-w-max rounded py-2 px-8 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block">
        <p className="text-sm md:text-[16px] font-medium">Total Customers</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {count?.totalCustomers}
        </p>
      </button>
      <button className="bg-white w-full md:max-w-max rounded py-2 px-3 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block">
        <p className="text-sm md:text-[16px] font-medium">
          Total of Male customers
        </p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {count?.totalMales}
        </p>
      </button>
      <button className="bg-white w-full md:max-w-max rounded py-2 px-3 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block">
        <p className="text-sm md:text-[16px] font-medium">
          Total of Female customers
        </p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {count?.totalFemales}
        </p>
      </button>
    </div>
  );
}

export default VisitorStatus;
