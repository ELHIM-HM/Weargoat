import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  wishList: [],
  longWishList: [],
  wishLength: 0,
};

const wishSlice = createSlice({
  name: "wishList",
  initialState,
  reducers: {
    setWish: (state, action) => {
      state.longWishList.push(...action.payload);
      const addedProductId = action.payload.map((wish) => wish._id);
      state.wishList.push(...addedProductId);
    },
    setWishLength: (state, action) => {
      state.wishLength = action.payload;
    },
    addToWish: (state, action) => {
      const existingItemIndex = state.wishList.indexOf(action.payload._id);

      if (existingItemIndex === -1) {
        state.longWishList.push(action.payload);
        state.wishList.push(action.payload._id);
        state.wishLength += 1;
      } 
    },
    removeFromWish: (state, action) => {
      const indexToRemove = state.wishList.indexOf(action.payload);

      if (indexToRemove !== -1) {
        state.wishList.splice(indexToRemove, 1);
        state.longWishList.splice(indexToRemove, 1);
        state.wishLength -= 1;
      }
    },
    clearWish: (state) => {
      state.wishList = [];
      state.longWishList = [];
      state.wishLength = 0;
    },
  },
});

export const { addToWish, setWish, removeFromWish, clearWish, setWishLength } =
  wishSlice.actions;
export default wishSlice.reducer;
