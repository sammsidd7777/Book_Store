import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import "../css/Navbar.css";
import { logout } from "../slice/authSlice";

const Navbar = () => {
  const user = useSelector((state) => state.auth.user) ;
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <Link to="/">📚 BookStore</Link>
      </div>

      {/* Links */}
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        {user && <Link to={`/borrowed/${user?.id}`}>Borrowed</Link>}
      </div>

      {/* Right side: Search + Auth buttons */}
      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search books..."
          className="search-input"
        />
        {user ? (
          <>
            <span className="welcome">Welcome, {user?.name}!</span>
            <button className="btn-logout" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-login">
              Login
            </Link>
            <Link to="/login" className="btn-signup">
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
