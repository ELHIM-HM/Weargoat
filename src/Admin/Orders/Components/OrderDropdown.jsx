import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { useUpdateOrderStateMutation } from "../../api/orders/ordersApiSlice";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

function OrderDropdown({
  orderId,
  getStatusColor,
  currentOrderState,
  openStateOptions,
  handleClickOpenStateOptions,
  setOpenDivs,
  setOpenStateOptions,
  setIsChanging,
}) {
  const [updateOrderState, { isLoading }] = useUpdateOrderStateMutation();

  const handleOrderStateChange = async (orderId, value) => {
    setOpenDivs({});
    setOpenStateOptions({});
    try {
      setIsChanging(true)
      await updateOrderState({
        orderId,
        newState: value.toLowerCase(),
      }).unwrap();
     
    } catch (err) {
      console.error("Failed to update order state:", err);
    }finally{
      setIsChanging(false)
    }
  };

  return (
    <div className="relative lg:w-48">
      {isLoading ? (
        <Spinner mt={6} />
      ) : (
        <button
          id="categories"
          className="flex justify-between items-center bg-transparent w-full border border-gray-300 rounded px-3 py-2"
          onClick={(e) => handleClickOpenStateOptions(orderId, e)}
        >
          <span
            className={`text-[12px] font-normal capitalize text-${getStatusColor(
              currentOrderState[0].toUpperCase() +
                currentOrderState.substring(1)
            )}`}
          >
            {currentOrderState}
          </span>
          <FontAwesomeIcon icon={faAngleDown} className="ml-2" />
        </button>
      )}
      <div
        className={`absolute top-full z-50 left-0 w-full shadow-2xl  ${
          openStateOptions[orderId] ? "block" : "hidden"
        } text-[12px] font-normal bg-white border border-gray-300 rounded`}
      >
        {["Pending", "Approved", "Rejected", "Shipped", "Returned"].map(
          (status) => (
            <div
              key={status}
              className={`border-b border-gray-200 cursor-pointer px-3 py-2 text-${getStatusColor(
                status
              )} hover:bg-${getStatusColor(
                status
              )}  hover:text-white transition-all duration-300`}
              onClick={() => handleOrderStateChange(orderId, status)}
            >
              {status}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default OrderDropdown;
