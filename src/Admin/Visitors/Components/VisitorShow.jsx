import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import VisitorList from "./VisitorList";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

function VisitorShow({ visitors, customers, isLoading, view, setView }) {
  const [openOrders, setOpenOrders] = useState({});
  const [selectedView, setSelectedView] = useState({});

  const handleStatusOrders = (status) => {
    setView(status);
  };

  const handleViewChange = (visitorId, viewType) => {
    setSelectedView((prevSelectedView) => {
      const isSameView = prevSelectedView[visitorId] === viewType;

      // Close all open orders
      setOpenOrders({});

      const newSelectedView = { [visitorId]: viewType }; // Only keep the new selected view active

      if (isSameView) {
        // Toggle the same view
        setOpenOrders((prevOpenOrders) => ({
          ...prevOpenOrders,
          [visitorId]: !prevOpenOrders[visitorId],
        }));
        return {}; // Return empty object to reset the selected view if the same view is toggled off
      } else {
        // Open the selected view
        setOpenOrders({
          [visitorId]: true,
        });
        return newSelectedView;
      }
    });
  };

  if (isLoading) return <Spinner />;



  return (
    <div className="mx-2 sm:mx-6 mt-[70px] mb-1 pt-2 bg-white rounded">
      <div className="flex items-center w-full mx-2 py-2 text-slate-900 flex-wrap sm:flex-nowrap">
        <p className="mr-1 hidden sm:block text-sm font-semibold">Search :</p>
        <label
          htmlFor=""
          className="relative flex items-center w-[100px] md:w-[200px]"
        >
          <input
            type="search"
            className="border-[1px] h-6 rounded bg-transparent w-full outline-none"
          />
        </label>
        <FontAwesomeIcon
          icon={faSearch}
          className="ml-2 text-sm cursor-pointer"
        />
        <div className="text-[12px] text-nowrap md:text-sm opacity-90 my-2 ml-1 ">
          <p>
            Showing <span>10</span> of <span>30</span>{" "}
          </p>
        </div>
      </div>
      <div className="flex text-center items-center">
        <h2
          className={`text-[10px] font-normal md:text-sm md:font-semibold w-2/4 hover:bg-slate-50 transition-all duration-300 border-b-[1px] border-transparent hover:border-slate-300 py-2 cursor-pointer
          ${view === "customers" ? "bg-slate-50 border-slate-300" : ""}
        `}
          onClick={() => handleStatusOrders("customers")}
        >
          Customers
        </h2>
        <h2
          className={`text-xs font-normal md:text-sm md:font-semibold w-2/4 hover:bg-slate-50 transition-all duration-300 border-b-[1px] border-transparent hover:border-slate-300 py-2 cursor-pointer
          ${view === "visitors" ? "bg-slate-50 border-slate-300" : ""}
        `}
          onClick={() => handleStatusOrders("visitors")}
        >
          Visitors
        </h2>
      </div>
      <VisitorList
        visitors={
          view === "visitors" ? visitors?.visitors : customers?.customers
        }
        view={view}
        openOrders={openOrders}
        selectedView={selectedView}
        handleViewChange={handleViewChange}
      />
    </div>
  );
}

export default VisitorShow;
