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

const calculateTotalPrice = (cartList, custom) => {
  const cartTotal = cartList.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const customTotal = custom.reduce(
    (total, item) => total + item.totalPrice * item.quantity,
    0
  );

  return cartTotal + customTotal;
};

const cartSlice = createSlice({
  name: "cartList",
  initialState,
  reducers: {
    addCustom: (state, action) => {
      state.custom.push(action.payload);
      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
    },
    updateCustomDesign: (state, action) => {
      const { index, updates } = action.payload;
      if (state.custom[index]) {
        state.custom[index] = { ...state.custom[index], ...updates };
      }

      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
    },
    removeCustomDesign: (state, action) => {
      state.custom.splice(action.payload, 1);
      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
    },
    updateCustomQuantity: (state, action) => {
      const { index, quantity } = action.payload;
      if (state.custom[index]) {
        state.custom[index].quantity = quantity;
      }
      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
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
      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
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

      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
    },
    updateCart: (state, action) => {
      const { index, quantity, color, size, fit , note } = action.payload;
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

      state.cartList[index].note = note

      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
    },
    removeFromCart: (state, action) => {
      // pass the product id you want to remove
      state.cartList = state.cartList.filter(
        (cart) => cart.product !== action.payload
      );
      state.cartLength -= 1;

      state.totalOrderPrice = calculateTotalPrice(state.cartList, state.custom);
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
