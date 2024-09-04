import React from "react";
import { useGetOrdersStateCountQuery } from "../../api/orders/ordersApiSlice";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

function OrderStatus({ onStatusClick }) {
  const { data, isError, isLoading } = useGetOrdersStateCountQuery();

  if (isLoading) return <Spinner />;

  return (
    <div className="flex md:flex-row gap-0 md:justify-around flex-wrap items-center px-0 p md:py-8 md:px-6 text-center w-full">
      <button
        className="bg-white w-full md:max-w-max rounded py-2 mx-2 px-4 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block my-2"
        onClick={() => onStatusClick("Pending")}
      >
        <p className="text-sm md:text-lg font-medium">Total Pending Orders</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {data.stateCounts.pending.count}
        </p>
        <p className="text-sm font-bold">
          {data.stateCounts.pending.totalValue}DH
        </p>
      </button>
      <button
        className="bg-white w-full md:max-w-max rounded py-2 mx-2 px-4 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block my-2"
        onClick={() => onStatusClick("Approved")}
      >
        <p className="text-sm md:text-lg font-medium">Total Approved Orders</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {data.stateCounts.approved.count}
        </p>
        <p className="text-sm font-bold">
          {data.stateCounts.approved.totalValue}DH
        </p>
      </button>
      <button
        className="bg-white w-full md:max-w-max rounded py-2 mx-2 px-4 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block my-2"
        onClick={() => onStatusClick("Rejected")}
      >
        <p className="text-sm md:text-lg font-medium">Total Rejected Orders</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {data.stateCounts.rejected.count}
        </p>
        <p className="text-sm font-bold">
          {data.stateCounts.rejected.totalValue}Dh
        </p>
      </button>
      <button
        className="bg-white w-full md:max-w-max rounded py-2 mx-2 px-4 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block my-2"
        onClick={() => onStatusClick("Shipped")}
      >
        <p className="text-sm md:text-lg font-medium">Total Shipped Orders</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {data.stateCounts.shipped.count}
        </p>
        <p className="text-sm font-bold">
          {data.stateCounts.shipped.totalValue}Dh
        </p>
      </button>
      <button
        className="bg-white w-full md:max-w-max rounded py-2 mx-2 px-4 md:hover:shadow-xl md:hover:scale-105 transition-all duration-[0.9s] block my-2"
        onClick={() => onStatusClick("Returned")}
      >
        <p className="text-sm md:text-lg font-medium">Total Returned Orders</p>
        <p className="my-1 text-md md:text-xl font-semibold">
          {data.stateCounts.returned.count}
        </p>
        <p className="text-sm font-bold">
          {data.stateCounts.returned.totalValue}Dh
        </p>
      </button>
    </div>
  );
}

export default OrderStatus;
