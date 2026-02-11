import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faClock,
  faCheck,
  faXmark,
  faTruckFast,
  faSackXmark,
} from "@fortawesome/free-solid-svg-icons";

function OrderStatusFilter({ statusOrder, handleStatusOrders }) {
  const statusOptions = [
    { name: "Pending", icon: faClock ,color: "text-yellow-500"},
    { name: "Approved", icon: faCheck ,color: "text-blue-500"},
    { name: "Rejected", icon: faXmark ,color: "text-red-500"},
    { name: "Shipped", icon: faTruckFast ,color: "text-green-500" },
    { name: "Returned", icon: faSackXmark, color: "text-red-700" },
  ];

  return (
    <div className="flex text-center items-center">
      {statusOptions.map(({ name, icon, color }) => (
        <div
          key={name}
          className={`relative flex items-center justify-center w-1/5 hover:bg-slate-50 transition-all duration-300 border-b-[1px] border-transparent hover:border-slate-300 py-2 cursor-pointer ${
            statusOrder === name ? "bg-slate-200 border-slate-300" : ""
          }`}
          onClick={() => handleStatusOrders(name)}
        >
          <span className="hidden md:block text-[10px] font-normal md:text-sm md:font-semibold">
            {name}
          </span>
          <FontAwesomeIcon
            icon={icon}
            className={`md:hidden text-[18px] text-gray-600 ${color}`}
          />
        </div>
      ))}
    </div>
  );
}

export default OrderStatusFilter;