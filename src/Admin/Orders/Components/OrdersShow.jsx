import React, { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

import OrderList from "./OrderList";
import OrderStatusFilter from "./OrderStatusFilter";

import Spinner from "../../../Pages/GeneralComponents/Spinner";
import { useSearchOrdersQuery } from "../../api/orders/ordersApiSlice";

function OrdersShow({
  statusOrder,
  setStatusOrder,
  orders,
  isLoading,
  setIsSearching,
}) {
  const ordersShowRef = useRef(null);
  const [searchQuery, setSearchQuey] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    if (searchQuery.length < 1) {
      setDebouncedQuery(null);
      setIsSearching(false);
    }
    if (searchQuery.length > 3) {
      setIsSearching(true);
      const delay = setTimeout(() => {
        setDebouncedQuery(searchQuery);
      }, 200);

      return () => clearTimeout(delay);
    }
  }, [searchQuery]);

  const { data: searchResult, isLoading: searchLoading } = useSearchOrdersQuery(
    { query: debouncedQuery, limit: 50 },
    { skip: !debouncedQuery }
  );

  const handleStatusOrders = (status) => {
    setSearchQuey("");
    setStatusOrder(status);
    setIsSearching(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "yellow-500";
      case "Approved":
        return "blue-500";
      case "Rejected":
        return "red-500";
      case "Shipped":
        return "green-600";
      case "Returned":
        return "red-900";
      default:
        return "gray-500";
    }
  };

  const totalOrders = debouncedQuery
    ? searchResult?.totalOrders
    : orders?.totalOrders;

  return (
    <div
      className="mx-2 md:mx-6 my-6 pt-2 bg-white rounded"
      ref={ordersShowRef}
    >
      <div className="flex items-center w-full mx-2 py-2 text-slate-900 flex-wrap sm:flex-nowrap">
        <p className="mr-1 hidden sm:block text-sm font-semibold">Search:</p>
        <label
          htmlFor="search"
          className="relative flex items-center w-[100px] md:w-[200px]"
        >
          <input
            id="search"
            value={searchQuery}
            onChange={(e) => setSearchQuey(e.target.value)}
            type="search"
            className="border-[1px] h-6 rounded bg-transparent w-full outline-none"
          />
        </label>
        <FontAwesomeIcon
          icon={faSearch}
          className="ml-2 text-sm cursor-pointer"
        />
        <div className="text-[10px] text-nowrap md:text-sm opacity-90 my-2 ml-1 ">
          <p>
            <span>{totalOrders}</span> Results{" "}
          </p>
        </div>
      </div>
      <OrderStatusFilter
        statusOrder={statusOrder}
        handleStatusOrders={handleStatusOrders}
      />
      <OrderList
        orders={debouncedQuery ? searchResult : orders}
        isLoading={isLoading || searchLoading}
        statusOrder={statusOrder}
        getStatusColor={getStatusColor}
        searchQuery={searchQuery}
      />
    </div>
  );
}

export default OrdersShow;
