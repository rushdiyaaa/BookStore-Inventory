const express = require("express");

const router = express.Router("router");
const BookController = require("../controllers/BookController");

router.route("/")
.get(BookController.getAllBooks)
.post(BookController.addBook)

router.route('/:id')
.get(BookController.getBook)
.patch(BookController.editBook)
.delete(BookController.deleteBook)

module.exports = router;
