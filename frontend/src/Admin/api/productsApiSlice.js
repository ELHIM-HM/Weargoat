import { apiSlice } from "./apiSlice";

const productsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: ({
        page,
        limit,
        category,
        collections,
        inStock,
        sortBy,
        type,
        selection,
      }) => {
        let query = `/products?page=${page}`;
        if (limit) query += `&limit=${limit}`;
        if (sortBy) query += `&sortBy=${sortBy}`;
        if (category) query += `&category=${category}`;
        if (collections) query += `&collections=${collections}`;
        if (inStock) query += `&inStock=${inStock}`;
        if (type) query += `&type=${type}`;
        if (selection) query += `&selection=${selection}`;

        return query;
      },
      providesTags: (result, error, args) =>
        result
          ? [
              ...result.products.map(({ _id }) => ({
                type: "Products",
                id: _id,
              })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    createProduct: builder.mutation({
      query: (formData) => ({
        url: "/admin/products",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/admin/products/${id}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Products", id }],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/admin/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    searchProducts: builder.query({
      query: ({ query, limit = 10, page = 1 }) => {
        return {
          url: `/admin/products/search`,
          params: { query, limit, page },
        };
      },
    }),
    getProductBySlug: builder.query({
      query: (slug) => `/products/${slug}`,
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useSearchProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductBySlugQuery,
} = productsApiSlice;
