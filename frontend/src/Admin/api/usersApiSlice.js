import { apiSlice } from "./apiSlice.js";

const usersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getVisitors: builder.query({
      query: (page) => `/admin/users/visitors?page=${page}`,
      providesTags: (result, error, arg) =>
        result
          ? [
              ...result.visitors.map(({ _id }) => ({
                type: "Visitors",
                id: _id,
              })),
              { type: "Visitors", id: "LIST" },
            ]
          : [{ type: "Visitors", id: "LIST" }],
    }),
    getCustomers: builder.query({
      query: (page) => `/admin/users/customers?page=${page}`,
      providesTags: (result, error, arg) =>
        result
          ? [
              ...result.customers.map(({ _id }) => ({
                type: "Customers",
                id: _id,
              })),
              { type: "Customers", id: "LIST" },
            ]
          : [{ type: "Customers", id: "LIST" }],
    }),
    getCount: builder.query({
      query: () => `/admin/users/count`,
      providesTags: [{ type: "Users", id: "Count" }],
      keepUnusedDataFor: 240,
    }),
    getActiveUsersCount: builder.query({
      query: () => "/admin/users/active",
      providesTags: [{ type: "Users", id: "active" }],
    }),
    getWishList: builder.query({
      query: (id) => `/wishs/${id}`,
    }),
    getCartList: builder.query({
      query: (id) => `/carts/${id}`,
    }),
    getCartListCount: builder.query({
      query: (id) => `/carts/count/${id}`,
    }),
    getWishListCount: builder.query({
      query: (id) => `/wishs/count/${id}`,
    }),
    createUser: builder.query({
      query: () => ({
        url: "/users",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetCountQuery,
  useGetCustomersQuery,
  useGetVisitorsQuery,
  useGetActiveUsersCountQuery,
  useLazyCreateUserQuery,
  useGetCartListQuery,
  useGetWishListQuery,
  useLazyGetCartListCountQuery,
  useLazyGetWishListCountQuery
} = usersApiSlice;
