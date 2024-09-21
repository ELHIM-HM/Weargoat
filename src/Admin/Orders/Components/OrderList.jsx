import React, { useEffect, useState } from "react";
import OrderDetails from "./OrderDetails";
import OrderDropdown from "./OrderDropdown";
import Spinner from "../../../Pages/GeneralComponents/Spinner";
import Highlighter from "react-highlight-words";

function OrderList({
  orders,
  statusOrder,
  getStatusColor,
  isLoading,
  searchQuery,
}) {
  const [openDivs, setOpenDivs] = useState({});
  const [openStateOptions, setOpenStateOptions] = useState({});
  const [isChanging, setIsChanging] = useState(false);

  useEffect(() => {
    if (isChanging) {
      setOpenDivs({});
    }
  }, [isChanging]);

  const handleClick = (id) => {
    setOpenDivs((prevOpenDivs) => ({
      ...prevOpenDivs,
      [id]: !prevOpenDivs[id],
    }));
  };

  const handleClickOpenStateOptions = (id, e) => {
    e.stopPropagation();
    setOpenStateOptions((prevOpenStateOptions) => ({
      ...prevOpenStateOptions,
      [id]: !prevOpenStateOptions[id],
    }));
  };

  if (isLoading) {
    return <Spinner />;
  }

  if (!orders?.orders.length) {
    return (
      <div className="font-bold md:text-xl text-center opacity-50 py-9 ml-2">
        <p>No {statusOrder} Products, upgrade your Marketing.</p>
      </div>
    );
  }

  return (
    <>
      {orders?.orders?.map((order) => (
        <div
          key={order._id}
          className={`md:hover:bg-slate-50 transition-all duration-[0.9s] sm:border-b-[1px] border-solid z-10 py-1`}
        >
          <div
            className={`md:flex items-center justify-around cursor-pointer px-2 ${
              openDivs[order._id] ? "border-b-[1px] border-solid pb-2" : ""
            }`}
            onClick={() => handleClick(order._id)}
          >
            <div className="w-full my-2 block text-left sm:flex items-center font-normal text-xs">
              <p className="py-0 mr-2 sm:w-[10%]">{order.id}</p>
              <p className="py-0 sm:w-1/4">
                <Highlighter
                  highlightClassName="bg-yellow-300 font-bold"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={order.userName}
                />
              </p>
              <p className="py-0 sm:w-1/4">
                <Highlighter
                  highlightClassName="bg-yellow-300 font-bold"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={order.phoneNumber}
                />
              </p>
              <p className="py-0 mr-4 sm:w-1/4 mx-2">
                <Highlighter
                  highlightClassName="bg-yellow-300 font-bold"
                  searchWords={[searchQuery]}
                  autoEscape={true}
                  textToHighlight={order.email}
                />
              </p>
              <p className="py-0 sm:w-1/4">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
              <p className="py-0 sm:w-[30%] sm:mx-[20px] sm:py-2">
                {order.city}
              </p>
              <p className="py-0 sm:w-[30%] sm:mx-[20px] sm:py-2">
                {order.address}
              </p>
              <p className="py-0 sm:w-1/4 font-bold">{order.totalOrderPrice}</p>
            </div>

            <OrderDropdown
              orderId={order._id}
              statusOrder={statusOrder}
              getStatusColor={getStatusColor}
              currentOrderState={order.orderState}
              openStateOptions={openStateOptions}
              handleClickOpenStateOptions={handleClickOpenStateOptions}
              setOpenDivs={setOpenDivs}
              setOpenStateOptions={setOpenStateOptions}
              setIsChanging={setIsChanging}
              isChanging={isChanging}
             
            />
          </div>
          {!isChanging && <OrderDetails order={order} openDivs={openDivs} />}
   
        </div>
      ))}
    </>
  );
}

export default React.memo(OrderList);
