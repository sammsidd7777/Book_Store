import React from "react";
import { useGetBooksQuery } from "../../../RTK/service/Bookservice";
import { useDeleteBookMutation } from "../../../RTK/service/adminservice";

const ManageBooks = () => {
  const { data: books = [], isLoading, isError } = useGetBooksQuery();
  const [deleteBook] = useDeleteBookMutation();

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await deleteBook(id).unwrap();
        alert("Book deleted successfully!");
      } catch (err) {
        console.error(err);
        alert("Error deleting book");
      }
    }
  };

  if (isLoading) return <p>Loading books...</p>;
  if (isError) return <p>Failed to load books.</p>;

  return (
    <div>
      <h2>Manage Books</h2>
      <table border="1" cellPadding="8" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Image</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.isbn}</td>
              <td>
                <img src={book.img} alt={book.title} width="50" />
              </td>
              <td>
                <button onClick={() => handleDelete(book._id)}>Delete</button>
                {/* Later: Add edit functionality */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageBooks;
