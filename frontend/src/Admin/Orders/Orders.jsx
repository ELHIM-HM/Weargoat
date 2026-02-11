import React, { useState } from "react";
import { Helmet } from "react-helmet";
import OrderStatus from "./Components/OrderStatus";
import OrdersShow from "./Components/OrdersShow";
import Pagination from "../Pagination";
import { useGetAllOrdersQuery } from "../api/orders/ordersApiSlice";
import Alert from "../Alert";

function Orders() {
  const [statusOrder, setStatusOrder] = useState("Pending");
  const [stateWithPage, setStateWithPage] = useState({
    Approved: {
      page: 1,
      filterByStatus: "approved",
    },
    Rejected: {
      page: 1,
      filterByStatus: "rejected",
    },
    Pending: {
      page: 1,
      filterByStatus: "pending",
    },
    Returned: {
      page: 1,
      filterByStatus: "returned",
    },
    Shipped: {
      page: 1,
      filterByStatus: "shipped",
    },
  });
  const [isSearching, setIsSearching] = useState(false);

  const handleorderPagination = (state, page) => {
    if (!isSearching) {
      setStateWithPage((prev) => ({
        ...prev,
        [state]: { ...prev[state], page: page },
      }));
    }
  };

  const {
    data: orders,
    isLoading,
    isError,
    error,
  } = useGetAllOrdersQuery({
    ...stateWithPage[statusOrder],
  });

  const handleStatusClick = (status) => {
    setStatusOrder(status);
  };
  return (
    <>
      <Helmet>
        <title>Orders | WearGoat</title>
        <meta
          name="keywords"
          content="orders, pending order, approved order, rejected order, shipped order, returned order, WearGoat"
        />

        <link rel="icon" href="/assets/brand.png" type="image/png" />

        <meta
          name="description"
          content="Browse and manage orders, pending order, approved order, rejected order, shipped order, returned order, in the WearGoat store. Find the latest orders and filter them by status."
        />

        <link
          rel="canonical"
          href="https://www.weargoat.store/admin/dashboard"
        />
        <meta name="robots" content="noindex, nofollow" />        
      </Helmet>
      <div style={{ direction: "ltr" }}>
        {<Alert />}
        <h1 className="text-2xl font-bold pl-8 py-6 px-auto md:pl-4 w-full bg-[#ffffffdb]">
          Orders
        </h1>
        <OrderStatus onStatusClick={handleStatusClick} />
        <OrdersShow
          statusOrder={statusOrder}
          setStatusOrder={setStatusOrder}
          orders={orders}
          isLoading={isLoading}
          currentpage={stateWithPage[statusOrder].page}
          setIsSearching={setIsSearching}
        />
        {!isSearching && (
          <Pagination
            paginationHandlerChange={handleorderPagination}
            view={statusOrder}
            viewTotalPages={orders?.totalPages}
            viewData={stateWithPage}
          />
        )}
      </div>
    </>
  );
}

export default Orders;
