import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { loginSuccess, logoutSuccess } from "./auth/authSlice";
const apiUrl = import.meta.env.VITE_API_BASE_URL;

const baseQuery = fetchBaseQuery({
  baseUrl: apiUrl,
  credentials: "include", // to send the cookie with every query
  prepareHeaders: (headers, { getState, endpoint }) => {
    const token = getState().auth.accessToken;
    if (token) {
      headers.set("Authorization", `Bearer ${token} `);
    }

    const isFormData = endpoint.body instanceof FormData;

    if (isFormData) {
      console.log("is a form data changing the header "),
        headers.set("Content-Type", "multipart/form-data");
    }

    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result;

  result = await baseQuery(args, api, extraOptions);

  if (result?.error?.status === 403) {
    console.log("sending refresh token");
    // send refresh token to get new access token
    const refreshResult = await baseQuery(
      "/admin/refreshToken",
      api,
      extraOptions
    );
    console.log("refresh result : ", refreshResult);

    if (refreshResult?.data) {
      const admin = api.getState().auth.admin;
      const isAuthenticated = api.getState().auth.isAuthenticated;
      // store new token
      api.dispatch(
        loginSuccess({ ...refreshResult.data, admin, isAuthenticated })
      );

      // retry the origin query with new access token
      result = await baseQuery(args, api, extraOptions);
    } else {
      await baseQuery("/admin/logout", api, extraOptions);
      api.dispatch(logoutSuccess());
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "Orders",
    "Categorys",
    "Collections",
    "Products",
    "Users",
    "Visitors",
    "Customers",
  ],
  endpoints: (builder) => ({}),
});
