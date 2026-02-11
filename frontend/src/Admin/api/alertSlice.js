import { createSlice } from "@reduxjs/toolkit";

const alertSlice = createSlice({
  name: "alert",
  initialState: { message: "", visible: false },
  reducers: {
    showAllert: (state, action) => {
      state.message = action.payload;
      state.visible = true;
    },
    hideAlert: (state) => {
      state.message = "";
      state.visible = false;
    },
  },
});


export const {showAllert , hideAlert} = alertSlice.actions;
export default alertSlice.reducer;
