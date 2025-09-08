import React from "react";
import Navbar from "../component/Navbar";
import { useBorrowedBookListQuery } from "../../RTK/service/Bookservice";
import Cartslid from "../component/Cartslid";
import "../css/home.css";
import { useParams } from "react-router-dom";

const Borrowenpage = () => {
    const param = useParams();

  const { data: books, isLoading, error } = useBorrowedBookListQuery(param.id);

  if (isLoading) return <p>Loading books...</p>;
  if (error) return <p>Error loading books.</p>;
  if (!books || books.length === 0) return <p>No borrowed books.</p>;

  return (
    <div>
      <h2>My Borrowed Books</h2>
      <div className="books-grid">
        {books.map((book) => (
          <Cartslid
            key={book._id}
            bookId={book._id}
            title={book.title}
            author={book.author}
            isbn={book.isbn}
            img={book.bookImg}
            borrowedBy={book.borrowedBy}
          />
        ))}
      </div>
    </div>
  );
};

export default Borrowenpage;
