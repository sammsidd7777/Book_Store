import React from "react";
import Navbar from "../component/Navbar";
import { useGetBooksQuery } from "../../RTK/service/Bookservice";
import Cartslid from "../component/Cartslid";
import { } from "../css/home.css";

const HomePage = () => {
    // Fetch books from the API
    const { data: books, error, isLoading } = useGetBooksQuery();

    if (isLoading) return <p>Loading books...</p>;
    if (error) return <p>Error loading books.</p>;

    return (
        <div>
            <Navbar />

            <h2>All Books</h2>
            <div className="books-grid">
                {books && books.length > 0 ? (
                    books.map((book) => (
                        <Cartslid
                            key={book._id}  
                            id={book._id}        // React key
                            bookId={book._id}       // pass to component
                            title={book.title}
                            author={book.author}
                            isbn={book.isbn}
                            img={book.bookImg}
                            borrowedBy={book.borrowedBy}
                        />
                    ))
                ) : (
                    <p>No books available.</p>
                )}
            </div>
        </div>
    );
};

export default HomePage;
