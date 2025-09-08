import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const AdminService = createApi({
reducerPath: 'AdminService',
baseQuery: fetchBaseQuery({
  baseUrl: 'http://localhost:5000/admin',
  credentials: 'include'
}),

  endpoints: (build) => ({
    // Add book
    addBook: build.mutation({
      query: (data) => ({
        url: "/Books",
        method: "POST",
        body: data,
      }),
    }),

    // Update book
    updateBook: build.mutation({
      query: ({ id, ...data }) => ({
        url: `/Books/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    // Delete book
    deleteBook: build.mutation({
      query: (id) => ({
        url: `/Books/${id}`,
        method: "DELETE",
      }),
    }),
  }),
})

// Export hooks
export const { 
  useAddBookMutation,
  useUpdateBookMutation,
  useDeleteBookMutation 
} = AdminService
