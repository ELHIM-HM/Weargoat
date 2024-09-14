import React, { useEffect, Suspense, useRef } from "react";
import ReactDOM from "react-dom/client";
import "./i18n"; // Import the i18n configuration
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import queryClient from "./api/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import "tailwindcss/tailwind.css";
import useSocketUserInfo from "./Admin/api/sockets/useSocketUserInfo";
import Cookies from "js-cookie";

import "./index.css";
import { store } from "./Admin/api/store";
import { Provider, useDispatch, useSelector } from "react-redux";
import NProgress from "nprogress";
NProgress.configure({ showSpinner: false, speed: 400, minimum: 0.3 });

import Home from "../src/Pages/Home/Home";
const Shop = React.lazy(() => import("./Pages/Shop/Shop"));
// const Product = React.lazy(() => import("./Pages/Product/Product"));
import Product from "./Pages/Product/Product";
const Cart = React.lazy(() => import("./Pages/Cart/Cart"));
const Collections = React.lazy(() => import("./Pages/Collections/Collections"));
const Shipping = React.lazy(() => import("./Pages/Shipping/Shipping"));
const AboutUs = React.lazy(() => import("./Pages/AboutUs/AboutUs"));
const Bill = React.lazy(() => import("./Pages/Bill/Bill"));
const WishList = React.lazy(() => import("./Pages/Wishs/WishList"));
const AdminLogin = React.lazy(() => import("./Admin/AdminLogin"));
const SideBar = React.lazy(() => import("./Admin/SideBar"));
const Dashboard = React.lazy(() => import("./Admin/Dashboard/Dashboard"));
const Orders = React.lazy(() => import("./Admin/Orders/Orders"));
const Products = React.lazy(() => import("./Admin/Products/Products"));

const Visitors = React.lazy(() => import("./Admin/Visitors/Visitors"));
const NotFoundPage = React.lazy(() => import("./Pages/NotFoundPage"));

import ProtectedRoute from "./Admin/ProtectedRoute";
import ScrollToTop from "./Hooks/useScrollToTop";
import { setCart, setCartLength, setUserId } from "./Admin/api/cart/cartSlice";
import {
  useLazyCreateUserQuery,
  useLazyGetCartListCountQuery,
  useLazyGetWishListCountQuery,
} from "./Admin/api/usersApiSlice";

import { setWishLength } from "./Admin/api/wishs/wishSlice";
import Spinner from "./Pages/GeneralComponents/Spinner";

const App = () => {
  const dispatch = useDispatch();
  const { userId, cartList } = useSelector((state) => state.cartList);
  const { wishList } = useSelector((state) => state.wishList);

  const [createUser] = useLazyCreateUserQuery();
  const [getCartListCount] = useLazyGetCartListCountQuery();
  const [getWishListCount] = useLazyGetWishListCountQuery();

  useEffect(() => {
    const storedUserId = Cookies.get("user_id");

    if (storedUserId) {
      dispatch(setUserId(storedUserId));
      fetchUserData(storedUserId);
    } else {
      createNewUser();
    }
  }, []);

  useSocketUserInfo(userId);

  const fetchUserData = async (id) => {
    try {
      const cartLength = await getCartListCount(id).unwrap();
      const wishLength = await getWishListCount(id).unwrap();

      dispatch(setWishLength(wishLength));
      dispatch(setCartLength(cartLength));
    } catch (error) {
      console.error("Error fetching user data : ", error);
    }
  };

  const createNewUser = async () => {
    try {
      const newUserId = await createUser().unwrap();

      Cookies.set("user_id", newUserId, {
        expires: 365,
      });
      dispatch(setUserId(newUserId));
    } catch (error) {
      console.error("Error creating new user:", error);
    }
  };

  const handleBeforeUnload = () => {
    if (userId) {
      const url = `${import.meta.env.VITE_API_BASE_URL}/users/${userId}`;
      const data = JSON.stringify({
        cartList: [...cartList],
        wishList,
      });
      const blob = new Blob([data], { type: "application/json" });
      const result = navigator.sendBeacon(url, blob);
    }
  };
  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [cartList, wishList, userId]);

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/shop"
          element={
            <Suspense fallback={<Spinner />}>
              <Shop />
            </Suspense>
          }
        />
        <Route path={`/product/:slug`} element={<Product />} />
        <Route
          path="/wishs"
          element={
            <Suspense fallback={<Spinner />}>
              {" "}
              <WishList />{" "}
            </Suspense>
          }
        />
        <Route
          path="/shipping"
          element={
            <Suspense fallback={<Spinner />}>
              {" "}
              <Shipping />{" "}
            </Suspense>
          }
        />
        <Route
          path="/cart"
          element={
            <Suspense fallback={<Spinner />}>
              <Cart />{" "}
            </Suspense>
          }
        />
        <Route
          path="/collections"
          element={
            <Suspense fallback={<Spinner />}>
              {" "}
              <Collections />
            </Suspense>
          }
        />
        <Route
          path="/aboutUs"
          element={
            <Suspense fallback={<Spinner />}>
              {" "}
              <AboutUs />{" "}
            </Suspense>
          }
        />
        <Route
          path="/bill"
          element={
            <Suspense fallback={<Spinner />}>
              <Bill />{" "}
            </Suspense>
          }
        />
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<Spinner />}>
              <AdminLogin />{" "}
            </Suspense>
          }
        />
        <Route
          path="/admin/*"
          element={
            // <ProtectedRoute>
            <SideBar />
            // </ProtectedRoute>
          }
        >
          <Route
            path="dashboard"
            element={
              <Suspense fallback={<Spinner />}>
                <Dashboard />
              </Suspense>
            }
          />
          <Route
            path="orders"
            element={
              <Suspense fallback={<Spinner />}>
                <Orders />
              </Suspense>
            }
          />
          <Route
            path="products"
            element={
              <Suspense fallback={<Spinner />}>
                <Products />
              </Suspense>
            }
          />
          <Route
            path="visitors"
            element={
              <Suspense fallback={<Spinner />}>
                <Visitors />
              </Suspense>
            }
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <Provider store={store}>
      <Router>
        <App />
      </Router>
    </Provider>
  </QueryClientProvider>
);
