import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDashboard,
  faCartShopping,
  faBullhorn,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useLogoutMutation } from "./api/auth/authApiSlice";
import { logoutSuccess } from "./api/auth/authSlice";
import socket from "./api/sockets/socket";
import useJoinToAdminRoom from "./api/sockets/useJoinToAdminRoom";
import useOrderNotification from "./api/useOrderNotification";

function AdminDashboard() {
  const location = useLocation();
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();
  const { accessToken } = useSelector((state) => state.auth);
  useJoinToAdminRoom(accessToken);

  useOrderNotification();

  // Function to determine if a link is active
  const isActive = (path) => location.pathname.includes(path);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      socket.emit("adminLogout");
      dispatch(logoutSuccess());
    } catch (error) {
      console.error(
        "Logout failed:",
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <div className="flex">
      <aside className="block w-1/4 bg-white h-screen py-6 px-2 md:px-4">
        <button
          onClick={() => handleLogout()}
          className="flex items-center mt-3 flex-wrap gap-2 mx-auto"
          aria-label="Home"
        >
          <img src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538220/logo_ggdpli.avif" alt="Logo" className="w-10" />
          <img
            src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538220/textlogo_apcc0u.avif"
            alt="Brand Name"
            className="block w-20"
          />
        </button>
        <ul className="mt-10">
          <li
            className={`${
              isActive("dashboard")
                ? "bg-transparent text-black"
                : "bg-black text-white"
            } border-[1px] border-black rounded py-1 pl-2 my-4 transition-all duration-300 md:hover:opacity-80`}
          >
            <Link
              to="dashboard"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faDashboard} className="md:mr-2" />
              <p className="hidden md:block">Dashboard</p>
            </Link>
          </li>
          <li
            className={`${
              isActive("orders")
                ? "bg-transparent text-black"
                : "bg-black text-white"
            } border-[1px] border-black rounded py-1 pl-2 my-4 transition-all duration-300 md:hover:opacity-80`}
          >
            <Link
              to="orders"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faCartShopping} className="md:mr-2" />
              <p className="hidden md:block">Orders</p>
            </Link>
          </li>
          <li
            className={`${
              isActive("products")
                ? "bg-transparent text-black"
                : "bg-black text-white"
            } border-[1px] border-black rounded py-1 pl-2 my-4 transition-all duration-300 md:hover:opacity-80`}
          >
            <Link
              to="products"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faBullhorn} className="md:mr-2" />
              <p className="hidden md:block">Products</p>
            </Link>
          </li>
          <li
            className={`${
              isActive("visitors")
                ? "bg-transparent text-black"
                : "bg-black text-white"
            } border-[1px] border-black rounded py-1 pl-2 my-4 transition-all duration-300 md:hover:opacity-80`}
          >
            <Link
              to="visitors"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faUser} className="md:mr-2" />
              <p className="hidden md:block">Visitors</p>
            </Link>
          </li>
        </ul>
      </aside>
      <main className="w-3/4 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminDashboard;
