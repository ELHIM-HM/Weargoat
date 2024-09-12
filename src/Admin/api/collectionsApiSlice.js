import { apiSlice } from "./apiSlice";

const collectionsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAllCollections: builder.query({
      query: ({page =1 , limit=5}) => `/admin/collections?page=${page}&limit=${limit}`,
      providesTags: (result, error, arg) =>
        result
          ? [
              ...result.collections.map(({ _id }) => ({
                type: "Collections",
                id: _id,
              })),
              { type: "Collections", id: "LIST" },
            ]
          : [{ type: "Collections", id: "LIST" }],
    }),
    getAllCollectionsNames : builder.query({
      query : ()=>'/collections',
      providesTags : { type: "Collections", id: "LIST" }
    }),
    updateCollection: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/admin/collections/${id}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Collections", id }],
    }),
    createCollection: builder.mutation({
      query: (formData) => ({
        url: "/admin/collections",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Collections", id: "LIST" }
      ],
    }),
  }),
});

export const { useGetAllCollectionsQuery, useCreateCollectionMutation ,useUpdateCollectionMutation ,useGetAllCollectionsNamesQuery} =
  collectionsApiSlice;
