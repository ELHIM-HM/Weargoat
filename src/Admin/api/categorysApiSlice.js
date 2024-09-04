import { apiSlice } from "./apiSlice";

const categorysApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllCategorys: builder.query({
      query: ({ page = 1, limit = 5 }) =>
        `/admin/categorys?page=${page}&limit=${limit}`,
      providesTags: (result, error, arg) =>
        result
          ? [
              ...result.categorys.map(({ _id }) => ({
                type: "Categorys",
                id: _id,
              })),
              { type: "Categorys", id: "LIST" },
            ]
          : [{ type: "Categorys", id: "LIST" }],
    }),
    getAllCategorysNames: builder.query({
      query: () => "/categorys",
      providesTags: { type: "Collections", id: "LIST" },
    }),
    updateCategory: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/admin/categorys/${id}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Categorys", id }],
    }),
    createCategory: builder.mutation({
      query: (formData) => ({
        url: "/admin/categorys",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Categorys", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllCategorysQuery,
  useUpdateCategoryMutation,
  useCreateCategoryMutation,
  useGetAllCategorysNamesQuery,
} = categorysApiSlice;
