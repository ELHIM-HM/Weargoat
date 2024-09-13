import React from "react";
import { Link } from "react-router-dom";
import { useGetOrdersStateCountQuery } from "../../api/orders/ordersApiSlice";
import { useGetActiveUsersCountQuery } from "../../api/usersApiSlice";

function LastEvents() {
  const { data: ordersData } = useGetOrdersStateCountQuery();
  const { data: activeUsersData } = useGetActiveUsersCountQuery();
  const { data, isError, isLoading } = useGetOrdersStateCountQuery();

  const events = [
    {
      title: "Pending Orders",
      value: ordersData?.stateCounts?.pending?.count,
      link: "/admin/orders",
      description: "Last updated 1 hour ago",
    },
    {
      title: "Total Revenue",
      value: `${data?.stateCounts?.shipped?.totalValue}DH`,
      link: "/admin/products",
      description: "Last updated 1 hour ago",
    },
    {
      title: "Total Refunds",
      value: "0",
      link: "/admin/products",
      description: "Last updated 2 days ago",
    },
    {
      title: "Active Users",
      value: activeUsersData?.totalActiveUsers,
      link: "/admin/visitors",
      description: "Last updated 2 days ago",
    },
  ];

  return (
    <div className="flex flex-wrap justify-around gap-2 px-4 py-4 text-center" style={{ direction: "ltr" }}>
      {events.map(({ title, value, link, description }) => (
        <Link
          key={title}
          to={link}
          className="bg-white w-full  md:w-auto md:max-w-xs rounded py-4 px-4 transition-transform transform hover:scale-105 hover:shadow-lg my-4"
          aria-label={`Go to ${title}`}
        >
          <p className="text-xl font-bold">{title}</p>
          <p className="my-1 text-xl font-semibold">{value}</p>
          <p className="text-sm font-medium">{description}</p>
        </Link>
      ))}
    </div>
  );
}

export default LastEvents;
