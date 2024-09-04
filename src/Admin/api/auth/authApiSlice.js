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
    logout : builder.mutation({
        query : ()=>({
            url : '/admin/logout',
            method : 'POST'
        })
    })
  }),

});

export const { useLoginMutation , useLogoutMutation } = authApiSlice;
