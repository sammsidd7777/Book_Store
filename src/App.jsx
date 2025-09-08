import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './component/Navbar';
import HomePage from './pages/HomePage';
import LoginSinguppage from './pages/LoginSinguppage';
import AdminChecker from './pages/AdminChecker';
import AddBook from './pages/Admin/AddBook';
import ManageBooks from './pages/Admin/MangeBook';
import Borrowenpage from './pages/Borrownpage';

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: (
        <>
          <HomePage />
        </>
      ),
    },
    {
      path: '/login',
      element: (
        <>
          <Navbar />
          <LoginSinguppage />
        </>
      ),
    },
    {
      path: "/borrowed/:id",
      element: (
        <>
          <Navbar />
          <Borrowenpage />

        </>
      )
    },
    {
      path: '/admin',
      element: (
        <>
          <Navbar />
          <AdminChecker /> {/* ✅ Protects admin routes */}
        </>
      ),
      children: [
        {
          path: 'add-book',
          element: <AddBook />, // ✅ child route under /admin
        },
        { path: 'manage-books', element: <ManageBooks /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
