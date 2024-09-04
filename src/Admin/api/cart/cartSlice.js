import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userId: "",
  cartList: [],
  custom: [],
  cartLength: 0,
  totalOrderPrice: 0,
  userData: {},
  orderId: 0,
  createdOrderDate: "",
};

const cartSlice = createSlice({
  name: "cartList",
  initialState,
  reducers: {
    addCustom: (state, action) => {
      state.custom.push(action.payload);
    },
    updateCustomDesign: (state, action) => {
      const { index, updates } = action.payload;
      if (state.custom[index]) {
        state.custom[index] = { ...state.custom[index], ...updates };
      }
    },
    removeCustomDesign: (state, action) => {
      state.custom.splice(action.payload, 1);
    },
    updateCustomQuantity: (state, action) => {
      const { index, quantity } = action.payload;
      if (state.custom[index]) {
        state.custom[index].quantity = quantity;
      }
    },
    updateCustomSize: (state, action) => {
      const { index, size } = action.payload;
      if (state.custom[index]) {
        state.custom[index].size = size;
      }
    },
    clearCustomDesigns: (state) => {
      state.custom = [];
    },
    setCart: (state, action) => {
      state.cartList.push(...action.payload);
    },
    setCartLength: (state, action) => {
      state.cartLength = action.payload;
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
    addToCart: (state, action) => {
      // pass the obj cart
      const existingItemIndex = state.cartList.findIndex(
        (item) => item.product === action.payload.product
      );

      if (existingItemIndex !== -1) {
        state.cartList[existingItemIndex] = {
          ...state.cartList[existingItemIndex],
          quantity: action.payload.quantity,
          color: action.payload.color,
          size: action.payload.size,
          fit: action.payload.fit,
        };
      } else {
        state.cartList.push(action.payload);
        state.cartLength += 1;
      }
    },
    updateCart: (state, action) => {
      const { index, quantity, color, size, fit } = action.payload;
      if (quantity !== undefined) {
        state.cartList[index].quantity = quantity;
      }
      if (color !== undefined) {
        state.cartList[index].color = color;
      }
      if (size !== undefined) {
        state.cartList[index].size = size;
      }
      if (fit !== undefined) {
        state.cartList[index].fit = fit;
      }
    },
    removeFromCart: (state, action) => {
      // pass the product id you want to remove
      state.cartList = state.cartList.filter(
        (cart) => cart.product !== action.payload
      );
      state.cartLength -= 1;
    },
    clearCart: (state) => {
      state.cartList = [];
      state.cartLength = 0;
      state.totalOrderPrice = 0;
      state.userData = {};
      state.orderId = 0;
      state.createdOrderDate = "";
      state.custom = [];
    },
    addToTotalPrice: (state, action) => {
      state.totalOrderPrice = action.payload;
    },
    setUserData: (state, action) => {
      state.userData = action.payload;
    },
    setOrderId: (state, action) => {
      state.orderId = action.payload;
    },
    setCreatedDate: (state, action) => {
      state.createdOrderDate = action.payload;
    },
    clearCartLength: (state) => {
      state.cartLength = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  clearCart,
  setCart,
  setUserId,
  updateCart,
  setCartLength,
  addToTotalPrice,
  setUserData,
  setOrderId,
  setCreatedDate,
  clearCartLength,
  addCustom,
  updateCustomDesign,
  removeCustomDesign,
  updateCustomQuantity,
  updateCustomSize,
  clearCustomDesigns,
} = cartSlice.actions;
export default cartSlice.reducer;
