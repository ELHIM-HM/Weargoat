import React, { useState } from "react";
import OrderItem from "./OrderItem";

function OrderDetails({ order, openDivs }) {
  return (
    <div
      className={`transition-all duration-300 px-4 ${
        openDivs[order._id]
          ? "flex flex-col md:flex-row items-center max-w-full overflow-hidden"
          : "hidden"
      }`}
    >
      <div className="flex flex-wrap sm:block w-full">
        {order.cartList.map((item, index) => (
          <OrderItem key={index} item={item} />
        ))}
      </div>
    </div>
  );
}

export default OrderDetails;
