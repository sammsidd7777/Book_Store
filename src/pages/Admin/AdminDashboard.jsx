// pages/Admin/AdminDashboard.jsx
import React from "react";
import { Link, Outlet } from "react-router-dom";
import "../../css/Admin.css";

const AdminDashboard = () => {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>📚 Admin Panel</h2>
        <nav>
          <Link to="books">Manage Books</Link>
          <Link to="books/add">Add Book</Link>
        </nav>
      </aside>

      <main className="admin-main">
        <Outlet /> {/* Renders child routes */}
      </main>
    </div>
  );
};

export default AdminDashboard;
