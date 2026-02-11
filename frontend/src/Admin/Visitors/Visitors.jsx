import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import VisitorStatus from "./Components/VisitorStatus";
import VisitorShow from "./Components/VisitorShow";
import Pagination from "../Pagination";
import {
  useGetCountQuery,
  useGetCustomersQuery,
  useGetVisitorsQuery,
} from "../api/usersApiSlice";
import Alert from "../Alert";
import socket from "../api/sockets/socket";
import { useDispatch } from "react-redux";
import { apiSlice } from "../api/apiSlice";

function Dashboard() {
  const [view, setView] = useState("customers");
  const [viewPage, setViewPage] = useState({
    customers: { page: 1 },
    visitors: { page: 1 },
  });
  const dispatch = useDispatch();

  useEffect(() => {
    socket.on("userConnected", (data) => {
      if (data.userId) {
        dispatch(
          apiSlice.util.invalidateTags([
            { type: "Visitors", id: data.userId },
            { type: "Customers", id: data.userId },
          ])
        );
      }
    });

    socket.on("userDisconnected", (data) => {
      if (data.userId) {
        dispatch(
          apiSlice.util.invalidateTags([
            { type: "Visitors", id: data.userId },
            { type: "Customers", id: data.userId },
          ])
        );
      }
    });

    return () => {
      socket.off("userConnected");
      socket.off("userDisconnected");
    };
  }, []);

  const shouldFetchVisitors = view === "visitors";

  const { data: count, isLoading: isLoadingCount } = useGetCountQuery();
  const { data: customers, isLoading: isLoadingCustomers } =
    useGetCustomersQuery(viewPage.customers.page);
  const { data: visitors, isLoading: isLoadingVisitors } = useGetVisitorsQuery(
    viewPage.visitors.page,
    { skip: !shouldFetchVisitors }
  );

  return (
    <>
      <Helmet>
        <title>Visitors and Customers | WearGoat Store</title>
        {/* <link rel="icon" href="/assets/brand.png" type="image/png" /> */}
        <meta name="keywords" content="visitors, customers, WearGoat" />
        <meta
          name="description"
          content="Browse and manage visitors, customers in the WearGoat store."
        />

        <link
          rel="canonical"
          href="https://www.weargoat.store/admin/visitors"
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div>
        {<Alert />}
        <h1 style={{ direction: "ltr" }} className="text-2xl font-bold pl-8 py-6 px-auto md:pl-4 w-full bg-[#F7F9F2]">
          Visitors
        </h1>
        <VisitorStatus count={count} isLoading={isLoadingCount} style={{ direction: "ltr" }} />
        <VisitorShow style={{ direction: "ltr" }}
          visitors={visitors}
          customers={customers}
          isLoading={isLoadingCustomers || isLoadingVisitors}
          view={view}
          setView={setView}
        />
      </div>
    </>
  );
}

export default Dashboard;
