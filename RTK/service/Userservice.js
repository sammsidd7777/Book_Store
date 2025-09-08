import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const UserService = createApi({
  reducerPath: 'UserService',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/auth',
    headers: {
      "Content-Type": "application/json",
    },
  }),
  endpoints: (build) => ({
    // Login
    login: build.mutation({
      query: (data) => ({
        url: "/login",
        method: "POST",
        body: data,
      }),
    }),

    // Signup
    signup: build.mutation({
      query: (data) => ({
        url: "/register",
        method: "POST",
        body: data,
      }),
    }),

    // Logout
    logout: build.mutation({
      query: () => ({
        url: "/logout", // Assuming your backend route is /logout
        method: "GET",
      }),
    }),
  }),
})

// Export hooks
export const { 
  useLoginMutation, 
  useSignupMutation, 
  useLogoutMutation 
} = UserService
