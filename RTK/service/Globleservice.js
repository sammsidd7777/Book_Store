import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Image Upload Service
export const ImageUploadService = createApi({
  reducerPath: 'ImageUploadService',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/upload', // adjust to your backend route
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token'); // if auth needed
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers; // don't set content-type for multipart, browser handles it
    },
  }),
  endpoints: (build) => ({
    uploadImage: build.mutation({
      query: (formData) => ({
        url: '/',
        method: 'POST',
        body: formData, // formData should be FormData instance
      }),
    }),
  }),
})

// Export hook
export const { useUploadImageMutation } = ImageUploadService
