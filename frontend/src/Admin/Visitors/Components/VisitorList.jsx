import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import VisitorDetails from "./VisitorDetails";
import { useDispatch, useSelector } from "react-redux";
import socket from "../../api/sockets/socket";

function VisitorList({
  visitors,
  view,
  openOrders,
  selectedView,
  handleViewChange,
}) {
  return (
    <div className="bg-white rounded">
      <ul className="hidden md:flex items-center w-full py-2 px-4 font-semibold text-xs border-b-[1px] border-solid">
        <li className="w-[15%]">State</li>
        <li className="w-[20%]">Created At</li>
        <li className="w-[15%]">wishlist</li>
        <li className="w-[15%]">CartList</li>
        <li className="w-[15%]">Order History</li>
      </ul>
      {visitors.length === 0 && (
        <div className="font-bold md:text-xl text-center opacity-50 py-9 ml-2">
          <p>No {view} yet, upgrade your Marketing.</p>
        </div>
      )}
      {visitors.map((visitor) => (
        <div
          key={visitor._id}
          className={`md:hover:bg-slate-50 transition-all duration-[0.9s] border-b-[1px] border-solid`}
        >
          <div
            className={`flex items-center justify-around cursor-pointer ${
              openOrders[visitor._id] ? "border-b-[1px] border-solid" : ""
            }`}
          >
            <div
              className={`w-full my-2 block text-left sm:flex items-center font-normal px-4 text-xs`}
            >
              <div className="py-0 sm:w-[15%]  flex items-center gap-1">
                <p
                  className={`h-2 w-2 ${
                    visitor.isActive ? "bg-green-500" : "bg-red-500"
                  }  rounded-full`}
                ></p>
              </div>
              <p className="py-0 sm:w-[20%]">
                {new Date(visitor.createdAt).toLocaleDateString()}
              </p>
              <button
                className={`py-1 md:py-0 w-full sm:w-[15%] sm:pl-1 text-left ${
                  selectedView[visitor._id] === "wishlist"
                    ? "font-bold"
                    : "opacity-70 "
                } `}
                onClick={() => handleViewChange(visitor._id, "wishlist")}
              >
                View wishlist
              </button>
              <button
                className={`py-1 md:py-0 w-full sm:w-[15%] sm:pl-1 text-left  ${
                  selectedView[visitor._id] === "cartlist"
                    ? "font-bold"
                    : "opacity-70 "
                } `}
                onClick={() => handleViewChange(visitor._id, "cartlist")}
              >
                View CartList
              </button>
              <button
                className={`py-1 md:py-0 w-full sm:w-[15%] sm:pl-1 text-left ${
                  selectedView[visitor._id] === "orderHistory"
                    ? "font-bold"
                    : "opacity-70 "
                } `}
                onClick={() => handleViewChange(visitor._id, "orderHistory")}
              >
                View Order History
              </button>
            </div>
            <div className="mr-4">
              <FontAwesomeIcon
                icon={faChevronRight}
                className={`transition-all duration-[0.9s] ${
                  openOrders[visitor._id] ? "rotate-90" : ""
                }`}
              />
            </div>
          </div>
          <VisitorDetails
            open={openOrders[visitor._id]}
            selectedView={selectedView[visitor._id]}
            visitor={visitor}
          />
        </div>
      ))}
    </div>
  );
}

export default VisitorList;
