import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faDashboard,
  faCartShopping,
  faBullhorn,
  faUser,
  faBars,
  faTimes,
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

  // State to control the visibility of the sidebar on small screens
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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

  // Toggle Sidebar Visibility
  const toggleSidebar = () => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(!isSidebarOpen);
    }
  };
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex" style={{ direction: "ltr" }}>
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transform md:translate-x-0 transition-transform fixed md:relative top-0 left-0 w-64 bg-white h-full py-6 px-4 z-50 md:z-auto md:w-1/4`}
      >
        {/* Close button for small screens inside the sidebar */}
        {isSidebarOpen && (
          <button
            className="block md:hidden mb-4 text-black"
            onClick={closeSidebar}
            aria-label="Close Sidebar"
          >
            <FontAwesomeIcon icon={faTimes} size="lg" />
          </button>
        )}

        <button
          onClick={() => handleLogout()}
          className="flex items-center mt-3 flex-wrap gap-2 mx-auto"
          aria-label="Home"
        >
          <img
            src="https://res.cloudinary.com/dtiidnqcq/image/upload/v1725538220/logo_ggdpli.avif"
            alt="Logo"
            className="w-10"
          />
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
              onClick={toggleSidebar}
              to="dashboard"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faDashboard} className="mr-2" />
              <p>Dashboard</p>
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
              onClick={toggleSidebar}
              to="orders"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faCartShopping} className="mr-2" />
              <p>Orders</p>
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
              onClick={toggleSidebar}
              to="products"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faBullhorn} className="mr-2" />
              <p>Products</p>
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
              onClick={toggleSidebar}
              to="visitors"
              className="py-2 flex items-center justify-center md:justify-normal"
            >
              <FontAwesomeIcon icon={faUser} className="mr-2" />
              <p>Visitors</p>
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      {!isSidebarOpen && (
        <main className="w-full md:w-3/4 bg-gray-100 relative">
          {/* Toggle button for small screens, outside of sidebar */}
          <button 
            className="md:hidden py-3 px-1 fixed top-7 left-0 z-50 bg-white "
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
          >
            <FontAwesomeIcon icon={faBars} size="lg" />
          </button>

          {/* Content */}
          <div className="p-4">
            <Outlet />
          </div>
        </main>
      )}
    </div>
  );
}

export default AdminDashboard;
