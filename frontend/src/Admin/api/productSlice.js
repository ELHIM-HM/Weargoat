import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  category: {ar:'',fr:'',en:''},
  collections: {ar:'',fr:'',en:''},
  type: {ar:'',fr:'',en:''},
  page: 1,
  products: [],
  totalProducts: 0,
  homeProducts: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
      state.products = [];
      state.page = 1;
      state.totalProducts = 0;
    },
    setCollections: (state, action) => {
      state.collections = action.payload;
      state.products = [];
      state.page = 1;
      state.totalProducts = 0;
    },
    setType: (state, action) => {
      state.type = action.payload;
      state.products = [];
      state.page = 1;
      state.totalProducts = 0;
    },
    setTotalProducts: (state, action) => {
      state.totalProducts = action.payload;
    },
    incrementPage: (state) => {
      state.page += 1;
    },
    addProducts: (state, action) => {
      state.products.push(...action.payload);
    },

    clearAll: (state) => {
      state.type = {ar:'',fr:'',en:''};
      state.category = {ar:'',fr:'',en:''};
      state.collections = {ar:'',fr:'',en:''};
      state.totalProducts = 0;
      state.products = [];
      state.page = 1;
    },
    setHomeProduct: (state, action) => {
      state.homeProducts = action.payload;
    },
  },
});

export const {
  setCategory,
  setCollections,
  setType,
  incrementPage,
  clearAll,
  addProducts,
  setHomeProduct,
  setTotalProducts,
} = productSlice.actions;

export default productSlice.reducer;
