import { apiSlice } from "../apiSlice";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/admin/login",
        method: "POST",
        body: { ...credentials },
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: "/admin/logout",
        method: "POST",
      }),
    }),
    createAdmin: builder.mutation({
      query: (info) => ({
        url: "/admin/registration",
        method: "POST",
        body: info,
      }),
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation,useCreateAdminMutation } = authApiSlice;
