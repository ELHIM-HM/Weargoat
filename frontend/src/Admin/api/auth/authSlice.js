import { createSlice } from "@reduxjs/toolkit";
import socket from "../sockets/socket";
import useJoinToAdminRoom from "../sockets/useJoinToAdminRoom";

const initialState = {
  isAuthenticated: false,
  accessToken: null,
  admin: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.accessToken = action.payload.accessToken;
      state.admin = action.payload.admin;
    },
    logoutSuccess: (state) => {
      (state.isAuthenticated = false), (state.accessToken = null);
      state.admin = null;
    },
    refreshAccessToken: (state, action) => {
      state.accessToken = action.payload.accessToken;
    },
  },
});

export const { loginSuccess, logoutSuccess, refreshAccessToken } =
  authSlice.actions;

export default authSlice.reducer;
