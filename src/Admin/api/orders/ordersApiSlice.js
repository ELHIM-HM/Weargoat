import { apiSlice } from "../apiSlice";
export const ordersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrders: builder.query({
      query: ({ page, limit, sortBy, order, filterByStatus }) => {
        let query = `/admin/orders?page=${page}`;
        if (limit) query += `&limit=${limit}`;
        if (sortBy) query += `&sortBy=${sortBy}`;
        if (order) query += `&order=${order}`;
        if (filterByStatus) query += `&filterByStatus=${filterByStatus}`;
        console.log("query : ", query);
        return query;
      },
      transformResponse: (response) => ({
        totalOrders: response.totalOrders,
        totalPages: response.totalPages,
        currentPage: response.currentPage,
        orders: response.orders,
      }),
      providesTags: (result, error, arg) =>
        result
          ? [
              ...result.orders.map(({ _id }) => ({
                type: "Orders",
                id: _id,
              })),
              { type: "Orders", id: "LIST" },
            ]
          : [{ type: "Orders", id: "LIST" }],
    }),
    getOrdersStateCount: builder.query({
      query: () => "/admin/orders/states",
      transformErrorResponse: (response) => ({
        approved: response.stateCounts.approved, // count and
        rejected: response.stateCounts.rejected,
        pending: response.stateCounts.pending,
        returned: response.stateCounts.returned,
        shipped: response.stateCounts.shipped,
      }),
      providesTags: (result, error, arg) => [{ type: "OrdersStateCount" }],
    }),
    createOrder: builder.mutation({
      query: ({
        cartList,
        customs,
        userData,
        totalOrderPrice,
        userId = "123",
      }) => ({
        url: `/orders/${userId}`,
        method: "POST",
        body: { cartList, userData, totalOrderPrice, customs },
      }),
      invalidatesTags: [{ type: "Orders", id: "LIST" }],
    }),
    updateOrderState: builder.mutation({
      query: ({ orderId, newState }) => ({
        url: `/admin/orders/${orderId}`,
        method: "PATCH",
        body: { newState: newState },
      }),
      onQueryStarted: async (
        // function allow you to manage the cash before server response recieved
        { orderId, newState }, // passed arguments
        { dispatch, queryFulfilled } // qeruy : wher server recponse recived allow you to use try catch to detect errors if they present
      ) => {
        dispatch(
          // trigger update store state or manage cash entries
          apiSlice.util.updateQueryData(
            "getAllOrders", // the query you want to update imidaitly
            { page: 1, filterByStatus: "pending" }, // parameters
            (draft) => {
              // this is a collback allow you to modify the cashed data
              const order = draft.orders.find((order) => order._id === orderId); // you find the order in the cachedList
              if (order) order.orderState = newState; // where you find it you imediatly updated
            }
          )
        );
        try {
          await queryFulfilled;
          console.log("side effect query fulfuild");
        } catch {
          console.log(
            "side effect didn't work so refetch data from ther server"
          );
          dispatch(
            apiSlice.util.invalidateTags([{ type: "Orders", id: orderId }])
          ); // here you invalidate the cash for the specefic order to retrived the new changes from the server
          // you can  store the dispach that change the UI in a variable and if an error occure you return the page to previse state
          // variable.undo()
        }
      },
      invalidatesTags: (result, error, { orderId }) => [
        { type: "Orders", id: orderId },
        { type: "Orders", id: "LIST" },
        { type: "OrdersStateCount" },
        { type: "Customers" },
        { type: "Visitors" },
        // {type : ""} // invalidate teh tage to update cutomers and visitors !!!!!!!!!!!!!!!!
      ],
    }),
    searchOrders: builder.query({
      query: ({ query, limit = 10, page = 1 }) => {
        return { url: `/admin/orders/search`, params: { query, limit, page } };
      },
    }),
  }),
});

export const {
  useGetAllOrdersQuery,
  useGetOrdersStateCountQuery,
  useUpdateOrderStateMutation,
  useSearchOrdersQuery,
  useCreateOrderMutation,
} = ordersApiSlice;
