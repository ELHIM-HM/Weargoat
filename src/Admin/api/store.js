import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import { apiSlice } from "./apiSlice";
import alertReducer from "./alertSlice";
import productReducer from "./productSlice";
import cartReducer from "./cart/cartSlice";
import wishReducer from "./wishs/wishSlice";
import loadingReducer from "./loadingSlice";

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    alert: alertReducer,
    product: productReducer,
    cartList: cartReducer,
    wishList: wishReducer,
    loading: loadingReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),

  devTools: true,
});

export default store;
