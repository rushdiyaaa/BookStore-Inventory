import axios from "axios";
import "./AddBook.css";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AddBook = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const editingBook = location.state;
  // console.log(editingBook , "EDIT BOOK")

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [genre, setGenre] = useState("");

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setPrice(editingBook.price);
      setGenre(editingBook.genre);
    }
  }, [editingBook]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await axios.patch(
          `http://127.0.0.1:5000/api/books/${editingBook._id}`,
          {
            title,
            author,
            price,
            genre,
          }
        );
      } else {
        await axios.post("http://127.0.0.1:5000/api/books", {
          title,
          author,
          price,
          genre,
        });
      }
      setTitle("");
      setAuthor("");
      setPrice("");
      setGenre("");

      navigate("/");
    } catch (err) {
      console.log("Error while adding book", err);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-2 mt-2">{editingBook ? "Edit Book" : "Add New Book"}</h2>

      <form onSubmit={handleSubmit}>
        {/* Book Title */}
        <div className="input-group mb-3">
          <span className="input-group-text bg-info text-black">
            Book Title
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Book Title"
            aria-describedby="addon-wrapping"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Author */}
        <div className="input-group mb-3">
          <span className="input-group-text bg-info text-black">Author</span>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Author of the book"
            aria-describedby="addon-wrapping"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        {/* Price */}
        <div className="input-group mb-3">
          <span className="input-group-text bg-info text-black">Price</span>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Price"
            aria-describedby="addon-wrapping"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        {/* Genre */}
        <div className="input-group mb-3">
          <span className="input-group-text bg-info text-black">Genre</span>
          <input
            type="text"
            className="form-control"
            placeholder="Enter Genre"
            aria-describedby="addon-wrapping"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </div>

        {/* Submit Button */}
        <button className="btn btn-info mb-2">Submit</button>
      </form>
    </div>
  );
};

export default AddBook;
