import React, { createContext, useState, useEffect, useContext } from "react";
import Cookies from "js-cookie";
import axiosInstance from "../api/axois";
import useSocketUserInfo from "../Admin/api/sockets/useSocketUserInfo";

// Create the context
const CartWishListContext = createContext();
export const useCartWishContext = () => useContext(CartWishListContext);

// Create the provider component
export const CartWishListProvider = ({ children }) => {
  const [userId, setUserId] = useState(null);
  const [cartList, setCartList] = useState([]);
  const [wishList, setWishList] = useState([]);
  const [cartListLength, setCartListLength] = useState(0);
  const [wishListLength, setWishListLength] = useState(0);

  useEffect(() => {
    const storedUserId = Cookies.get("user_id");
    console.log("stored id  :", storedUserId);

    if (storedUserId) {
      setUserId(storedUserId);
      fetchUserData(storedUserId);
    } else {
      createNewUser();
    }
  }, []);



  useSocketUserInfo(userId);

  const fetchUserData = async (id) => {
    try {
      const { data } = await axiosInstance.get(`/users/${id}`);
      console.log("fetched user data : ", data);
      setCartList(data.cartList || []);
      setWishList(data.wishList || []);
      setCartListLength(data.cartList?.length || 0);
      setWishListLength(data.wishList?.length || 0);
    } catch (error) {
      console.error("Error fetching user data : ", error);
    }
  };

  const createNewUser = async () => {
    try {
      const { data } = await axiosInstance.post("/users");
      console.log("fetched user id : ", data);
      const newUserId = data.user_id;
      Cookies.set("user_id", newUserId, { expires: 365 });
      setUserId(newUserId);
      setCartList([]);
      setWishList([]);
      setCartListLength(0);
      setWishListLength(0);
    } catch (error) {
      console.error("Error creating new user:", error);
    }
  };

  useEffect(() => {
    setCartListLength(cartList.length);
    setWishListLength(wishList.length);
  }, [cartList, wishList]);

  //

  const handleBeforeUnload = (event) => {
    if (userId) {
      console.log(userId);
      const url = `${import.meta.env.VITE_API_BASE_URL}/users/${userId}`;
      const data = JSON.stringify({
        cartList,
        wishList,
      });
      const blob = new Blob([data], { type: "application/json" });
      const result = navigator.sendBeacon(url, blob);
      console.log("Beacon result:", result);
    } else {
      console.log("user id not found");
    }
  };

  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [cartList, wishList, userId]);

  const addToCart = (
    productId,

    quantity = 1,
    color = "black",
    size = "L"
  ) => {
    const existingItemIndex = cartList.findIndex(
      (item) => item.product === productId
    );

    if (existingItemIndex !== -1) {
      const updatedCartList = [...cartList];
      updatedCartList[existingItemIndex] = {
        ...updatedCartList[existingItemIndex],
        quantity,
        color,
        size,
      };
      setCartList(updatedCartList);
    } else {
      setCartList([...cartList, { product: productId, quantity, color, size }]);
    }

    // Remove from wishList
    const updatedWishList = wishList.filter(
      (item) => item.product !== productId
    );
    setWishList(updatedWishList);
  };

  const updateCartList = (index, { quantity, color, size }) => {
    const updatedCartList = [...cartList];

    if (quantity) {
      updatedCartList[index].quantity = quantity;
    }
    if (color) updatedCartList[index].color = color;
    if (size) updatedCartList[index].size = size;

    setCartList(updatedCartList);
  };

  const removeFromCart = (productId) => {
    const updatedCartList = cartList.filter(
      (item) => item.product !== productId
    );
    setCartList(updatedCartList);
  };

  const clearCartList = () => {
    setCartList([]);
  };

  const addToWishList = (productId) => {
    const existingItemIndex = wishList.findIndex(
      (item) => item.product === productId
    );

    if (existingItemIndex === -1) {
      const updatedWishList = [...wishList, { product: productId }];
      setWishList(updatedWishList);
    }
  };

  const removeFromWishList = (productId) => {
    const updatedWishList = wishList.filter(
      (item) => item.product !== productId
    );
    setWishList(updatedWishList);
  };

  const clearWishList = () => {
    setWishList([]);
  };

  return (
    <CartWishListContext.Provider
      value={{
        cartList,
        wishList,
        cartListLength,
        wishListLength,
        addToCart,
        removeFromCart,
        clearCartList,
        addToWishList,
        removeFromWishList,
        clearWishList,
        userId,
        updateCartList,
      }}
    >
      {children}
    </CartWishListContext.Provider>
  );
};

// import React, { createContext, useState, useEffect, useContext } from "react";
// import { getLocalStorage, setLocalStorage } from "../utils/storage";

// // Create the context
// const CartWishListContext = createContext();
// export const useCartWishContext = () => useContext(CartWishListContext);

// // Create the provider component
// export const CartWishListProvider = ({ children }) => {
//   const [cartList, setCartList] = useState([]);
//   const [wishList, setWishList] = useState([]);
//   const [cartListLength, setCartListLength] = useState(0);
//   const [wishListLength, setWishListLength] = useState(0);

//   useEffect(() => {
//     // Load initial data from localStorage
//     const storedCartList = getLocalStorage("cartList");
//     const storedWishList = getLocalStorage("wishList");

//     console.log("Loaded cartList:", storedCartList);
//     console.log("Loaded wishList:", storedWishList);

//     setCartList(storedCartList);
//     setWishList(storedWishList);
//     setCartListLength(storedCartList.length);
//     setWishListLength(storedWishList.length);
//   }, [ ]);

//   useEffect(() => {
//     console.log("Updating local storage with cartList and wishList");
//     console.log("Current cartList:", cartList);
//     console.log("Current wishList:", wishList);
//     // Update localStorage when cartList or wishList changes
//     setLocalStorage("cartList", cartList);
//     setLocalStorage("wishList", wishList);
//     setCartListLength(cartList.length);
//     setWishListLength(wishList.length);
//   }, [cartList, wishList]);

//   const addToCart = (productId, quantity = 1, color = "black", size = "L") => {
//     const existingItemIndex = cartList.findIndex(
//       (item) => item.product === productId
//     );

//     if (existingItemIndex !== -1) {
//       const updatedCartList = [...cartList];
//       updatedCartList[existingItemIndex] = {
//         ...updatedCartList[existingItemIndex],
//         quantity,
//         color,
//         size,
//       };
//       setCartList(updatedCartList);
//     } else {
//       setCartList([...cartList, { product: productId, quantity, color, size }]);
//     }

//     // Remove from wishList
//     const updatedWishList = wishList.filter((product) => product !== productId);
//     setWishList(updatedWishList);
//   };

//   const removeFromCart = (productId) => {
//     const updatedCartList = cartList.filter(
//       (item) => item.product !== productId
//     );
//     setCartList(updatedCartList);
//   };

//   const clearCartList = () => {
//     setCartList([]);
//   };

//   const addToWishList = (productId) => {
//     if (!wishList.includes(productId)) {
//       setWishList([...wishList, productId]);
//     }
//   };

//   const removeFromWishList = (productId) => {
//     const updatedWishList = wishList.filter((product) => product !== productId);
//     setWishList(updatedWishList);
//   };

//   const clearWishList = () => {
//     setWishList([]);
//   };

//   return (
//     <CartWishListContext.Provider
//       value={{
//         cartList,
//         wishList,
//         cartListLength,
//         wishListLength,
//         addToCart,
//         removeFromCart,
//         clearCartList,
//         addToWishList,
//         removeFromWishList,
//         clearWishList,
//       }}
//     >
//       {children}
//     </CartWishListContext.Provider>
//   );
// };
