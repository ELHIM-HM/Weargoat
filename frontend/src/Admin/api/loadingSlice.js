import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  preLoadedPages: {},
  isLoading: false,
};

const loadingSlice = createSlice({
  name: "loading",
  initialState,
  reducers: {
    addLoadedPage: (state, action) => {
      state.preLoadedPages = {
        ...state.preLoadedPages,
        [action.payload]: true,
      };
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { addLoadedPage, setIsLoading } = loadingSlice.actions;
export default loadingSlice.reducer;
