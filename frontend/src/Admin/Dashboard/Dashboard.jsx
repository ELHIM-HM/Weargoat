import React from "react";
import { Helmet } from "react-helmet";
import Alert from "../Alert";
const LastEvents = React.lazy(() => import("./Components/LastEvents"));
const LastOrders = React.lazy(() => import("./Components/LastOrders"));

function Dashboard() {
  return (
    <div>
      {/* Helmet for SEO */}
      <Helmet>
        <title>Admin Dashboard | WearGoat Store</title>
        <link rel="icon" href="/assets/brand.png" type="image/png" />

        <meta
          name="description"
          content="Admin dashboard for managing orders, events, and performance at WearGoat Store."
        />
        <link
          rel="canonical"
          href="https://www.weargoat.store/admin/dashboard"
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Alert />

      <h1 style={{ direction: "ltr" }} className="text-2xl font-bold pl-8 py-6 md:pl-4 w-full bg-[#ffffffdb]">
        Dashboard
      </h1>
      <LastEvents />
      <LastOrders />
    </div>
  );
}

export default React.memo(Dashboard);
