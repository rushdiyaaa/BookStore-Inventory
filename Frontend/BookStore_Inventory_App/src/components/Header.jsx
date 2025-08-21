import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");


  const goToAddBook = () => {
    navigate("/add-book");
  };

  const hideButtons = location.pathname == "/add-book";

  const handleSearch = (e) =>{
    e.preventDefault();
    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg  custom-navbar ">
        <div className="container-fluid color">
          <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
            <button
              className="btn btn-info ms-5"
              onClick={goToAddBook}
              style={{ visibility: hideButtons ? "hidden" : "visible" }}
            >
              Add Book
            </button>
            <form
              className="d-flex ms-auto"
              role="search"
              style={{ visibility: hideButtons ? "hidden" : "visible" }}
              onSubmit={handleSearch}
            >
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="btn btn-info me-5 " type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Header;
