import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useEffect, useState } from "react";
import axios from "axios";
import "./HomePage.css";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const HomePage = () => {
  const [books, setBooks] = useState([]);
   const [filteredBooks, setFilteredBooks] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/books")
      .then((response) => {
        setBooks(response.data.data.books);
        setFilteredBooks(response.data.data.books);
        console.log(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleDelete = async (id) => {
    try {
      axios.delete(`http://127.0.0.1:5000/api/books/${id}`);
      setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id));
      toast.success("Book deleted successfully");
    } catch (err) {
      console.log("Error while deleting a book", err);
    }
  };

  const handleEdit = (book) => {
    console.log(book, "PRINT BOOK");
    navigate("/add-book", { state: book });
  };

   useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search")?.toLowerCase() || "";

    if (search) {
      setFilteredBooks(
        books.filter(
          (book) =>
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            book.genre.toLowerCase().includes(search)
        )
      );
    } else {
      setFilteredBooks(books);
    }
  }, [location.search, books]);
 
  return (
    <div className="d-flex flex-wrap mt-4">
      {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
        <div
          className="card mb-4 mt-4 me-2 ms-3"
          key={book._id}
          style={{ width: "18rem" }}
        >
          <div className="card-body custom-css">
            <h5 className="card-title">
              <b>{book.title}</b>
            </h5>
            <ul className="card-text list-unstyled">
              <li>
                <b>Author:</b> {book.author}
              </li>
              <li>
                <b>Price: </b>
                {book.price}Rs
              </li>
              <li>
                <b>Genre:</b> {book.genre}
              </li>
            </ul>
            <div className="d-flex justify-content-center ">
              <EditIcon
                className="me-4"
                style={{ cursor: "pointer" }}
                onClick={() => handleEdit(book)}
              />
              <DeleteIcon
                style={{ cursor: "pointer" }}
                onClick={() => handleDelete(book._id)}
              />
            </div>
          </div>
        </div>
      ))
    ) : (
        <p className="text-center mt-5">No books found</p>
      )}
    </div>
  );
};

export default HomePage;
