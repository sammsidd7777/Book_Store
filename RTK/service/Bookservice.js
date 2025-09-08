import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service for books
export const BookService = createApi({
    reducerPath: 'BookService',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:5000/books', // adjust if your base is different
        prepareHeaders: (headers, { getState }) => {
            const token = localStorage.getItem('token'); // or from Redux state
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            headers.set('Content-Type', 'application/json');
            return headers;
        },
    }),
    endpoints: (build) => ({
        // GET all books
        getBooks: build.query({
            query: () => '/',
        }),

        // POST add book
        addBook: build.mutation({
            query: (data) => ({
                url: '/add',
                method: 'POST',
                body: data,
            }),
        }),

        // GET borrowed books by user ID
        borrowedBookList: build.query({
            query: (id) => `/borrowBookList/${id}`,
        }),

        // POST borrow a book (requires auth)
        borrowBook: build.mutation({
            query: (bookId) => ({
                url: `/borrow/${bookId}`,
                method: "PUT",
            }),
        }),


        // POST return a book (requires auth)
        returnBook: build.mutation({
            query: ({ id, data }) => ({
                url: `/return/${id}`,
                method: 'POST',
                body: data,
            }),
        }),
    }),
})

// Export hooks for usage in components
export const {
    useGetBooksQuery,
    useAddBookMutation,
    useBorrowedBookListQuery,
    useBorrowBookMutation,
    useReturnBookMutation,
} = BookService
