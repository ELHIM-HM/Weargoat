import React, { useState } from "react";
import OrderList from "../../Orders/Components/OrderList";
import { Download } from "lucide-react";

import { useGetAllOrdersQuery } from "../../api/orders/ordersApiSlice";
import Spinner from "../../../Pages/GeneralComponents/Spinner";

function LastOrders() {
  const { data: orders, isLoading } = useGetAllOrdersQuery({
    page: 1,
    filterByStatus: "pending",
    limit: 5,
  });

  const getStatusColor = (status) => {
    const statusColors = {
      Pending: "yellow-500",
      Approved: "blue-500",
      Rejected: "red-500",
      Shipped: "green-500",
      Returned: "red-600",
    };

    return statusColors[status] || "black";
  };

  // json file order for testing

  // the order custom type code
  const [fullScreenImage, setFullScreenImage] = useState(null);

  const downloadImage = (base64Data, filename) => {
    const link = document.createElement("a");
    link.href = base64Data;
    link.download = filename;
    link.click();
  };
  const formatDimension = (value) => value.toFixed(2);

  if (isLoading) return <Spinner />;

  return (
    <div className="px-4 md:px-8 my-6 " style={{ direction: "ltr" }}>
      <h2 className="text-xl font-semibold mb-3">
        Last Orders: (<span>{orders?.orders.length}</span>)
      </h2>
      <div className="bg-white rounded shadow-md">
        <ul className="hidden md:flex items-center py-2 px-4 font-semibold text-xs border-b">
          <li className="w-[10%]">ID</li>
          <li className="w-1/4">Name</li>
          <li className="w-1/4">Phone</li>
          <li className="w-1/4">Email</li>
          <li className="w-1/4">Date</li>
          <li className="w-[30%] pr-1">Address</li>
          <li className="w-1/3">Total</li>
          <li className="w-1/4">Status</li>
        </ul>

        <hr />
        <OrderList
          orders={orders}
          statusOrder="Pending"
          getStatusColor={getStatusColor}
        />
      </div>
    </div>
  );
}

export default LastOrders;
