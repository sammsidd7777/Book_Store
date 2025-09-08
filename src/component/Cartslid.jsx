import React from "react";
import { useBorrowBookMutation } from "../../RTK/service/Bookservice";
import "../css/home.css";

const Cartslid = ({ title, author, isbn, img, borrowedBy, bookId }) => {
  const [borrowBook] = useBorrowBookMutation();

  const handleBorrow = async (bookId) => {
    try {
      await borrowBook(bookId).unwrap();
      alert("✅ Book borrowed successfully!");
    } catch (err) {
      const message = err?.data?.message || "Server error";
      alert("❌ Failed to borrow book: " + message);
    }
  };

  return (
    <div className="cartslid-card">
      <img src={`http://localhost:5000/images/${img}`} alt={title} width="150" />
      <h3>{title}</h3>
      <p>Author: {author}</p>
      <p>ISBN: {isbn}</p>
      <button
        disabled={borrowedBy} // disable if already borrowed
        onClick={() => handleBorrow(bookId)}
      >
        {borrowedBy ? "Already Borrowed" : "Borrow"}
      </button>
    </div>
  );
};

export default Cartslid;
